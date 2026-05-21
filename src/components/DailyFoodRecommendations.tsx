/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sparkles, Utensils, Flame, Check, Plus, AlertCircle, Apple, BookmarkCheck } from "lucide-react";

interface DailyFoodRecommendationsProps {
  currentIMTCategory: string;
}

interface MealItem {
  name: string;
  portion: string;
  calories: number;
  protein: string;
  benefit: string;
  foodGroup: "Karbohidrat" | "Protein Hewani" | "Protein Nabati" | "Sayur & Buah";
}

interface RecommendationSchedule {
  breakfast: MealItem;
  lunch: MealItem;
  snack: MealItem;
  dinner: MealItem;
  totalCalories: number;
  advice: string;
}

export default function DailyFoodRecommendations({ currentIMTCategory }: DailyFoodRecommendationsProps) {
  const [addedMeals, setAddedMeals] = useState<string[]>([]);
  const [activeMealTab, setActiveMealTab] = useState<"all" | "breakfast" | "lunch" | "snack" | "dinner">("all");

  // Custom curated menus for each IMT Category aligning with Indonesian Gizi Seimbang Kemenkes
  const recommendationsData: Record<string, RecommendationSchedule> = {
    "Kurus": {
      totalCalories: 2300,
      breakfast: {
        name: "Nasi Uduk Komplet Gizi Tinggi",
        portion: "1 Piring sedang dengan Telur Bulat & Tempe Orek",
        calories: 550,
        protein: "18g",
        benefit: "Meningkatkan asupan energi awal dengan lemak sehat sereal nasi uduk.",
        foodGroup: "Karbohidrat"
      },
      lunch: {
        name: "Nasi Putih + Pepes Udang & Tahu Tempe Bacem",
        portion: "1.5 Centong nasi, 2 Pepes udang, 1 Tahu, 1 Tempe",
        calories: 680,
        protein: "28g",
        benefit: "Makanan padat nutrisi tinggi protein untuk mendorong pembentukan massa otot.",
        foodGroup: "Protein Hewani"
      },
      snack: {
        name: "Pisang Mas / Alpukat Kocok Madu",
        portion: "1 Mangkok kecil alpukat madu tanpa gula pasir",
        calories: 320,
        protein: "4g",
        benefit: "Lemak murni nabati sehat mambantu penambahan berat badan alami.",
        foodGroup: "Sayur & Buah"
      },
      dinner: {
        name: "Nasi + Ikan Kembung Bakar & Sayur Lodeh",
        portion: "1.5 Centong nasi, 1 Ikan kembung, Sayur lodeh lengkap",
        calories: 750,
        protein: "24g",
        benefit: "Asam lemak Omega-3 melimpah dari ikan kembung lokal bernutrisi tinggi.",
        foodGroup: "Protein Hewani"
      },
      advice: "Fokus konsumsi makanan padat kalori dengan porsi protein lebih tinggi. Makan teratur 3 kali sehari diselingi 2 kali camilan padat gizi seperti buah alpukat atau kacang-kacangan."
    },
    "Normal": {
      totalCalories: 2000,
      breakfast: {
        name: "Bubur Ayam Kampung Oat / Beras Merah",
        portion: "1 Mangkok sedang dengan suwiran ayam, daun bawang, kuah kuning tipis",
        calories: 420,
        protein: "16g",
        benefit: "Karbohidrat kompleks melepaskan energi secara berkala dan stabil sepanjang pagi.",
        foodGroup: "Karbohidrat"
      },
      lunch: {
        name: "Nasi Merah + Sup Ayam Fillet & Tumis Jamur Tahu",
        portion: "1 Centong nasi merah murni, 1 Mangkok sup bening, Tumis tahu",
        calories: 580,
        protein: "24g",
        benefit: "Komposisi rendah kolesterol, tinggi serat, menjaga kebugaran stamina sepanjang hari.",
        foodGroup: "Protein Nabati"
      },
      snack: {
        name: "Potongan Pepaya & Melon Segar Kemenkes",
        portion: "1 Piring kecil camilan segar buah lokal",
        calories: 180,
        protein: "2g",
        benefit: "Kapasitas enzim pencernaan prima serta hidrasi vitamin serat alami.",
        foodGroup: "Sayur & Buah"
      },
      dinner: {
        name: "Ikan Mujair/Nila Panggang + Cah Kangkung Bawang Putih",
        portion: "1 Centong nasi merah kecil, 1 Ikan nila bakar, 1 Porsi kecil kangkung",
        calories: 520,
        protein: "22g",
        benefit: "Asupan makan malam ringan, rendah lemak jenuh mencegah penumpukan gula tidur.",
        foodGroup: "Protein Hewani"
      },
      advice: "Pertahankan pola makan seimbang ini dengan prinsip 'Isi Piringku'. Batasi konsumsi minyak gorengan berlebih dan pertahankan olahraga 150 menit seminggu."
    },
    "Kelebihan Berat Badan": {
      totalCalories: 1700,
      breakfast: {
        name: "Omelet Putih Telur dengan Sayur Bayam & Roti Gandum",
        portion: "2 Putih telur dadar tanpa minyak, 1 Lembar roti gandum panggang",
        calories: 310,
        protein: "14g",
        benefit: "Rendah kalori, kaya serat gandum penyedia rasa kenyang bertahan lama.",
        foodGroup: "Protein Hewani"
      },
      lunch: {
        name: "Nasi Merah Porsi Sedikit + Pepes Ayam Tanpa Kulit + Lalapan",
        portion: "0.75 Centong nasi merah, 1 Bungkus pepes ayam, Sambal rebus segar",
        calories: 450,
        protein: "26g",
        benefit: "Mengecilkan lingkar perut dengan memangkas kontribusi lemak jenuh minyak gorengan.",
        foodGroup: "Protein Hewani"
      },
      snack: {
        name: "Apel Malang Rebus / Apel Merah Segar",
        portion: "1 Buah apel segar berukuran sedang",
        calories: 95,
        protein: "1g",
        benefit: "Pektin apel mengikat kolesterol jenuh berlebih pada sistem metabolisme gizi.",
        foodGroup: "Sayur & Buah"
      },
      dinner: {
        name: "Gado-Gado Siram Bumbu Kacang Encer (Minimalis Gula)",
        portion: "1 Porsi sedang gado-gado kencur dengan telur rebus tanpa kerupuk mlinjo",
        calories: 400,
        protein: "15g",
        benefit: "Memaksimalkan sayuran serat bayam, kol, toge guna menyerap kalori malam hari.",
        foodGroup: "Protein Nabati"
      },
      advice: "Ubah pola karbohidrat sederhana (nasi putih ganti nasi merah/gandum). Tingkatkan proporsi sayur 'Isi Piringku' menjadi 50% dari total piring makan."
    },
    "Obesitas": {
      totalCalories: 1500,
      breakfast: {
        name: "Smoothie Hijau (Bayam, Apel, Air Lemon, sedikit Chia Seed)",
        portion: "1 Gelas besar serat blender murni tanpa sirup gula",
        calories: 210,
        protein: "5g",
        benefit: "Detoksifikasi tinggi serat memicu pembakaran metabolisme lipid dini.",
        foodGroup: "Sayur & Buah"
      },
      lunch: {
        name: "Sup Labu Parang + Dada Ayam Kukus Kemangi",
        portion: "150 gram Dada ayam rebus bumbu jahe kunyit, Sup labu segar",
        calories: 380,
        protein: "32g",
        benefit: "Rasio protein luar biasa tinggi berkalori murni minimalis pemicu defisit kalori.",
        foodGroup: "Protein Hewani"
      },
      snack: {
        name: "Yogurt Tawar (Plain Yogurt) Rendah Lemak",
        portion: "1 Cup kecil yogurt tanpa pemanis tambahan",
        calories: 90,
        protein: "7g",
        benefit: "Kandungan probiotik seimbangkan mikroflora usus menurunkan absorpsi lipida.",
        foodGroup: "Protein Nabati"
      },
      dinner: {
        name: "Tumis Tofu Brokoli Bawang Putih Serat Maksimal",
        portion: "1 Mangkok sedang tumisan tofu kukus bebas garam natrium berlebih",
        calories: 320,
        protein: "13g",
        benefit: "Bebas asupan minyak jenuh malam hari guna mempercepat proses pembakaran kalori saat tidur.",
        foodGroup: "Protein Nabati"
      },
      advice: "Lakukan defisit kalori terarah bimbingan dokter. Jauhi gorengan, tepung bakwan, minum air hangat sebelum makan, dan usahakan jalan cepat 45 menit setiap sore."
    }
  };

  const schedule = recommendationsData[currentIMTCategory] || recommendationsData["Normal"];

  const handleAddMealChecklist = (mealName: string, category: string) => {
    if (addedMeals.includes(mealName)) return;

    // Retrieve existing checklist
    const saved = localStorage.getItem("gixi_daily_checklist");
    let currentChecklist = [];
    if (saved) {
      try {
        currentChecklist = JSON.parse(saved);
      } catch (e) {
        currentChecklist = [];
      }
    }

    // Add new task representing recommended food consumption
    const newId = `rec_${Date.now()}`;
    const newTask = {
      id: newId,
      task: `Konsumsi: ${mealName} (${category})`,
      category: "Diet Rekomendasi",
      completed: false
    };

    const updatedChecklist = [...currentChecklist, newTask];
    localStorage.setItem("gixi_daily_checklist", JSON.stringify(updatedChecklist));
    setAddedMeals([...addedMeals, mealName]);

    // Dispatch storage event to alert other components (like DailyChecklist) to refresh
    window.dispatchEvent(new Event("storage"));
  };

  const renderMealCard = (type: "Sarapan" | "Makan Siang" | "Selingan" | "Makan Malam", meal: MealItem) => {
    const isAdded = addedMeals.includes(meal.name);
    
    return (
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/60 hover:border-emerald-300 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="px-2.5 py-0.5 bg-slate-900 text-white rounded text-[9px] font-black uppercase tracking-wider">
              {type}
            </span>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
              {meal.foodGroup}
            </span>
          </div>

          <h4 className="text-xs font-black text-slate-800 leading-snug">{meal.name}</h4>
          <p className="text-[10px] text-slate-500 font-bold mt-1">Porsi: {meal.portion}</p>
          <p className="text-[10px] text-slate-600 mt-2 italic leading-relaxed">"{meal.benefit}"</p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-200/50 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">
              {meal.calories} kkal
            </span>
            <span className="text-[10px] font-mono text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded font-bold">
              Pro: {meal.protein}
            </span>
          </div>

          <button
            onClick={() => handleAddMealChecklist(meal.name, type)}
            disabled={isAdded}
            className={`px-2.5 py-1 text-[9px] font-black rounded-lg uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer ${
              isAdded
                ? "bg-emerald-100 text-emerald-700 font-bold border border-emerald-200"
                : "bg-slate-200 hover:bg-emerald-600 hover:text-white text-slate-700"
            }`}
          >
            {isAdded ? (
              <>
                <Check className="h-3 w-3 stroke-[3]" />
                <span>MASUK DAFTAR</span>
              </>
            ) : (
              <>
                <Plus className="h-3 w-3" />
                <span>+ PLAN</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
      {/* Ribbon Header */}
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Apple className="h-5 w-5 text-emerald-600" />
          <h2 className="text-md font-bold text-slate-800 font-sans">Rekomendasi Menu Makanan Harian Kemenkes</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="px-2 py-0.5 text-[9px] font-mono bg-emerald-100 text-emerald-700 font-bold border border-emerald-100 rounded-md">
            Target Total ~{schedule.totalCalories} kkal
          </span>
        </div>
      </div>

      <div className="p-6">
        {/* Dynamic Category Context Card */}
        <div className="mb-6 p-4 bg-emerald-50/20 border border-emerald-100 rounded-xl">
          <div className="flex gap-2 items-start">
            <Sparkles className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-black text-emerald-950 uppercase tracking-wide">
                Gizi Seimbang Spesifik: {currentIMTCategory}
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed font-medium">
                {schedule.advice}
              </p>
            </div>
          </div>
        </div>

        {/* Tab Filter */}
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-4 text-xs font-bold font-sans">
          <button
            onClick={() => setActiveMealTab("all")}
            className={`flex-grow py-1.5 rounded-lg text-center transition-all cursor-pointer ${
              activeMealTab === "all" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Semua Menu
          </button>
          <button
            onClick={() => setActiveMealTab("breakfast")}
            className={`flex-grow py-1.5 rounded-lg text-center transition-all cursor-pointer ${
              activeMealTab === "breakfast" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Sarapan
          </button>
          <button
            onClick={() => setActiveMealTab("lunch")}
            className={`flex-grow py-1.5 rounded-lg text-center transition-all cursor-pointer ${
              activeMealTab === "lunch" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Makan Siang
          </button>
          <button
            onClick={() => setActiveMealTab("snack")}
            className={`flex-grow py-1.5 rounded-lg text-center transition-all cursor-pointer ${
              activeMealTab === "snack" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Selingan
          </button>
          <button
            onClick={() => setActiveMealTab("dinner")}
            className={`flex-grow py-1.5 rounded-lg text-center transition-all cursor-pointer ${
              activeMealTab === "dinner" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Makan Malam
          </button>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(activeMealTab === "all" || activeMealTab === "breakfast") &&
            renderMealCard("Sarapan", schedule.breakfast)}
          {(activeMealTab === "all" || activeMealTab === "lunch") &&
            renderMealCard("Makan Siang", schedule.lunch)}
          {(activeMealTab === "all" || activeMealTab === "snack") &&
            renderMealCard("Selingan", schedule.snack)}
          {(activeMealTab === "all" || activeMealTab === "dinner") &&
            renderMealCard("Makan Malam", schedule.dinner)}
        </div>

        <div className="mt-5 p-3.5 bg-slate-50 border border-slate-200/50 rounded-xl text-[10px] text-slate-500 leading-relaxed font-medium flex items-start gap-2">
          <AlertCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
          <span>
            <strong>Catatan Kemenkes:</strong> Klik tombol <strong>+ PLAN</strong> pada hidangan di atas untuk menyisipkannya langsung ke dalam <strong>Checklist Rencana Gizi Harian</strong> utama Anda sehingga kedisiplinan asupan terekam mulus.
          </span>
        </div>

      </div>
    </div>
  );
}
