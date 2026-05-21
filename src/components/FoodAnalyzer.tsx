/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import {
  Camera,
  Upload,
  Sparkles,
  Utensils,
  ChevronRight,
  ShieldAlert,
  HelpCircle,
  Copy,
  Check,
  Terminal,
  Activity,
  RefreshCw,
  Gauge,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { AnalisisMakananResponse, EstimasiNutrisi } from "../types";
import { SAMPLE_FOODS, SAMPLE_FOOD_BASE64 } from "../data";

interface FoodAnalyzerProps {
  currentIMTCategory?: string;
  onIMTCategoryChange?: (category: string) => void;
}

export default function FoodAnalyzer({ currentIMTCategory = "Normal", onIMTCategoryChange }: FoodAnalyzerProps) {
  const [selectedSample, setSelectedSample] = useState<string>("");
  const [imagePreview, setImagePreview] = useState<string>("");
  const [mimeType, setMimeType] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AnalisisMakananResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [showConsole, setShowConsole] = useState<boolean>(true);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Trigger file select
  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  // Convert File to Base64
  const processFile = (file: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Format file harus berupa gambar (JPEG, PNG, WEBP).");
      return;
    }

    setMimeType(file.type);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImagePreview(base64String);
      setSelectedSample(""); // Clear selected sample if custom is uploaded
      setResult(null);       // Reset prev result
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  // Process sample food selection
  const handleSampleSelect = async (foodId: string) => {
    const food = SAMPLE_FOODS.find(f => f.id === foodId);
    if (!food) return;

    setSelectedSample(foodId);
    setImagePreview(food.imageUrl);
    // Use standard small Base64 payload representing image to send to the server
    const base64Data = SAMPLE_FOOD_BASE64[foodId];
    setMimeType("image/png");
    setResult(null);
    setError(null);

    // Call API with sample to analyze
    await analyzeImage(base64Data, "image/png", food.name);
  };

  // Main API Caller
  const analyzeImage = async (base64Payload: string, type: string, overrideName?: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/gixi/analisis-makanan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gambar_base64: base64Payload,
          mime_type: type,
          kategori_imt_user: currentIMTCategory
        })
      });

      if (!response.ok) {
        throw new Error("Gagal memproses gambar makanan.");
      }

      const data: AnalisisMakananResponse = await response.json();
      
      // If we override name because it's a known sample, match it up
      if (overrideName && !process.env.GEMINI_API_KEY) {
        data.nama_makanan = overrideName;
      }
      
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError("Koneksi gagal atau Gixi Core didenda batas pemrosesan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeCustom = async () => {
    if (!imagePreview) return;
    await analyzeImage(imagePreview, mimeType);
  };

  const handleCopyJson = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetAnalyzer = () => {
    setImagePreview("");
    setMimeType("");
    setSelectedSample("");
    setResult(null);
    setError(null);
  };

  // Color mappings for food evaluation status
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Cocok":
        return {
          pill: "bg-emerald-100 text-emerald-800 border-emerald-300",
          border: "border-emerald-100",
          iconColor: "text-emerald-500",
          indicatorLine: "bg-emerald-500"
        };
      case "Boleh Dikonsumsi (Batasi)":
        return {
          pill: "bg-amber-100 text-amber-800 border-amber-300",
          border: "border-amber-100",
          iconColor: "text-amber-500",
          indicatorLine: "bg-amber-500"
        };
      case "Tidak Cocok":
        return {
          pill: "bg-red-100 text-red-800 border-red-300",
          border: "border-red-100",
          iconColor: "text-red-500",
          indicatorLine: "bg-red-500"
        };
      default:
        return {
          pill: "bg-slate-100 text-slate-800 border-slate-300",
          border: "border-slate-100",
          iconColor: "text-slate-500",
          indicatorLine: "bg-slate-500"
        };
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
      {/* Ribbon Header */}
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Utensils className="h-5 w-5 text-emerald-600" />
          <h2 className="text-md font-bold text-slate-800 font-sans">Analisis Foto Makanan Multimodal</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider bg-emerald-100 text-emerald-700 font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
            <Sparkles className="h-2.5 w-2.5" /> Gixi Vision AI
          </span>
        </div>
      </div>

      <div className="p-6">
        {/* Profile Sync Banner */}
        <div className="mb-6 p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Gauge className="h-4 w-4 text-emerald-500" />
            <div className="text-xs text-slate-600">
              Analisis akan dicocokkan dengan kategori IMT Anda: <strong className="text-slate-900 underline">{currentIMTCategory}</strong>.
            </div>
          </div>
          <div className="flex gap-1">
            {["Kurus", "Normal", "Kelebihan Berat Badan", "Obesitas"].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  if (onIMTCategoryChange) onIMTCategoryChange(cat);
                  // Re-analyze on changing the target category
                  if (imagePreview) {
                    if (selectedSample) {
                      handleSampleSelect(selectedSample);
                    } else {
                      handleAnalyzeCustom();
                    }
                  }
                }}
                className={`text-[10px] font-bold px-2 py-1 rounded transition-all cursor-pointer ${
                  currentIMTCategory === cat
                    ? "bg-slate-900 text-white shadow"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* UPLOAD & SAMPLE INPUT (LHS) */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:border-r lg:border-slate-100 lg:pr-8">
            
            {/* Standard Samples */}
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <span>Pilih Menu Demo (Analisis Instan)</span>
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {SAMPLE_FOODS.map((food) => (
                  <button
                    key={food.id}
                    onClick={() => handleSampleSelect(food.id)}
                    className={`flex flex-col text-left p-1.5 rounded-xl border transition-all hover:shadow-xs group relative overflow-hidden h-24 cursor-pointer ${
                      selectedSample === food.id
                        ? "border-emerald-500 bg-emerald-50/20 ring-2 ring-emerald-500/20"
                        : "border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200"
                    }`}
                  >
                    <img
                      src={food.imageUrl}
                      alt={food.name}
                      className="w-full h-11 object-cover rounded-md mb-1"
                    />
                    <span className="text-[10px] font-bold text-slate-800 block truncate group-hover:text-emerald-700">
                      {food.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Upload Dropzone */}
            <div className="flex-grow">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                Atau Unggah Foto Sendiri
              </h3>
              
              {!imagePreview ? (
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center flex flex-col items-center justify-center transition-all h-48 cursor-pointer ${
                    dragActive
                      ? "border-emerald-500 bg-emerald-50/20"
                      : "border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300"
                  }`}
                  onClick={onButtonClick}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                  <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <Upload className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold text-slate-700">Tarik gambar ke sini, atau klik untuk memilih</p>
                  <p className="text-[10px] text-slate-400 mt-1">Mendukung JPEG, PNG, WEBP (Maksimal 10MB)</p>
                </div>
              ) : (
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                  <img
                    src={imagePreview}
                    alt="Pratinjau Makanan"
                    className="w-full h-44 object-cover"
                  />

                  {/* Suitability Overlay Watermark */}
                  {result && (
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg border backdrop-blur-md bg-white/95">
                      {result.status_kelayakan.toLowerCase().includes("tidak cocok") || result.status_kelayakan.toLowerCase().includes("hindari") ? (
                        <>
                          <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
                          <span className="text-red-700">✗ TIDAK COCOK</span>
                        </>
                      ) : result.status_kelayakan.toLowerCase().includes("batasi") || result.status_kelayakan.toLowerCase().includes("boleh") ? (
                        <>
                          <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                          <span className="text-amber-700">⚠ BATASI KONSUMSI</span>
                        </>
                      ) : (
                        <>
                          <span className="h-2 w-2 rounded-full bg-emerald-555 bg-emerald-600 animate-pulse" />
                          <span className="text-emerald-700">✓ SANGAT COCOK</span>
                        </>
                      )}
                    </div>
                  )}
                  
                  {/* Action overlays */}
                  <div className="absolute inset-0 bg-black/45 flex flex-col justify-between p-3 opacity-0 hover:opacity-100 transition-opacity">
                    <span className="self-start px-2 py-0.5 bg-black/55 text-white text-[9px] font-bold rounded uppercase tracking-wider">
                      {selectedSample ? "Demo Preset" : "Unggahan Kustom"}
                    </span>
                    
                    <button
                      onClick={resetAnalyzer}
                      className="self-end px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[10px] font-bold transition-all shadow-md cursor-pointer"
                    >
                      Hapus Foto
                    </button>
                  </div>
                  
                  {/* Custom Process Action Trigger (if upload customized, not sample) */}
                  {!selectedSample && !result && !loading && (
                    <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] font-medium text-slate-500">Gambar berhasil terunggah</span>
                      <button
                        onClick={handleAnalyzeCustom}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Mulai Analisis AI</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl text-xs font-medium">
                {error}
              </div>
            )}

          </div>

          {/* DYNAMIC ANALYSIS OUTPUT (RHS) */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            
            {!result && !error && !loading && (
              <div className="flex flex-col items-center justify-center text-center py-16 px-4 bg-slate-50/40 rounded-2xl border border-dashed border-slate-200 h-full">
                <div className="h-12 w-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mb-4">
                  <Camera className="h-6 w-6" />
                </div>
                <h3 className="text-md font-bold text-slate-800 font-sans">Menunggu Masukan Foto</h3>
                <p className="text-xs text-slate-500 max-w-sm mt-1">
                  Pilih demo makanan gizi lokal atau unggah foto piring makan Anda sendiri untuk mendapatkan rincian kalori & evaluasi kelayakan.
                </p>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center text-center py-16 h-full">
                <div className="relative mb-6">
                  <div className="h-14 w-14 rounded-full border-4 border-slate-100 border-t-emerald-500 animate-spin"></div>
                  <RefreshCw className="h-5 w-5 text-emerald-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin duration-1000" />
                </div>
                <h3 className="text-md font-extrabold text-slate-800 font-sans">Gixi Sedang Menganalisis Foto</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm leading-relaxed">
                  Menyeleksi segmentasi objek makanan, mencocokkan densitas bahan dengan kalori standar, dan merumuskan kelayakan diet...
                </p>
              </div>
            )}

            {result && !loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                {/* Result Status Meta Panel */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Identifikasi Hidangan</span>
                    <h3 className="text-lg font-black text-slate-800 font-sans leading-tight">{result.nama_makanan}</h3>
                  </div>
                  
                  {/* Status Pill Badge */}
                  <div className={`px-3.5 py-1.5 rounded-full border text-xs font-bold shadow-3xs flex items-center gap-1.5 ${getStatusStyle(result.status_kelayakan).pill}`}>
                    <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
                    <span>{result.status_kelayakan}</span>
                  </div>
                </div>

                {/* Nutrition Estimations Layout */}
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Estimasi Kandungan Gizi (Porsi Standar)</h4>
                  <div className="grid grid-cols-4 gap-2.5">
                    
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center shadow-3xs">
                      <span className="text-[9px] font-bold text-slate-400 uppercase block">Kalori</span>
                      <strong className="text-sm font-extrabold text-slate-800 mt-1 block">{result.estimasi_nutrisi.kalori}</strong>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center shadow-3xs">
                      <span className="text-[9px] font-bold text-slate-400 uppercase block">Karb</span>
                      <strong className="text-sm font-extrabold text-slate-800 mt-1 block">{result.estimasi_nutrisi.karbohidrat}</strong>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center shadow-3xs">
                      <span className="text-[9px] font-bold text-slate-400 uppercase block">Protein</span>
                      <strong className="text-sm font-extrabold text-slate-800 mt-1 block">{result.estimasi_nutrisi.protein}</strong>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center shadow-3xs">
                      <span className="text-[9px] font-bold text-slate-400 uppercase block">Lemak</span>
                      <strong className="text-sm font-extrabold text-slate-800 mt-1 block">{result.estimasi_nutrisi.lemak}</strong>
                    </div>

                  </div>
                </div>

                {/* Justification Text Area */}
                <div className="bg-amber-50/30 border border-amber-100 rounded-2xl p-4.5">
                  <h4 className="text-xs font-bold text-amber-900 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                    <ShieldAlert className="h-4 w-4 text-amber-500" />
                    Alasan Kelayakan {result.status_kelayakan}
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                    {result.alasan}
                  </p>
                </div>

              </motion.div>
            )}

          </div>

        </div>

        {/* DEVELOPER LIVE CORE CONSOLE FOR STRUCTURAL VALIDATION STATEMENT */}
        {result && (
          <div className="mt-8 border-t border-slate-100 pt-6">
            <button
              onClick={() => setShowConsole(!showConsole)}
              className="flex items-center justify-between w-full text-slate-500 hover:text-slate-800 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Terminal className="h-4.5 w-4.5 text-slate-600" />
                <span>Gixi Core AI Analyzer Output (Format JSON Valid)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 text-[9px] font-mono bg-emerald-100 text-emerald-800 rounded">100% Valid JSON</span>
                {showConsole ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </div>
            </button>

            {showConsole && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-3 relative"
              >
                <div className="absolute right-3 top-3 z-10 flex gap-2">
                  <button
                    onClick={handleCopyJson}
                    className="p-1 px-2 text-[10px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded border border-slate-700 flex items-center gap-1 transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Salin JSON</span>
                      </>
                    )}
                  </button>
                </div>
                
                <pre className="bg-slate-950 text-slate-100 p-4 rounded-xl text-[11px] font-mono overflow-x-auto border border-slate-800 leading-relaxed shadow-inner max-h-72">
                  <code>{JSON.stringify(result, null, 2)}</code>
                </pre>
                <p className="text-[10px] text-slate-400 italic mt-1.5 leading-relaxed">
                  * Gixi selalu menjamin respons murni berformat JSON bebas dari teks markdown pembuka/penutup agar siap dikonsumsi langsung oleh sistem internal aplikasi Anda.
                </p>
              </motion.div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
