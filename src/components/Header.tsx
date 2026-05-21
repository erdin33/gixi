/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart, Activity, ShieldCheck, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Logo and App Title */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-md shadow-emerald-100">
            <Activity className="h-6 w-6" id="gixi-logo-icon" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 font-sans" id="gixi-app-title">
                Gixi
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-700 bg-emerald-50 rounded-full flex items-center gap-1 border border-emerald-100">
                <Sparkles className="h-2.5 w-2.5" /> Core AI Engine v1.2
              </span>
            </div>
            <p className="text-xs text-slate-500">Asisten Nutrisi Pencari Status IMT & Penilai Foto Makanan Cerdas</p>
          </div>
        </div>

        {/* Informative Status Badges */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 text-slate-600 rounded-lg text-xs font-medium border border-slate-100">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Standar Kemenkes RI</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50/50 text-emerald-700 rounded-lg text-xs font-medium border border-emerald-100/30">
            <Heart className="h-4 w-4 text-rose-500 fill-rose-500 animate-pulse" />
            <span>100% Edukatif & Akurat</span>
          </div>
        </div>

      </div>
    </header>
  );
}
