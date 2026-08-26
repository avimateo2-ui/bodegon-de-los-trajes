import React, { useState } from 'react';
import { 
  X, 
  Star, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  ShoppingBag, 
  Plus, 
  Package, 
  Info,
  Clock,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductModal({ costume, onClose }) {
  const { addToCart } = useCart();
  
  if (!costume) return null;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(costume.sizes[0] || 'M');
  const [mode, setMode] = useState('rental'); // 'rental' or 'purchase'

  // Rental Dates State (Default to 3 days starting tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultStart = tomorrow.toISOString().split('T')[0];

  const threeDaysLater = new Date(tomorrow);
  threeDaysLater.setDate(threeDaysLater.getDate() + 3);
  const defaultEnd = threeDaysLater.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(defaultStart);
  const [endDate, setEndDate] = useState(defaultEnd);

  // Selected Accessories State
  const [selectedAccessories, setSelectedAccessories] = useState([]);

  // Calculate rental duration in days
  const calculateDays = () => {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const days = calculateDays();
  const rentalTotal = costume.rentalPrice * days;
  const accessoriesTotal = selectedAccessories.reduce((sum, a) => sum + a.price, 0);
  const subtotalCost = mode === 'rental' ? (rentalTotal + accessoriesTotal) : (costume.purchasePrice + accessoriesTotal);
  const deposit = mode === 'rental' ? 50 : 0;

  const toggleAccessory = (acc) => {
    setSelectedAccessories(prev => {
      const exists = prev.some(a => a.name === acc.name);
      if (exists) return prev.filter(a => a.name !== acc.name);
      return [...prev, acc];
    });
  };

  const handleAddToCart = () => {
    addToCart({
      costume,
      mode,
      size: selectedSize,
      startDate: mode === 'rental' ? startDate : null,
      endDate: mode === 'rental' ? endDate : null,
      days: mode === 'rental' ? days : 1,
      selectedAccessories
    });
    onClose();
  };

  const galleryImages = costume.gallery && costume.gallery.length > 0 
    ? costume.gallery 
    : [costume.image];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in">
      <div className="relative w-full max-w-4xl glass-panel rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-slate-900 text-white my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 text-slate-300 hover:text-white hover:bg-rose-500 transition flex items-center justify-center border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Image Gallery */}
          <div className="p-6 bg-slate-950 flex flex-col justify-between space-y-4">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-slate-950 flex items-center justify-center p-2">
              <img
                src={galleryImages[selectedImageIndex]}
                alt={costume.title}
                className="max-w-full max-h-full object-contain brightness-110 contrast-105 saturate-110"
              />
              <div className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow">
                {costume.category}
              </div>
            </div>

            {/* Thumbnail Carousel */}
            {galleryImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition ${
                      selectedImageIndex === idx ? 'border-rose-500 scale-105' : 'border-white/10 opacity-70'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Garantía de Limpieza e Higienización</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Cada traje es desinfectado con tratamiento de ozono y planchado a vapor pre-entrega.
              </p>
            </div>
          </div>

          {/* Right Column: Specifications & Rental Calculator */}
          <div className="p-6 space-y-5 overflow-y-auto max-h-[85vh]">
            
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(costume.rating) ? 'fill-amber-400' : 'text-slate-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-300">{costume.rating}</span>
                <span className="text-xs text-slate-500">({costume.reviewsCount} opiniones)</span>
              </div>

              <h2 className="text-2xl font-black text-white font-heading">{costume.title}</h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">{costume.description}</p>
            </div>

            {/* Mode Switcher: Alquilar vs Comprar */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-xl border border-white/10">
              <button
                onClick={() => setMode('rental')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  mode === 'rental'
                    ? 'bg-rose-500 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Calendar className="w-4 h-4" />
                Alquilar ({costume.rentalPrice}€/día)
              </button>

              <button
                onClick={() => setMode('purchase')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  mode === 'purchase'
                    ? 'bg-rose-500 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                Comprar ({costume.purchasePrice}€)
              </button>
            </div>

            {/* Size Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">Seleccionar Talla:</label>
              <div className="flex flex-wrap gap-2">
                {costume.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
                      selectedSize === size
                        ? 'bg-white text-slate-950 border-white shadow-md'
                        : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Rental Duration Calculator (If Rental Mode Selected) */}
            {mode === 'rental' && (
              <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-rose-300">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> Fechas del Alquiler
                  </span>
                  <span>{days} día(s) seleccionados</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Fecha Recogida:</label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-slate-900 border border-white/15 rounded-lg p-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Fecha Devolución:</label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full bg-slate-900 border border-white/15 rounded-lg p-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 flex items-center justify-between border-t border-rose-500/20 pt-2">
                  <span>Fianza Reembolsable:</span>
                  <span className="text-amber-400 font-bold">+50.00€ (se devuelve al entregar)</span>
                </div>
              </div>
            )}

            {/* Inclusions Checklist */}
            <div>
              <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1">
                <Package className="w-4 h-4 text-rose-400" /> El disfraz incluye:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {costume.inclusions.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-slate-300 bg-white/5 p-2 rounded-lg border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Matching Accessories Add-ons */}
            {costume.accessories && costume.accessories.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-amber-400" /> Accesorios recomendados:
                </h4>
                <div className="space-y-1.5">
                  {costume.accessories.map((acc, idx) => {
                    const isChecked = selectedAccessories.some(a => a.name === acc.name);
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleAccessory(acc)}
                        className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer border transition ${
                          isChecked
                            ? 'bg-amber-500/20 border-amber-500/40 text-white'
                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            className="accent-amber-500 rounded"
                          />
                          <span>{acc.name}</span>
                        </div>
                        <span className="font-bold text-amber-400">+{acc.price}€</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Action Bar & Subtotal */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Total Estimado:</span>
                  <span className="text-2xl font-black text-rose-400">{subtotalCost.toFixed(2)}€</span>
                  {mode === 'rental' && (
                    <span className="text-[10px] text-slate-400 block">+50€ fianza reembolsable</span>
                  )}
                </div>

                <button
                  onClick={handleAddToCart}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-extrabold text-sm shadow-xl shadow-rose-500/25 flex items-center gap-2 border border-rose-400/30 transition transform hover:scale-105"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {mode === 'rental' ? 'Reservar Alquiler' : 'Comprar Ahora'}
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
