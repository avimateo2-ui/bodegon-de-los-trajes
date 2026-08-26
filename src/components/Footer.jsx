import React from 'react';
import { Shirt, ShieldCheck, Heart, MapPin, Phone, Mail, Sparkles, Send } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Footer({ setActiveTab }) {
  const { activeSeason } = useTheme();

  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950 text-slate-300 text-xs">
      
      {/* Top Value Banner */}
      <div className="border-b border-white/10 bg-gradient-to-r from-slate-900 via-rose-950/20 to-slate-900 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Sistema Visual de 12 Meses</h4>
              <p className="text-[11px] text-slate-400">Cada mes estrenamos temática, paletas de color y disfraces únicos.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Desinfección Higiénica Garantizada</h4>
              <p className="text-[11px] text-slate-400">Proceso de esterilización por ozono y vapor pre-entrega.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Fianza 100% Reembolsable</h4>
              <p className="text-[11px] text-slate-400">Devolución inmediata al retornar la prenda en buen estado.</p>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-500 text-white flex items-center justify-center font-bold">
              <Shirt className="w-4 h-4" />
            </div>
            <span className="text-base font-black text-white font-heading">
              Bodegón <span className="text-gradient">de los Trajes</span>
            </span>
          </div>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            La mayor boutique interactiva de indumentaria festiva, histórica, teatral y de cosplay. Más de 5,000 trajes listos para alquilar o comprar.
          </p>
          <div className="pt-2 text-[10px] text-rose-400 font-semibold">
            Actualmente en temporada: {activeSeason.name} — {activeSeason.badge}
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="space-y-3">
          <h4 className="font-bold text-white text-xs uppercase tracking-wider font-heading">Navegación Rápida</h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => setActiveTab('catalog')} className="hover:text-rose-400 transition">
                Catálogo de Disfraces
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('outfit-builder')} className="hover:text-rose-400 transition">
                Probador Virtual & Taller
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('admin')} className="hover:text-amber-400 transition">
                Panel de Administración (Admin)
              </button>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="space-y-3">
          <h4 className="font-bold text-white text-xs uppercase tracking-wider font-heading">Sede & Atenciones</h4>
          <ul className="space-y-2 text-slate-400">
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Calle de la Mascarada 42, Madrid</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-rose-400 shrink-0" />
              <span>+34 912 345 678</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-rose-400 shrink-0" />
              <span>contacto@bodegondelostrajes.es</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-3">
          <h4 className="font-bold text-white text-xs uppercase tracking-wider font-heading">Novedades de Temporada</h4>
          <p className="text-slate-400 text-[11px]">Recibe en tu correo las aperturas de catálogo mensual de cada temática.</p>
          
          <form onSubmit={(e) => { e.preventDefault(); alert('¡Gracias por suscribirte al boletín de temporadas!'); }} className="flex gap-2">
            <input
              type="email"
              required
              placeholder="tu@email.com"
              className="flex-1 bg-slate-900 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Legal Copyright */}
      <div className="border-t border-white/10 py-4 px-4 text-center text-[11px] text-slate-500">
        © 2026 Bodegón de los Trajes S.L. Todos los derechos reservados.
      </div>
    </footer>
  );
}
