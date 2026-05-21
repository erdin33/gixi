/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserPlus, LogIn, Heart, Activity, Sparkles, Scale, User } from "lucide-react";

interface GixiAuthProps {
  onLoginSuccess: (profile: {
    name: string;
    age: number;
    gender: 'Pria' | 'Wanita';
    weight: number;
    height: number;
  }) => void;
}

export default function GixiAuth({ onLoginSuccess }: GixiAuthProps) {
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<number>(25);
  const [gender, setGender] = useState<'Pria' | 'Wanita'>('Pria');
  const [weight, setWeight] = useState<number>(65);
  const [height, setHeight] = useState<number>(168);
  const [isRegister, setIsRegister] = useState<boolean>(true); // Default to register screen for ease
  const [loginEmail, setLoginEmail] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister) {
      if (!name.trim()) return;
      onLoginSuccess({
        name,
        age,
        gender,
        weight,
        height
      });
    } else {
      // Simulation of login
      onLoginSuccess({
        name: name || "User Gixi",
        age: age || 28,
        gender,
        weight,
        height
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-8 relative">
        {/* Glow Decorator */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl" />

        <div className="text-center mb-8 relative">
          <div className="inline-flex h-12 w-12 rounded-2xl bg-emerald-500 items-center justify-center text-white shadow-lg shadow-emerald-200 mb-4 animate-bounce">
            <Activity className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight font-sans">
            Gixi <span className="text-emerald-500 font-normal">Health</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1.5 font-medium">
            Gerbang Cerdas Pemantau IMT Kemenkes & Analisis Foto Makanan Vision AI
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1.5 rounded-xl mb-6 relative z-10">
          <button
            onClick={() => setIsRegister(true)}
            className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              isRegister ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Daftar Baru
          </button>
          <button
            onClick={() => {
              setIsRegister(false);
              // Setup default simulation data for demo ease
              if (!name) {
                setName("Budi Santoso");
                setAge(32);
                setGender("Pria");
                setWeight(75);
                setHeight(170);
              }
            }}
            className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              !isRegister ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Masuk Cepat (Demo)
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          {isRegister ? (
            <>
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Nama Lengkap Anda
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Erdin Nurhidayat"
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 text-xs font-semibold outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Usia (Tahun)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="100"
                    required
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Jenis Kelamin
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'Pria' | 'Wanita')}
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-3 text-xs font-bold outline-none transition-all"
                  >
                    <option value="Pria">👨 Pria</option>
                    <option value="Wanita">👩 Wanita</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Berat Badan (kg)
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="200"
                    required
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 text-xs font-semibold outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Tinggi Badan (cm)
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="250"
                    required
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 text-xs font-semibold outline-none transition-all"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Email Demo / Nama Pengguna
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan Nama Profil Anda"
                  className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl px-4 text-xs font-semibold outline-none transition-all"
                />
              </div>
              <p className="text-[10px] text-slate-400 italic">
                * Fitur Demo Masuk Cepat langsung menginisialisasi status profil aktif untuk pengetesan mulus.
              </p>
            </>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold h-11 rounded-xl text-xs tracking-wider transition-all shadow-md shadow-emerald-100 flex items-center justify-center gap-1.5 mt-2 cursor-pointer"
          >
            {isRegister ? (
              <>
                <UserPlus className="h-4 w-4" />
                <span>DAFTAR & MASUK KE GIXI CORE</span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                <span>MASUK SEKARANG</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 text-center text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
          Gixi Standard Perhitungan Kemenkes RI v1.2
        </div>
      </div>
    </div>
  );
}
