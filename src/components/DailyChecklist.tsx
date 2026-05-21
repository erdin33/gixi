/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { CheckSquare, Square, Award, RefreshCw, Sparkles, Check, CheckCircle2 } from "lucide-react";

interface ChecklistItem {
  id: string;
  task: string;
  category: string;
  completed: boolean;
}

export default function DailyChecklist() {
  const [items, setItems] = useState<ChecklistItem[]>(() => {
    const saved = localStorage.getItem("gixi_daily_checklist");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      { id: "water", task: "Minum Air Putih 2L (8 Gelas)", category: "Hidrasi", completed: false },
      { id: "veggies", task: "Konsumsi Sayur & Buah Porsi Cukup", category: "Nutrisi", completed: false },
      { id: "activity", task: "Olahraga / Aktivitas Fisik 30 Menit", category: "Kebugaran", completed: false },
      { id: "gixi_snap", task: "Gunakan Gixi Vision AI untuk Foto Hidangan", category: "Teknologi", completed: false },
      { id: "sugar_limit", task: "Batasi konsumsi Gula, Garam, & Minyak jenuh", category: "Pencegahan", completed: false }
    ];
  });

  useEffect(() => {
    localStorage.setItem("gixi_daily_checklist", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    const handleStorageUpdate = () => {
      const saved = localStorage.getItem("gixi_daily_checklist");
      if (saved) {
        try {
          setItems(JSON.parse(saved));
        } catch (e) {
          console.error("Failed to parse checklist on update", e);
        }
      }
    };
    window.addEventListener("storage", handleStorageUpdate);
    return () => {
      window.removeEventListener("storage", handleStorageUpdate);
    };
  }, []);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const resetAll = () => {
    setItems((prev) => prev.map((item) => ({ ...item, completed: false })));
  };

  const completedCount = items.filter((i) => i.completed).length;
  const progressPercent = Math.round((completedCount / items.length) * 100);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
      {/* Ribbon Banner */}
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-4.5 w-4.5 text-emerald-600" />
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider font-sans">
            Rencana Checklist Gizi Harian Kemenkes
          </h3>
        </div>
        
        <button
          onClick={resetAll}
          className="text-[10px] font-bold text-slate-400 hover:text-emerald-600 cursor-pointer flex items-center gap-1 transition-all"
          title="Reset Harian"
        >
          <RefreshCw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="p-5">
        
        {/* Progress Display */}
        <div className="mb-5 bg-slate-50 border border-slate-200/50 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Skor Kepatuhan Diet</span>
            <strong className="text-lg font-black text-slate-800 mt-0.5 block">{progressPercent}% Tercapai</strong>
          </div>

          <div className="flex items-center gap-2">
            {progressPercent === 100 ? (
              <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce shadow">
                <Check className="h-5 w-5 stroke-[3]" />
              </div>
            ) : (
              <div className="h-10 w-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold">
                {completedCount}/{items.length}
              </div>
            )}
          </div>
        </div>

        {/* Master Progress Bar */}
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-5">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Task Items Grid */}
        <div className="space-y-2.5">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`w-full text-left p-3 rounded-xl border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                item.completed
                  ? "bg-emerald-50/20 shadow-3xs border-emerald-100"
                  : "bg-white border-slate-100 hover:bg-slate-50/50 hover:border-slate-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`transition-all ${item.completed ? "text-emerald-500" : "text-slate-300"}`}>
                  {item.completed ? (
                    <CheckCircle2 className="h-5 w-5 fill-emerald-50 text-emerald-600" />
                  ) : (
                    <div className="h-5 w-5 rounded-md border-2 border-slate-300" />
                  )}
                </div>
                <div>
                  <span className={`text-xs font-bold block ${item.completed ? "text-slate-500 line-through font-normal" : "text-slate-800"}`}>
                    {item.task}
                  </span>
                  <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider">{item.category}</span>
                </div>
              </div>

              {item.completed && (
                <span className="text-[10px] font-black text-emerald-600 font-sans tracking-wide">✓ Done</span>
              )}
            </button>
          ))}
        </div>

        {progressPercent === 100 && (
          <div className="mt-4 p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl text-center text-xs font-bold text-emerald-800 animate-pulse">
            🌟 Sempurna! Anda memenuhi seluruh kriteria pola hidup sehat Kemenkes RI hari ini!
          </div>
        )}

      </div>
    </div>
  );
}
