import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  Sparkles, 
  ShoppingBag, 
  Check, 
  RotateCcw, 
  ShieldCheck, 
  Shirt,
  Crown,
  Wand2,
  Scissors
} from 'lucide-react';
import { useCart } from '../context/CartContext';

const HEADWEARS = [
  { id: "head-1", name: "Sombrero Tricorne Pirata Dorado", price: 8, image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=400&auto=format&fit=crop" },
  { id: "head-2", name: "Corona Real de Pedrería", price: 12, image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=400&auto=format&fit=crop" },
  { id: "head-3", name: "Diadema Cempasúchil Catrina", price: 10, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=400&auto=format&fit=crop" },
  { id: "head-4", name: "Sombrero Arlequín Cascabeles", price: 7, image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=400&auto=format&fit=crop" }
];

const TOPS = [
  { id: "top-1", name: "Corpiño Encorsetado Pirata", price: 18, image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=400&auto=format&fit=crop" },
  { id: "top-2", name: "Túnica Medieval Blasón León", price: 20, image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=400&auto=format&fit=crop" },
  { id: "top-3", name: "Chaleco Bucanero Brocado", price: 16, image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400&auto=format&fit=crop" },
  { id: "top-4", name: "Chaqueta Flamenca Ajustada", price: 19, image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=400&auto=format&fit=crop" }
];

const BOTTOMS = [
  { id: "bot-1", name: "Falda Pirata de Capas & Encaje", price: 14 },
  { id: "bot-2", name: "Vestido Flamenco de Volantes", price: 18 },
  { id: "bot-3", name: "Pantalón de Cuero Vikingo", price: 12 },
  { id: "bot-4", name: "Pantalón Rombos Veneciano", price: 11 }
];

const PROPS = [
  { id: "prop-1", name: "Sable Pirata de Utilería", price: 12 },
  { id: "prop-2", name: "Réplica Escudo León", price: 15 },
  { id: "prop-3", name: "Castañuelas de Ébano", price: 10 },
  { id: "prop-4", name: "Kukri Neón Ciberpunk", price: 16 }
];

export default function OutfitBuilder() {
  const { addToCart } = useCart();

  const [selectedHeadwear, setSelectedHeadwear] = useState(HEADWEARS[0]);
  const [selectedTop, setSelectedTop] = useState(TOPS[0]);
  const [selectedBottom, setSelectedBottom] = useState(BOTTOMS[0]);
  const [selectedProp, setSelectedProp] = useState(PROPS[0]);
  const [size, setSize] = useState('M');

  const customRentalTotal = selectedHeadwear.price + selectedTop.price + selectedBottom.price + selectedProp.price;
  const customPurchaseTotal = customRentalTotal * 3.5;

  const handleAddCustomOutfitToCart = () => {
    const customCostumeObj = {
      id: `custom-outfit-${Date.now()}`,
      title: `Atavío Personalizado: ${selectedTop.name} & ${selectedHeadwear.name}`,
      category: "Personalizado",
      rentalPrice: customRentalTotal,
      purchasePrice: customPurchaseTotal,
      sizes: [size],
      stock: 10,
      image: selectedTop.image,
      inclusions: [selectedHeadwear.name, selectedTop.name, selectedBottom.name, selectedProp.name],
      description: `Conjunto personalizado compuesto por ${selectedHeadwear.name}, ${selectedTop.name}, ${selectedBottom.name} y accesorio ${selectedProp.name}.`
    };

    addToCart({
      costume: customCostumeObj,
      mode: 'rental',
      size,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      days: 3,
      selectedAccessories: []
    });
  };

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 relative overflow-hidden bg-gradient-to-r from-purple-950/60 via-slate-900 to-slate-950">
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin-slow" />
            Taller Virtual de Atavíos
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white font-heading">
            Probador & Creador de Trajes Personalizados
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Mezcla tocados, corpiños, faldas, armaduras y accesorios para crear tu disfraz único a medida.
          </p>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Component Selectors (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* 1. Headwear Selector */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-400" />
              1. Sombrero / Tocado / Diadema
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {HEADWEARS.map(item => (
                <button
                  key={item.id}
                  onClick={() => setSelectedHeadwear(item)}
                  className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                    selectedHeadwear.id === item.id
                      ? 'bg-purple-600/30 border-purple-400 text-white ring-2 ring-purple-500/40'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                  }`}
                >
                  <span className="text-xs font-bold truncate">{item.name}</span>
                  <span className="text-[11px] font-bold text-amber-400 mt-2">+{item.price}€/día</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Top / Corset Selector */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Shirt className="w-4 h-4 text-rose-400" />
              2. Corpiño / Túnica / Chaqueta Superior
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TOPS.map(item => (
                <button
                  key={item.id}
                  onClick={() => setSelectedTop(item)}
                  className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                    selectedTop.id === item.id
                      ? 'bg-rose-600/30 border-rose-400 text-white ring-2 ring-rose-500/40'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                  }`}
                >
                  <span className="text-xs font-bold truncate">{item.name}</span>
                  <span className="text-[11px] font-bold text-rose-400 mt-2">+{item.price}€/día</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Bottom Selector */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Scissors className="w-4 h-4 text-emerald-400" />
              3. Falda / Pantalón / Capas Inferiores
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {BOTTOMS.map(item => (
                <button
                  key={item.id}
                  onClick={() => setSelectedBottom(item)}
                  className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                    selectedBottom.id === item.id
                      ? 'bg-emerald-600/30 border-emerald-400 text-white ring-2 ring-emerald-500/40'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                  }`}
                >
                  <span className="text-xs font-bold truncate">{item.name}</span>
                  <span className="text-[11px] font-bold text-emerald-400 mt-2">+{item.price}€/día</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Prop / Accessory Selector */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-cyan-400" />
              4. Arma de Utilería / Accesorio de Mano
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PROPS.map(item => (
                <button
                  key={item.id}
                  onClick={() => setSelectedProp(item)}
                  className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                    selectedProp.id === item.id
                      ? 'bg-cyan-600/30 border-cyan-400 text-white ring-2 ring-cyan-500/40'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                  }`}
                >
                  <span className="text-xs font-bold truncate">{item.name}</span>
                  <span className="text-[11px] font-bold text-cyan-400 mt-2">+{item.price}€/día</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right: Live Outfit Preview Card (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-white/15 space-y-6 sticky top-24 shadow-2xl bg-slate-950">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
                Vista Previa del Atavío
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Personalizado
              </span>
            </div>

            {/* Visual Portrait */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 shadow-xl bg-slate-900">
              <img
                src={selectedTop.image}
                alt="Personalized Outfit Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              
              <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/10 space-y-1">
                <p className="text-xs font-bold text-white truncate">{selectedTop.name}</p>
                <p className="text-[10px] text-slate-400 truncate">+ {selectedHeadwear.name}</p>
              </div>
            </div>

            {/* Combination Summary Checklist */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span>Cabeza:</span>
                <span className="font-semibold text-amber-400">{selectedHeadwear.name}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Torso:</span>
                <span className="font-semibold text-rose-400">{selectedTop.name}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Inferior:</span>
                <span className="font-semibold text-emerald-400">{selectedBottom.name}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Utilería:</span>
                <span className="font-semibold text-cyan-400">{selectedProp.name}</span>
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Talla elegida:</label>
              <div className="flex gap-2">
                {["S", "M", "L", "XL"].map(s => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`flex-1 py-1 rounded text-xs font-bold border transition ${
                      size === s ? 'bg-purple-500 text-white border-purple-400' : 'bg-white/5 text-slate-400 border-white/10'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Total Price & Add to Cart Action */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-400">Precio Alquiler/día:</span>
                <span className="text-2xl font-black text-rose-400">{customRentalTotal.toFixed(2)}€</span>
              </div>

              <button
                onClick={handleAddCustomOutfitToCart}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-rose-500 to-amber-500 hover:from-purple-700 hover:to-amber-600 text-white font-extrabold text-xs shadow-xl flex items-center justify-center gap-2 border border-white/20 transition transform hover:scale-[1.02]"
              >
                <ShoppingBag className="w-4 h-4" />
                Reservar Atavío Creado (Alquiler)
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
