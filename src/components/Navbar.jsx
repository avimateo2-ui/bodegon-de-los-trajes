import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Search, 
  Calendar, 
  ShieldCheck, 
  Shirt, 
  SlidersHorizontal, 
  ChevronDown, 
  RotateCcw,
  Tag,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useInventory } from '../context/InventoryContext';

export default function Navbar({ activeTab, setActiveTab, onOpenProductModal, searchQuery, setSearchQuery }) {
  const { activeSeason, activeMonthId, SEASONS, changeMonth, autoSync, toggleAutoSync } = useTheme();
  const { totalItemCount, setIsCartOpen } = useCart();
  const { costumes } = useInventory();

  const [isMonthMenuOpen, setIsMonthMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const monthMenuRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (monthMenuRef.current && !monthMenuRef.current.contains(e.target)) {
        setIsMonthMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter costumes for live search dropdown
  const searchResults = searchQuery.trim() !== '' 
    ? costumes.filter(c => 
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md border-b border-white/10 transition-colors duration-500 bg-slate-950/80">
      {/* Top Announcement & Seasonal Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border-b border-white/5 py-1.5 px-4 text-xs font-medium text-slate-300 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse">
            {activeSeason.badge}
          </span>
          <span className="hidden sm:inline text-slate-300">
            {activeSeason.title} — Disfraces exclusivos de temporada en Alquiler & Venta
          </span>
        </div>

        {/* Quick Month Selector & Auto-Sync */}
        <div className="flex items-center gap-3 relative" ref={monthMenuRef}>
          <button 
            onClick={() => setIsMonthMenuOpen(!isMonthMenuOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white transition text-xs font-semibold border border-white/15"
          >
            <Calendar className="w-3.5 h-3.5 text-rose-400" />
            <span>Mes: {activeSeason.name}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {/* Month Selection Modal / Dropdown */}
          {isMonthMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-72 p-3 glass-panel rounded-xl shadow-2xl border border-white/20 z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Sistema de 12 Meses
                </span>
                <button
                  onClick={toggleAutoSync}
                  className={`text-[11px] px-2 py-0.5 rounded flex items-center gap-1 transition ${
                    autoSync 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                      : 'bg-white/10 text-slate-400 hover:text-white'
                  }`}
                  title="Sincronizar automáticamente con el mes real del calendario"
                >
                  <RotateCcw className="w-3 h-3" />
                  {autoSync ? 'Auto Fecha' : 'Manual'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-1.5 max-h-60 overflow-y-auto pr-1">
                {SEASONS.map(m => {
                  const isActive = m.id === activeMonthId;
                  return (
                    <button
                      key={m.id}
                      onClick={() => {
                        changeMonth(m.id);
                        setIsMonthMenuOpen(false);
                      }}
                      className={`flex flex-col items-center justify-center p-2 rounded-lg text-xs transition font-medium ${
                        isActive
                          ? 'bg-gradient-to-b from-rose-500 to-rose-700 text-white font-bold shadow-lg ring-2 ring-rose-400/50'
                          : 'bg-white/5 hover:bg-white/15 text-slate-300'
                      }`}
                    >
                      <span className="text-[10px] text-slate-400 font-mono">#{m.id}</span>
                      <span className="truncate w-full text-center">{m.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('catalog')}>
          <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-rose-500/80 shadow-lg shadow-rose-500/30 flex items-center justify-center shrink-0 animate-pulse-glow">
            <img 
              src="/hero_bodegon.jpg" 
              alt="Bodegón de los Trajes Logo" 
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white leading-none font-heading">
              Bodegón <span className="text-gradient">de los Trajes</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide">
              Alquiler & Venta de Indumentaria Visual
            </p>
          </div>
        </div>

        {/* Live Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar trajes, piratas, medieval, brujas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              className="w-full pl-9 pr-4 py-2 bg-slate-900/90 text-sm text-white rounded-xl border border-white/15 focus:outline-none focus:border-rose-500/80 focus:ring-2 focus:ring-rose-500/20 transition"
            />
          </div>

          {/* Autocomplete Search Dropdown */}
          {isSearchFocused && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 glass-panel rounded-xl p-2 shadow-2xl border border-white/20 z-50">
              <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider">
                Resultados Rápidos
              </div>
              {searchResults.map(costume => (
                <div
                  key={costume.id}
                  onClick={() => {
                    onOpenProductModal(costume);
                    setSearchQuery('');
                  }}
                  className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-lg cursor-pointer transition"
                >
                  <img src={costume.image} alt={costume.title} className="w-10 h-10 rounded-md object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white truncate">{costume.title}</p>
                    <p className="text-[10px] text-slate-400">{costume.category} • Alquiler: {costume.rentalPrice}€/día</p>
                  </div>
                  <Eye className="w-4 h-4 text-rose-400" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navigation Tabs & Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <nav className="hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                activeTab === 'catalog'
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              Catálogo
            </button>

            <button
              onClick={() => setActiveTab('outfit-builder')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                activeTab === 'outfit-builder'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Probador Virtual
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              title="Acceso Restringido a Administrador"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Panel Admin</span>
            </button>
          </nav>

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-bold shadow-lg shadow-rose-500/20 transition border border-rose-400/30"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Reserva</span>
            {totalItemCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-white text-rose-600 font-extrabold text-[11px] flex items-center justify-center animate-bounce shadow">
                {totalItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Tab Bar Navigation */}
      <div className="flex lg:hidden justify-around border-t border-white/10 py-2 px-2 bg-slate-950/90 text-xs font-medium">
        <button
          onClick={() => setActiveTab('catalog')}
          className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg ${
            activeTab === 'catalog' ? 'text-rose-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Shirt className="w-4 h-4" />
          <span>Catálogo</span>
        </button>
        <button
          onClick={() => setActiveTab('outfit-builder')}
          className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg ${
            activeTab === 'outfit-builder' ? 'text-purple-400 font-bold' : 'text-slate-400'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Probador</span>
        </button>
        <button
          onClick={() => setActiveTab('admin')}
          className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg ${
            activeTab === 'admin' ? 'text-amber-400 font-bold' : 'text-slate-400'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Admin</span>
        </button>
      </div>
    </header>
  );
}
