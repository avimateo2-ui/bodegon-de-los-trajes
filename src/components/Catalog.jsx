import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  SlidersHorizontal, 
  Tag, 
  RotateCcw, 
  Search, 
  Check, 
  ChevronDown, 
  Sparkles, 
  Grid, 
  ListFilter
} from 'lucide-react';
import CostumeCard from './CostumeCard';
import { CATEGORIES, SIZES, SEASONS } from '../data/seasons';
import { useInventory } from '../context/InventoryContext';
import { useTheme } from '../context/ThemeContext';

export default function Catalog({ onOpenProductModal, searchQuery }) {
  const { costumes } = useInventory();
  const { activeMonthId } = useTheme();

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedSize, setSelectedSize] = useState("Todas");
  const [modeFilter, setModeFilter] = useState("all"); // "all", "rental", "purchase"
  const [maxRentalPrice, setMaxRentalPrice] = useState(60);
  const [monthFilter, setMonthFilter] = useState("all"); // "all" or month id 1..12
  const [sortBy, setSortBy] = useState("popular"); // "popular", "price-low", "price-high", "rating"

  // Filter costumes logic
  const filteredCostumes = useMemo(() => {
    return costumes.filter(c => {
      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = c.title.toLowerCase().includes(query);
        const matchesCategory = c.category.toLowerCase().includes(query);
        const matchesDesc = c.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCategory && !matchesDesc) return false;
      }

      // Category filter
      if (selectedCategory !== "Todos" && c.category !== selectedCategory) {
        return false;
      }

      // Size filter
      if (selectedSize !== "Todas" && !c.sizes.includes(selectedSize)) {
        return false;
      }

      // Mode filter
      if (modeFilter === "rental" && c.rentalPrice <= 0) return false;
      if (modeFilter === "purchase" && c.purchasePrice <= 0) return false;

      // Price filter
      if (c.rentalPrice > maxRentalPrice) return false;

      // Month filter
      if (monthFilter !== "all" && c.featuredMonth !== parseInt(monthFilter, 10)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'popular') return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      if (sortBy === 'price-low') return a.rentalPrice - b.rentalPrice;
      if (sortBy === 'price-high') return b.rentalPrice - a.rentalPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [costumes, searchQuery, selectedCategory, selectedSize, modeFilter, maxRentalPrice, monthFilter, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("Todos");
    setSelectedSize("Todas");
    setModeFilter("all");
    setMaxRentalPrice(60);
    setMonthFilter("all");
    setSortBy("popular");
  };

  return (
    <section className="space-y-6">
      
      {/* 12-MONTH VISIBLE SEASONAL GRID SHOWCASE */}
      <div className="glass-panel p-5 rounded-2xl border border-white/15 bg-slate-900 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
              Explorar las 12 Temporadas de Indumentaria (Enero a Diciembre)
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-semibold hidden sm:inline">
            Selecciona un mes para cambiar el ambiente visual
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
          {SEASONS.map((m) => {
            const isSelected = m.id === activeMonthId;
            return (
              <button
                key={m.id}
                onClick={() => changeMonth(m.id)}
                className={`p-2 rounded-xl text-[11px] font-extrabold flex flex-col items-center justify-center text-center transition border ${
                  isSelected
                    ? 'bg-rose-500 text-white border-rose-300 shadow-lg scale-105 ring-2 ring-rose-400/50'
                    : 'bg-white/5 hover:bg-white/15 text-slate-300 border-white/10'
                }`}
              >
                <span className="font-mono text-[9px] text-slate-400">#{m.id}</span>
                <span className="truncate w-full">{m.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters Toolbar Bar */}
      <div className="glass-panel p-4 sm:p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-heading">Filtros & Búsqueda Avanzada</h3>
              <p className="text-xs text-slate-400">Encontrados: {filteredCostumes.length} trajes de catálogo</p>
            </div>
          </div>

          {/* Mode Selector (Todos, Solo Alquiler, Solo Venta) */}
          <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-white/10 text-xs font-semibold">
            <button
              onClick={() => setModeFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition ${
                modeFilter === 'all' ? 'bg-rose-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Todos los Trajes
            </button>
            <button
              onClick={() => setModeFilter('rental')}
              className={`px-3 py-1.5 rounded-lg transition ${
                modeFilter === 'rental' ? 'bg-rose-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Alquiler
            </button>
            <button
              onClick={() => setModeFilter('purchase')}
              className={`px-3 py-1.5 rounded-lg transition ${
                modeFilter === 'purchase' ? 'bg-rose-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Venta Directa
            </button>
          </div>

          {/* Reset Filters */}
          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs font-medium border border-white/10 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Limpiar Filtros
          </button>
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-bold text-slate-400 mr-1 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5 text-rose-400" /> Categorías:
          </span>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
                selectedCategory === cat
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 ring-1 ring-rose-500/30'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Secondary Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          
          {/* Size Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Talla disponible:</label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full bg-slate-900 text-xs text-white p-2 rounded-xl border border-white/15 focus:outline-none focus:border-rose-500"
            >
              <option value="Todas">Todas las tallas</option>
              {SIZES.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Theme Month Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Colección del Mes:</label>
            <select
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className="w-full bg-slate-900 text-xs text-white p-2 rounded-xl border border-white/15 focus:outline-none focus:border-rose-500"
            >
              <option value="all">Todas las colecciones (12 Meses)</option>
              {SEASONS.map(m => (
                <option key={m.id} value={m.id}>
                  #{m.id} - {m.name} ({m.badge})
                </option>
              ))}
            </select>
          </div>

          {/* Price Slider */}
          <div>
            <div className="flex justify-between items-center text-[11px] font-semibold text-slate-400 mb-1">
              <span>Alquiler Máx:</span>
              <span className="text-rose-400 font-bold">{maxRentalPrice}€ /día</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              step="2"
              value={maxRentalPrice}
              onChange={(e) => setMaxRentalPrice(parseInt(e.target.value, 10))}
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Ordenar por:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-slate-900 text-xs text-white p-2 rounded-xl border border-white/15 focus:outline-none focus:border-rose-500"
            >
              <option value="popular">Más Populares</option>
              <option value="price-low">Precio Alquiler: Menor a Mayor</option>
              <option value="price-high">Precio Alquiler: Mayor a Menor</option>
              <option value="rating">Mejor Valoración ★</option>
            </select>
          </div>

        </div>

      </div>

      {/* Costume Catalog Grid */}
      {filteredCostumes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCostumes.map(costume => (
            <CostumeCard
              key={costume.id}
              costume={costume}
              onOpenModal={onOpenProductModal}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-4 border border-white/10 max-w-md mx-auto my-12">
          <div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">No se encontraron disfraces</h3>
          <p className="text-xs text-slate-400">
            Intenta cambiar los términos de búsqueda o ajustar el rango de precios y filtros.
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition shadow-lg"
          >
            Restablecer todos los filtros
          </button>
        </div>
      )}

    </section>
  );
}
