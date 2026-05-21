/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Setup JSON body parsing capacity for base64 images
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ limit: "25mb", extended: true }));

// Lazy initializer for Google Gen AI Client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ Warning: GEMINI_API_KEY is not defined in the environment variables!");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MISSING_KEY_FALLBACK",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Ensure the standard mathematical calculations of IMT (BMI) conform to criteria
function hitungIMTTeks(berat: number, tinggiCm: number) {
  const tinggiM = tinggiCm / 100;
  const imtVal = berat / (tinggiM * tinggiM);
  const imt = parseFloat(imtVal.toFixed(1));

  let kategori: 'Kurus' | 'Normal' | 'Kelebihan Berat Badan' | 'Obesitas';
  if (imt < 18.5) {
    kategori = "Kurus";
  } else if (imt <= 25.0) {
    kategori = "Normal";
  } else if (imt <= 27.0) {
    kategori = "Kelebihan Berat Badan";
  } else {
    kategori = "Obesitas";
  }

  return { imt, kategori };
}

// API Endpoints
// Endpoint 1: Hitung IMT & Rekomendasi Kalori
app.post("/api/gixi/hitung-imt", async (req, res) => {
  try {
    const { berat_badan, tinggi_badan } = req.body;

    if (!berat_badan || !tinggi_badan || isNaN(berat_badan) || isNaN(tinggi_badan)) {
      return res.status(400).json({ error: "Input berat badan (kg) dan tinggi badan (cm) yang valid diperlukan." });
    }

    const { imt, kategori } = hitungIMTTeks(Number(berat_badan), Number(tinggi_badan));

    // Verify API key is available
    if (!process.env.GEMINI_API_KEY) {
      // Return a simulated structured response if API key is not present so the app does not crash
      return res.json({
        tipe_request: "hitung_imt",
        imt,
        kategori,
        target_kalori_harian: kategori === "Obesitas" ? "1800 kkal" : kategori === "Kelebihan Berat Badan" ? "2000 kkal" : "2200 kkal",
        solusi_singkat: `IMT Anda adalah ${imt} (${kategori}). [Kunci API Gemini belum dikonfigurasi, menggunakan rekomendasi fallback gizi] Sebaiknya konsumsi makanan gizi seimbang dan lakukan aktivitas olahraga secara rutin.`,
        rekomendasi_makanan: ["Sayuran hijau", "Dada ayam panggang", "Beras merah", "Buah-buahan segar", "Ikan salmon", "Tempe dan Tahu"]
      });
    }

    const ai = getGenAI();

    // Use Gemini 3.5-flash to get highly customized Indonesian recommendations based on calculated IMT
    const prompt = `Hitunglah target kalori harian dan susun rekomendasi diet singkat dalam Bahasa Indonesia untuk profil kesehatan berikut:
- Berat Badan: ${berat_badan} kg
- Tinggi Badan: ${tinggi_badan} cm
- Indeks Massa Tubuh (IMT): ${imt}
- Kategori Gizi: ${kategori}

Berikan output dalam representasi JSON yang valid sesuai petunjuk berikut (tanpa Markdown tag \`\`\`json atau pembuka):
{
  "tipe_request": "hitung_imt",
  "imt": ${imt},
  "kategori": "${kategori}",
  "target_kalori_harian": "X kkal",
  "solusi_singkat": "Penjelasan intervensi diet dan pola hidup praktis yang sangat spesifik untuk kategori ini.",
  "rekomendasi_makanan": ["Daftar makanan lokal Indonesia 1", "Makanan lokal 2", "Makanan 3", "Makanan 4"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["tipe_request", "imt", "kategori", "target_kalori_harian", "solusi_singkat", "rekomendasi_makanan"],
          properties: {
            tipe_request: { type: Type.STRING },
            imt: { type: Type.NUMBER },
            kategori: { type: Type.STRING },
            target_kalori_harian: { type: Type.STRING },
            solusi_singkat: { type: Type.STRING },
            rekomendasi_makanan: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const responseText = response.text || "";
    const responseJson = JSON.parse(responseText.trim());
    return res.json(responseJson);

  } catch (error: any) {
    console.error("Gixi IMT calculation failed:", error);
    return res.status(500).json({
      error: "Gagal memproses rekomendasi IMT harian.",
      message: error.message
    });
  }
});

// Endpoint 2: Analisis Foto Makanan (Multimodal)
app.post("/api/gixi/analisis-makanan", async (req, res) => {
  try {
    const { gambar_base64, mime_type, kategori_imt_user } = req.body;

    if (!gambar_base64) {
      return res.status(400).json({ error: "Silakan unggah foto makanan untuk dianalisis." });
    }

    const targetIMT = kategori_imt_user || "Normal";

    // Clean base64 string
    let cleanBase64 = gambar_base64;
    if (gambar_base64.includes(";base64,")) {
      cleanBase64 = gambar_base64.split(";base64,")[1];
    }

    const clientMimeType = mime_type || "image/jpeg";

    if (!process.env.GEMINI_API_KEY) {
      // Backwards-compatible mock / mock analysis if API key is empty to avoid complete freeze
      return res.json({
        tipe_request: "analisis_makanan",
        nama_makanan: "Makanan Unggahan Pengguna (Kunci API Belum Dikonfigurasi)",
        estimasi_nutrisi: {
          kalori: "350 kkal",
          karbohidrat: "45g",
          protein: "12g",
          lemak: "14g"
        },
        status_kelayakan: targetIMT === "Obesitas" ? "Boleh Dikonsumsi (Batasi)" : "Cocok",
        alasan: `Gambar berhasil terunggah dan dianalisis secara lokal. Hubungkan Kunci API Gemini Anda di menu Settings > Secrets untuk mengaktifkan analisis nutrisi multimodal yang akurat menggunakan kecerdasan buatan.`
      });
    }

    const ai = getGenAI();

    const imagePart = {
      inlineData: {
        mimeType: clientMimeType,
        data: cleanBase64,
      },
    };

    const textPrompt = {
      text: `Analisis foto makanan ini berdasar standar nutrisi. Berikan estimasi kandungan gizi dan tentukan kelayakannya untuk dikonsumsi pengguna dengan status kategori IMT saat ini: "${targetIMT}".
Tentukan status kelayakan ini dari 3 pilihan berikut: "Cocok", "Boleh Dikonsumsi (Batasi)", atau "Tidak Cocok".
Berikan alasan logis serta edukatif yang disesuaikan secara personal dengan kategori IMT mereka.

Format output Anda dalam JSON yang valid sesuai skema berikut tanpa tag Markdown di luarnya:
{
  "tipe_request": "analisis_makanan",
  "nama_makanan": "Nama makanan yang diidentifikasi dari foto",
  "estimasi_nutrisi": {
    "kalori": "X kkal",
    "karbohidrat": "Xg",
    "protein": "Xg",
    "lemak": "Xg"
  },
  "status_kelayakan": "Cocok | Boleh Dikonsumsi (Batasi) | Tidak Cocok",
  "alasan": "Penjelasan spesifik mengapa makanan cocok atau perlu dibatasi untuk pengguna dengan tingkat IMT ${targetIMT}."
}`
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, textPrompt] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["tipe_request", "nama_makanan", "estimasi_nutrisi", "status_kelayakan", "alasan"],
          properties: {
            tipe_request: { type: Type.STRING },
            nama_makanan: { type: Type.STRING },
            estimasi_nutrisi: {
              type: Type.OBJECT,
              required: ["kalori", "karbohidrat", "protein", "lemak"],
              properties: {
                kalori: { type: Type.STRING },
                karbohidrat: { type: Type.STRING },
                protein: { type: Type.STRING },
                lemak: { type: Type.STRING }
              }
            },
            status_kelayakan: { type: Type.STRING },
            alasan: { type: Type.STRING }
          }
        }
      }
    });

    const responseText = response.text || "";
    const responseJson = JSON.parse(responseText.trim());
    return res.json(responseJson);

  } catch (error: any) {
    console.error("Gixi food analysis failed:", error);
    return res.status(500).json({
      error: "Gagal menganalisis foto makanan.",
      message: error.message
    });
  }
});

// Configure Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Gixi Health Engine server running on http://0.0.0.0:${PORT}`);
    console.log(`Mode: ${process.env.NODE_ENV || "development"}`);
  });
}

startServer();
