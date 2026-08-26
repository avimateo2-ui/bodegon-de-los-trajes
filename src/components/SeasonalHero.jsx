import React from 'react';
import { Sparkles, Calendar, ArrowRight, Shield, Award, CheckCircle, Eye } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import ParticleCanvas from './ParticleCanvas';

export default function SeasonalHero({ selectedCategory, setSelectedCategory }) {
  const { activeSeason, activeMonthId, changeMonth, SEASONS } = useTheme();

  return (
    <div className="relative overflow-hidden rounded-3xl mb-10 border border-white/20 bg-slate-900 shadow-2xl transition-all duration-700">
      
      {/* Dynamic Animated Particles Overlay */}
      <ParticleCanvas />

      {/* Main Container with Grid: Left Text Info, Right Edge-to-Edge Bright Photo Frame */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[460px]">
        
        {/* Left Column: Text & 12 Visible Seasons Grid (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-10 space-y-6 flex flex-col justify-between h-full bg-slate-950/80 backdrop-blur-md">
          
          {/* Top Badge & Season Info */}
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-slate-900 text-white border border-white/30 shadow-2xl">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
              <span>Colección Destacada • {activeSeason.name}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
              <span className="text-amber-300 font-bold">{activeSeason.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none font-heading drop-shadow-md">
              {activeSeason.title}
            </h2>

            <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
              {activeSeason.subtitle}
            </p>

            <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-white/20 shadow-xl">
              <p className="text-xs italic text-amber-200 font-serif">
                "{activeSeason.quote}"
              </p>
            </div>
          </div>

          {/* ALL 12 SEASONS VISIBLE GRID (ENERO A DICIEMBRE) */}
          <div className="pt-4 border-t border-white/20 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-white uppercase tracking-widest flex items-center gap-2">
                <Calendar className="w-4 h-4 text-rose-400" />
                LAS 12 TEMPORADAS DEL AÑO (VISIBLES DE ENERO A DICIEMBRE)
              </span>
              <span className="text-[10px] text-amber-300 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                12 Meses Listos
              </span>
            </div>

            {/* Grid 6 cols on sm / 4 cols on xs so ALL 12 months are 100% visible simultaneously! */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {SEASONS.map((season) => {
                const isSelected = season.id === activeMonthId;
                return (
                  <button
                    key={season.id}
                    onClick={() => changeMonth(season.id)}
                    className={`px-2 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex flex-col items-center justify-center border text-center ${
                      isSelected
                        ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white border-white/70 shadow-2xl scale-105 ring-2 ring-amber-300/60'
                        : 'bg-slate-900/90 hover:bg-white/20 text-slate-200 hover:text-white border-white/20'
                    }`}
                  >
                    <span className="font-mono text-[9px] text-slate-400">#{season.id < 10 ? `0${season.id}` : season.id}</span>
                    <span className="truncate w-full text-[11px]">{season.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feature Badges */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-white font-semibold pt-1">
            <div className="flex items-center gap-1.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-white/20 shadow-lg">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Fotos de Alta Definición</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-white/20 shadow-lg">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Fianza 100% Reembolsable</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-white/20 shadow-lg">
              <CheckCircle className="w-4 h-4 text-rose-400" />
              <span>12 Temporadas Integradas</span>
            </div>
          </div>

        </div>

        {/* Right Column: Edge-to-Edge Full Fit Photo Showcase (5 cols) */}
        <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[480px] overflow-hidden bg-slate-950">
          <img 
            src={activeSeason.heroImage} 
            alt={activeSeason.title}
            className="w-full h-full object-cover object-center brightness-105 contrast-105 opacity-100 transition-all duration-700 ease-out"
          />
          
          {/* Subtle Bottom Badge Overlay */}
          <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/20 text-center shadow-2xl">
            <span className="text-xs font-black text-amber-300 tracking-wide uppercase">
              📸 Portada Oficial • {activeSeason.name}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
