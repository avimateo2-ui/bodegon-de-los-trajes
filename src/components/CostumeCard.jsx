import React from 'react';
import { Star, Calendar, ShoppingBag, Eye, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function CostumeCard({ costume, onOpenModal }) {
  const { activeMonthId } = useTheme();
  const isSeasonalMatch = costume.featuredMonth === activeMonthId;

  return (
    <div className="group relative rounded-2xl glass-panel overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-rose-500/10 border border-white/20 flex flex-col justify-between bg-slate-900">
      
      {/* Top Image Section - Full Fit Edge-to-Edge Bright Photo, No Blank Spaces */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-950">
        <img
          src={costume.image}
          alt={costume.title}
          className="w-full h-full object-cover object-top brightness-105 contrast-105 opacity-100 group-hover:scale-105 transition-all duration-500 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start gap-2 z-10">
          {/* Category Tag */}
          <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-900/90 text-white border border-white/20 shadow-md">
            {costume.category}
          </span>

          {/* Seasonal Theme Badge */}
          {isSeasonalMatch && (
            <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-lg animate-bounce">
              ⭐ Destacado Mes
            </span>
          )}
        </div>

        {/* Quick View Floating Hover Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/40 backdrop-blur-[2px] z-20">
          <button
            onClick={() => onOpenModal(costume)}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-extrabold shadow-2xl flex items-center gap-2 hover:bg-rose-500 transition transform group-hover:scale-100 scale-90 border border-white/20"
          >
            <Eye className="w-4 h-4 text-amber-400" />
            Ver Detalles & Reserva
          </button>
        </div>

        {/* Stock status indicator bottom left */}
        <div className="absolute bottom-3 left-3 z-10">
          {costume.stock > 3 ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 shadow">
              <CheckCircle2 className="w-3 h-3" />
              Stock Disponible ({costume.stock})
            </span>
          ) : costume.stock > 0 ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950/90 text-amber-300 border border-amber-500/40 shadow">
              <AlertTriangle className="w-3 h-3" />
              ¡Quedan solo {costume.stock}!
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-950/90 text-rose-300 border border-rose-500/40 shadow">
              Agotado
            </span>
          )}
        </div>
      </div>

      {/* Costume Info Section */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-slate-900">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1 text-xs">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(costume.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-slate-200 font-bold text-[11px]">{costume.rating}</span>
            <span className="text-slate-400 text-[10px]">({costume.reviewsCount})</span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onOpenModal(costume)}
            className="text-base font-bold text-white group-hover:text-rose-400 transition cursor-pointer line-clamp-1 font-heading"
          >
            {costume.title}
          </h3>

          {/* Available Sizes */}
          <div className="flex items-center gap-1 mt-2">
            <span className="text-[10px] text-slate-400 mr-1">Tallas:</span>
            {costume.sizes.map((size) => (
              <span 
                key={size} 
                className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-[10px] text-slate-200 font-mono"
              >
                {size}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Action */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-rose-400">{costume.rentalPrice}€</span>
              <span className="text-[11px] text-slate-400">/día alquiler</span>
            </div>
            <p className="text-[10px] text-slate-400">
              Venta: <span className="text-slate-200 font-semibold">{costume.purchasePrice}€</span>
            </p>
          </div>

          <button
            onClick={() => onOpenModal(costume)}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-rose-500 text-white text-xs font-bold transition flex items-center gap-1.5 border border-white/15 hover:border-rose-400 shadow-md"
          >
            <Calendar className="w-3.5 h-3.5 text-rose-400 group-hover:text-white" />
            Reservar
          </button>
        </div>

      </div>

    </div>
  );
}
