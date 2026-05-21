/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type RequestType = 'hitung_imt' | 'analisis_makanan';

export interface IMTRequest {
  berat_badan: number; // in kg
  tinggi_badan: number; // in cm
}

export interface IMTResponse {
  tipe_request: 'hitung_imt';
  imt: number;
  kategori: 'Kurus' | 'Normal' | 'Kelebihan Berat Badan' | 'Obesitas';
  target_kalori_harian: string;
  solusi_singkat: string;
  rekomendasi_makanan: string[];
}

export interface EstimasiNutrisi {
  kalori: string;
  karbohidrat: string;
  protein: string;
  lemak: string;
}

export interface AnalisisMakananRequest {
  gambar_base64: string; // Base64 data string (with or without data:image/jpeg;base64 prefix)
  mime_type: string;     // e.g. "image/jpeg", "image/png"
  kategori_imt_user?: 'Kurus' | 'Normal' | 'Kelebihan Berat Badan' | 'Obesitas' | string;
}

export interface AnalisisMakananResponse {
  tipe_request: 'analisis_makanan';
  nama_makanan: string;
  estimasi_nutrisi: EstimasiNutrisi;
  status_kelayakan: 'Cocok' | 'Boleh Dikonsumsi (Batasi)' | 'Tidak Cocok';
  alasan: string;
}

export interface SampleFoodItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  // Pre-calculated analysis in case user wants immediate static parsing info
  // or we can analyze it on-the-fly via backend if they click on it
}
