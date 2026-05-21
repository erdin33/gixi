/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { scale, motion } from "motion/react";
import {
  Scale,
  Flame,
  Info,
  Apple,
  Terminal,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { IMTResponse } from "../types";

interface IMTCalculatorProps {
  onCalculated?: (imt: number, category: string, targetCalories: string) => void;
}

export default function IMTCalculator({ onCalculated }: IMTCalculatorProps) {
  const [beratBadan, setBeratBadan] = useState<number>(70);
  const [tinggiBadan, setTinggiBadan] = useState<number>(170);
  const [loading, setLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<IMTResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [showConsole, setShowConsole] = useState<boolean>(true);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (beratBadan <= 0 || tinggiBadan <= 0) {
      setError("Silakan masukkan berat badan (kg) dan tinggi badan (cm) yang valid.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/gixi/hitung-imt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          berat_badan: beratBadan,
          tinggi_badan: tinggiBadan
        })
      });

      if (!res.ok) {
        throw new Error("Respons server Gixi gagal.");
      }

      const data: IMTResponse = await res.json();
      setResponse(data);
      if (onCalculated) {
        onCalculated(data.imt, data.kategori, data.target_kalori_harian);
      }
    } catch (err: any) {
      console.error(err);
      setError("Gagal menghubungi Gixi Core Engine atau ada masalah pada analisis.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setBeratBadan(70);
    setTinggiBadan(170);
    setResponse(null);
    setError(null);
    if (onCalculated) {
      onCalculated(24.2, "Normal", "2000 kkal");
    }
  };

  const handleCopyJson = () => {
    if (!response) return;
    navigator.clipboard.writeText(JSON.stringify(response, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Kemenkes RI Categories Gauge Info
  const getCategoryInfo = (cat: string) => {
    switch (cat) {
      case "Kurus":
        return {
          bg: "bg-sky-50 text-sky-700 border-sky-200",
          barColor: "bg-sky-500",
          desc: "Kurus (< 18.5 IMT)",
          adviceBefore: "Anda direkomendasikan untuk menambah porsi asupan nutrisi padat gizi.",
          gradient: "from-sky-400 to-sky-600"
        };
      case "Normal":
        return {
          bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
          barColor: "bg-emerald-500",
          desc: "Normal (18.5 - 25.0 IMT)",
          adviceBefore: "Sempurna! Pertahankan pola makan sehat seimbang Anda saat ini.",
          gradient: "from-emerald-400 to-emerald-600"
        };
      case "Kelebihan Berat Badan":
        return {
          bg: "bg-orange-55 text-orange-700 border-orange-200 bg-orange-50",
          barColor: "bg-orange-500",
          desc: "Kelebihan Berat Badan (25.1 - 27.0 IMT)",
          adviceBefore: "Sebaiknya batasi makanan lemak jenuh tinggi dan tingkatkan frekuensi olahraga harian.",
          gradient: "from-orange-400 to-orange-600"
        };
      case "Obesitas":
        return {
          bg: "bg-rose-50 text-rose-700 border-rose-200",
          barColor: "bg-rose-500",
          desc: "Obesitas (> 27.0 IMT)",
          adviceBefore: "Disarankan mengurangi asupan kalori harian dan melakukan intervensi serta olahraga intensif.",
          gradient: "from-rose-400 to-rose-600"
        };
      default:
        return {
          bg: "bg-slate-50 text-slate-700 border-slate-200",
          barColor: "bg-slate-500",
          desc: "Tidak Terdefinisi",
          adviceBefore: "Hitung IMT Anda untuk mengetahui kriteria asupan Anda.",
          gradient: "from-slate-400 to-slate-600"
        };
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
      {/* Tab Ribbon Header */}
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-emerald-600" />
          <h2 className="text-md font-bold text-slate-800 font-sans">Perhitungan IMT & Target Kalori</h2>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider bg-slate-200/60 text-slate-600 px-2 py-0.5 rounded-md">
          gixi-imt-engine
        </span>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8All">
          
          {/* INPUT FORM */}
          <div className="lg:col-span-4 border-r border-slate-100 lg:pr-8">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-1.5">
              <span>Masukkan Data Tubuh</span>
            </h3>

            <form onSubmit={handleCalculate} className="space-y-5" id="imt-gixi-form">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                  Berat Badan (kg)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="10"
                    max="300"
                    value={beratBadan || ""}
                    onChange={(e) => setBeratBadan(Number(e.target.value))}
                    disabled={loading}
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 text-sm font-semibold transition-all outline-none"
                    placeholder="Contoh: 70"
                    required
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">kg</span>
                </div>
                {/* Weight range slider */}
                <input
                  type="range"
                  min="30"
                  max="150"
                  value={beratBadan}
                  onChange={(e) => setBeratBadan(Number(e.target.value))}
                  disabled={loading}
                  className="w-full accent-emerald-500 mt-2 h-1 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                  Tinggi Badan (cm)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="50"
                    max="250"
                    value={tinggiBadan || ""}
                    onChange={(e) => setTinggiBadan(Number(e.target.value))}
                    disabled={loading}
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 text-sm font-semibold transition-all outline-none"
                    placeholder="Contoh: 170"
                    required
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">cm</span>
                </div>
                {/* Height range slider */}
                <input
                  type="range"
                  min="100"
                  max="220"
                  value={tinggiBadan}
                  onChange={(e) => setTinggiBadan(Number(e.target.value))}
                  disabled={loading}
                  className="w-full accent-emerald-500 mt-2 h-1 cursor-pointer"
                />
              </div>

              {error && (
                <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl text-xs font-medium">
                  {error}
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold h-11 px-4 rounded-xl text-sm transition-all shadow-md shadow-emerald-100 flex items-center justify-center gap-1.5 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                  id="btn-hitung-imt"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                      <span>Menganalisis...</span>
                    </div>
                  ) : (
                    <>
                      <span>Hitung Kesehatan Gixi</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                {response && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="h-11 w-11 flex items-center justify-center border border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all cursor-pointer"
                    title="Ulangi"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>

            {/* Standard Category Legend */}
            <div className="mt-8 bg-slate-50/80 p-4 rounded-xl border border-slate-100">
              <h4 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 text-slate-500" />
                Standar Kategori Kemenkes RI
              </h4>
              <div className="space-y-2 text-[11px] font-semibold text-slate-600">
                <div className="flex justify-between items-center py-1 border-b border-dashed border-slate-200">
                  <span className="text-sky-600">Kurus</span>
                  <span>IMT &lt; 18.5</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-dashed border-slate-200">
                  <span className="text-emerald-600">Normal</span>
                  <span>18.5 - 25.0</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-dashed border-slate-200">
                  <span className="text-orange-500">Kelebihan BB</span>
                  <span>25.1 - 27.0</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-rose-600">Obesitas</span>
                  <span>IMT &gt; 27.0</span>
                </div>
              </div>
            </div>
          </div>

          {/* DYNAMIC RESULTS SCREEN */}
          <div className="lg:col-span-8 flex flex-col justify-start">
            {!response && !error && !loading && (
              <div className="flex flex-col items-center justify-center text-center py-14 px-4 bg-slate-50/40 rounded-2xl border border-dashed border-slate-200 h-full">
                <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <Scale className="h-6 w-6" />
                </div>
                <h3 className="text-md font-bold text-slate-800 font-sans">Belum Ada Perhitungan IMT</h3>
                <p className="text-xs text-slate-500 max-w-sm mt-1 mb-4">
                  Masukkan berat badan dan tinggi badan Anda di panel sebelah kiri untuk mendapatkan analisis AI multimodal Gixi.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    onClick={() => { setBeratBadan(55); setTinggiBadan(165); }}
                    className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:border-emerald-300 hover:bg-emerald-50/20 transition-all cursor-pointer"
                  >
                    Set: Normal (55 kg, 165 cm)
                  </button>
                  <button
                    onClick={() => { setBeratBadan(85); setTinggiBadan(164); }}
                    className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:border-orange-300 hover:bg-orange-50/20 transition-all cursor-pointer"
                  >
                    Set: Obesitas (85 kg, 164 cm)
                  </button>
                </div>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center text-center py-20 h-full">
                <div className="relative mb-6">
                  <div className="h-16 w-16 rounded-full border-4 border-emerald-50 border-t-emerald-500 animate-spin"></div>
                  <Sparkles className="h-5 w-5 text-emerald-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <h3 className="text-md font-extrabold text-slate-800 font-sans">Gixi Sedang Mengolah Data</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm">
                  Mengalkulasi rasio massa tubuh berdasarkan kriteria Kementerian Kesehatan dan merumuskan target asupan kalori presisi dengan kecerdasan Gemini AI...
                </p>
              </div>
            )}

            {response && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Result header cards */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* IMT Score Card */}
                  <div className="md:col-span-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden shadow-lg shadow-slate-100">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">Hasil Indeks Gixi</span>
                    <div className="my-3">
                      <div className="text-4xl font-black">{response.imt}</div>
                      <div className="text-xs text-slate-400 mt-0.5">Skor Massa Tubuh</div>
                    </div>
                    <div className="flex items-center gap-1.5 self-start px-2 py-0.5 rounded bg-white/10 text-emerald-300 text-[10px] font-bold border border-white/10">
                      <span>Formula Kemenkes</span>
                    </div>
                  </div>

                  {/* Kategori Card */}
                  <div className={`md:col-span-8 border rounded-2xl p-5 flex flex-col justify-between ${getCategoryInfo(response.kategori).bg}`}>
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Status Kategori Anda</span>
                      <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-white rounded-lg shadow-2xs border border-slate-100">
                        {response.kategori}
                      </span>
                    </div>
                    <div className="my-2.5">
                      <h4 className="text-md font-black text-slate-800 font-sans">{getCategoryInfo(response.kategori).desc}</h4>
                      <p className="text-xs mt-1 text-slate-600">{getCategoryInfo(response.kategori).adviceBefore}</p>
                    </div>
                    <div className="h-2 w-full bg-slate-200/60 rounded-full overflow-hidden mt-1">
                      <div className={`h-full rounded-full ${getCategoryInfo(response.kategori).barColor}`} style={{ width: `${Math.min(100, Math.max(20, (response.imt / 40) * 100))}%` }}></div>
                    </div>
                  </div>
                </div>

                {/* Calorie Recommendations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Target Kalori Card */}
                  <div className="md:col-span-5 bg-amber-50/40 border border-amber-100/70 p-5 rounded-2xl flex flex-col justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                        <Flame className="h-4.5 w-4.5 fill-amber-500 text-amber-500" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">Target Kalori Harian</span>
                        <h4 className="text-lg font-black text-amber-900 font-sans leading-none mt-0.5">{response.target_kalori_harian}</h4>
                      </div>
                    </div>
                    <p className="text-[11px] text-amber-800 font-medium leading-relaxed mt-3">
                      Kebutuhan energi ideal ini dirancang khusus untuk mencapai dan mempertahankan komposisi tubuh yang paling prima bagi Anda harian.
                    </p>
                  </div>

                  {/* Solusi Singkat Card */}
                  <div className="md:col-span-7 bg-emerald-50/40 border border-emerald-100/70 p-5 rounded-2xl flex flex-col justify-between">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-8 w-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <Sparkles className="h-4.5 w-4.5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Solusi Gizi Gixi</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                      {response.solusi_singkat}
                    </p>
                  </div>
                </div>

                {/* Recommended Food List */}
                <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Apple className="h-4 w-4 text-emerald-600" />
                    Rekomendasi Menu Makanan Indonesia yang Disarankan
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {response.rekomendasi_makanan.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 px-3 py-2 bg-white rounded-xl border border-slate-100 shadow-3xs"
                      >
                        <div className="h-5 w-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </div>
                        <span className="text-xs font-semibold text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

          </div>

        </div>

        {/* DEVELOPER LIVE CORE CONSOLE FOR STRUCTURAL VALIDATION STATEMENT */}
        {response && (
          <div className="mt-8 border-t border-slate-100 pt-6">
            <button
              onClick={() => setShowConsole(!showConsole)}
              className="flex items-center justify-between w-full text-slate-500 hover:text-slate-800 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Terminal className="h-4.5 w-4.5 text-slate-600" />
                <span>Gixi Core AI Engine Output Console (Format JSON Valid)</span>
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
                  <code>{JSON.stringify(response, null, 2)}</code>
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
