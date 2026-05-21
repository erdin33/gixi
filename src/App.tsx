/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import IMTCalculator from "./components/IMTCalculator";
import FoodAnalyzer from "./components/FoodAnalyzer";
import GixiAuth from "./components/GixiAuth";
import DailyChecklist from "./components/DailyChecklist";
import DailyFoodRecommendations from "./components/DailyFoodRecommendations";
import { 
  User, 
  HelpCircle, 
  Activity, 
  Settings, 
  Sparkles, 
  Utensils, 
  Gauge, 
  LineChart, 
  Layers,
  Heart,
  ChevronRight,
  ShieldAlert,
  Info,
  LogOut,
  Scale
} from "lucide-react";

interface UserProfile {
  name: string;
  age: number;
  gender: 'Pria' | 'Wanita';
  weight: number;
  height: number;
}

export default function App() {
  // Read existing profile from localStorage if any, to allow seamless persistence
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem("gixi_user_profile");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [currentIMTCategory, setCurrentIMTCategory] = useState<string>("Normal");
  const [customIMTScore, setCustomIMTScore] = useState<number>(22.0);
  const [targetCalories, setTargetCalories] = useState<string>("2000 kkal");
  
  // Tab/Navigation selections: 'all' | 'imt' | 'vision'
  const [activeTab, setActiveTab] = useState<'all' | 'imt' | 'vision'>('all');

  // Sync initial stats when profile is registered or loaded
  useEffect(() => {
    if (profile) {
      const hM = profile.height / 100;
      const imt = profile.weight / (hM * hM);
      setCustomIMTScore(imt);

      let cat = "Normal";
      if (imt < 18.5) {
        cat = "Kurus";
      } else if (imt <= 25.0) {
        cat = "Normal";
      } else if (imt <= 27.0) {
        cat = "Kelebihan Berat Badan";
      } else {
        cat = "Obesitas";
      }
      setCurrentIMTCategory(cat);

      // Simple starting calorie estimation which gets re-estimated via Gemini if they run calculator
      const cal = cat === "Obesitas" ? "1800 kkal" : cat === "Kelebihan Berat Badan" ? "2000 kkal" : "2200 kkal";
      setTargetCalories(cal);
    }
  }, [profile]);

  // Triggered when a new IMT is calculated dynamically in IMTCalculator
  const handleIMTCalculated = (imt: number, category: string, calories: string) => {
    setCustomIMTScore(imt);
    setCurrentIMTCategory(category);
    setTargetCalories(calories);
  };

  const handleLoginSuccess = (newProfile: UserProfile) => {
    setProfile(newProfile);
    localStorage.setItem("gixi_user_profile", JSON.stringify(newProfile));
  };

  const handleSignOut = () => {
    localStorage.removeItem("gixi_user_profile");
    setProfile(null);
  };

  const getIMTBg = (cat: string) => {
    switch (cat) {
      case "Kurus": return "bg-sky-100 text-sky-800 border-sky-200";
      case "Normal": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Kelebihan Berat Badan": return "bg-orange-100 text-orange-850 border-orange-200";
      case "Obesitas": return "bg-rose-100 text-rose-800 border-rose-250";
      default: return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  // Broca formula for Ideal Weight (BBI) based on Kemenkes requirements
  const calculateIdealWeight = (height: number, gender: 'Pria' | 'Wanita') => {
    if (gender === 'Pria') {
      return height > 160 ? (height - 100) - (0.1 * (height - 100)) : (height - 100);
    } else {
      return height > 150 ? (height - 100) - (0.15 * (height - 100)) : (height - 100);
    }
  };

  // If unauthorized, redirect immediately to beautiful login/registration board
  if (!profile) {
    return <GixiAuth onLoginSuccess={handleLoginSuccess} />;
  }

  const idealWeight = calculateIdealWeight(profile.height, profile.gender);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none antialiased">
      {/* Top Navigation Frame */}
      <Header />

      {/* Main Container Wrapper */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex-grow flex flex-col lg:flex-row gap-6">
        
        {/* SIDEBAR: Profile Card & Quick Action Toggles */}
        <aside className="w-full lg:w-80 shrink-0 flex flex-col gap-4">
          
          {/* User Health Profile: Sleek Glass Card */}
          <div className="glass-card rounded-2xl p-5 border border-slate-200/80 shadow-md bg-white/90">
            <div className="flex justify-between items-center mb-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Profil Kesehatan Aktif</p>
              <button 
                onClick={handleSignOut}
                className="text-[10px] font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1 transition-all cursor-pointer"
                title="Keluar / Ganti Akun"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Keluar</span>
              </button>
            </div>
            
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-full bg-emerald-50 border-2 border-emerald-400 shadow-sm overflow-hidden flex items-center justify-center text-emerald-600">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 text-sm leading-tight">{profile.name}</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">
                  {profile.gender} • {profile.age} Tahun
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              <div className="flex justify-between items-center bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                <span className="text-xs font-semibold text-slate-500">Status IMT Kemenkes</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wide border ${getIMTBg(currentIMTCategory)}`}>
                  {currentIMTCategory}
                </span>
              </div>
              
              <div className="flex justify-between items-center px-2">
                <span className="text-xs font-semibold text-slate-500">Skor IMT</span>
                <span className="text-xs font-black text-slate-800">{customIMTScore.toFixed(1)} kg/m²</span>
              </div>

              {/* REKOMENDASI BERAT BADAN IDEAL (Broca/Kemenkes formula implementation) */}
              <div className="flex justify-between items-center px-2 py-1 bg-emerald-50/30 rounded-lg border border-emerald-100/30">
                <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1">
                  <Scale className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Berat Ideal</span>
                </span>
                <span className="text-xs font-black text-emerald-700">{idealWeight.toFixed(0)} kg</span>
              </div>

              <div className="flex justify-between items-center px-2">
                <span className="text-xs font-semibold text-slate-500">Target Kalori</span>
                <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                  {targetCalories}
                </span>
              </div>
            </div>

            {/* Micro instructions to configure API Key */}
            <div className="mt-5 p-3 bg-slate-50 rounded-xl border border-slate-200/55 text-[10px] text-slate-500 leading-relaxed">
              <div className="font-bold text-slate-700 flex items-center gap-1 mb-1">
                <Info className="h-3 w-3 text-emerald-500" />
                <span>Analisis Tersinkronisasi</span>
              </div>
              Status kesehatan profil Anda otomatis dicocokkan sebagai parameter utama kelayakan penilai foto piring hidangan.
            </div>
          </div>

          {/* Quick Navigation Control List */}
          <div className="glass-card rounded-2xl p-5 border border-slate-200/80 shadow-md bg-white/90 flex-shrink-0 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Navigasi Panel Kontrol</p>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`flex items-center justify-between p-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'all'
                      ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                      : "text-slate-600 hover:bg-slate-50 border border-slate-100/50"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-emerald-500" />
                    <span>Dashboard All-in-One</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                </button>

                <button
                  onClick={() => setActiveTab('imt')}
                  className={`flex items-center justify-between p-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'imt'
                      ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                      : "text-slate-600 hover:bg-slate-50 border border-slate-100/50"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Gauge className="h-4 w-4 text-orange-500" />
                    <span>Perhitungan IMT & Kalori</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                </button>

                <button
                  onClick={() => setActiveTab('vision')}
                  className={`flex items-center justify-between p-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'vision'
                      ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                      : "text-slate-600 hover:bg-slate-50 border border-slate-100/50"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Utensils className="h-4 w-4 text-emerald-500" />
                    <span>Analisis Foto Makanan</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                </button>
              </div>
            </div>

            {/* Engine Telemetry */}
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 uppercase font-sans font-bold">Latency</span>
                <span className="text-xs font-extrabold text-emerald-600">420ms</span>
              </div>
              <div className="flex items-center gap-1 px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-extrabold border border-emerald-100">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                <span>Ready</span>
              </div>
            </div>
          </div>

        </aside>

        {/* MAIN VISUAL CONTENT MODULE: Displays dynamically depending on the selected nav */}
        <main className="flex-grow flex flex-col gap-6">
          
          {/* Header Action Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight text-slate-800 font-sans">
                  Halo, {profile.name}! 👋
                </h2>
                <span className="px-2 py-0.5 text-[9px] font-mono bg-emerald-50 text-emerald-700 font-bold border border-emerald-100 rounded-md">
                  Gizi Seimbang RI
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Berat ideal Anda adalah <strong className="text-slate-700">{idealWeight.toFixed(0)} kg</strong>. Gunakan alat di bawah untuk merancang asupan gizi presisi harian Anda.
              </p>
            </div>
            
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="px-3 py-1 bg-slate-50 border border-slate-250 text-slate-600 rounded-xl">
                Tinggi: {profile.height} cm
              </span>
              <span className="px-3 py-1 bg-slate-50 border border-slate-250 text-slate-600 rounded-xl">
                Berat: {profile.weight} kg
              </span>
            </div>
          </div>

          {/* DYNAMIC VIEWPORTS */}
          <div className="space-y-6">
            
            {/* Displaying Daily checklist integrated habits tracker */}
            {(activeTab === 'all' || activeTab === 'imt' || activeTab === 'vision') && (
              <DailyChecklist />
            )}

            {/* Rekomendasi Makanan Harian Spesifik Kategori IMT */}
            {(activeTab === 'all' || activeTab === 'imt') && (
              <DailyFoodRecommendations currentIMTCategory={currentIMTCategory} />
            )}

            {/* Displaying IMT Calculator module */}
            {(activeTab === 'all' || activeTab === 'imt') && (
              <div className="transition-all duration-300">
                <IMTCalculator onCalculated={handleIMTCalculated} />
              </div>
            )}

            {/* Displaying Food Analyzer module */}
            {(activeTab === 'all' || activeTab === 'vision') && (
              <div className="transition-all duration-300">
                <FoodAnalyzer 
                  currentIMTCategory={currentIMTCategory} 
                  onIMTCategoryChange={(cat) => {
                    setCurrentIMTCategory(cat);
                  }}
                />
              </div>
            )}

          </div>

        </main>

      </div>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-100/80 py-4 mt-12 text-center text-xs text-slate-400 font-semibold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          Gixi Core AI Dashboard © 2026. Menilai Status Nutrisi & Kriteria Makan Mandiri Kemenkes RI secara Cepat.
        </div>
      </footer>
    </div>
  );
}
