import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Calendar, 
  ShieldCheck, 
  Tag, 
  Check, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    removeFromCart,
    updateQuantity,
    applyPromoCode,
    removePromoCode,
    appliedPromo,
    subtotal,
    totalDeposit,
    discountAmount,
    finalTotal
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md glass-panel bg-slate-900 border-l border-white/15 text-white flex flex-col shadow-2xl">
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-heading">Bolsa de Reserva</h3>
                <p className="text-[11px] text-slate-400">{cartItems.length} artículo(s) seleccionados</p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-rose-500 hover:text-white transition flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length > 0 ? (
              cartItems.map(item => (
                <div 
                  key={item.cartItemId}
                  className="p-3 rounded-2xl bg-white/5 border border-white/10 flex gap-3 relative group"
                >
                  <img 
                    src={item.costume.image} 
                    alt={item.costume.title}
                    className="w-20 h-20 rounded-xl object-cover" 
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-white truncate pr-4">{item.costume.title}</h4>
                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-slate-500 hover:text-rose-400 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-slate-400">
                      <span className="px-1.5 py-0.5 rounded bg-white/10 font-bold text-slate-200">
                        Talla: {item.size}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold uppercase">
                        {item.mode === 'rental' ? `Alquiler ${item.days}d` : 'Venta'}
                      </span>
                    </div>

                    {item.mode === 'rental' && item.startDate && (
                      <p className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-rose-400" />
                        {item.startDate} al {item.endDate}
                      </p>
                    )}

                    {/* Accessories Selected list */}
                    {item.selectedAccessories && item.selectedAccessories.length > 0 && (
                      <p className="text-[10px] text-amber-300 font-medium">
                        + {item.selectedAccessories.map(a => a.name).join(', ')}
                      </p>
                    )}

                    {/* Price & Quantity Adjuster */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-lg border border-white/10">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="w-5 h-5 flex items-center justify-center hover:bg-white/10 rounded"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="w-5 h-5 flex items-center justify-center hover:bg-white/10 rounded"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-extrabold text-rose-400">
                        {((item.mode === 'rental' ? item.costume.rentalPrice * item.days : item.costume.purchasePrice) * item.quantity).toFixed(2)}€
                      </span>
                    </div>

                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 space-y-3">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto text-slate-500">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <p className="text-sm text-slate-300 font-semibold">Tu bolsa de disfraces está vacía</p>
                <p className="text-xs text-slate-500">Explora nuestro catálogo visual o prueba el probador virtual.</p>
              </div>
            )}
          </div>

          {/* Cart Footer & Totals */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-slate-950/80 space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-1">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Código de descuento (Ej: BODEGON15)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 bg-slate-900 border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white uppercase focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition"
                  >
                    Aplicar
                  </button>
                </div>
                {promoFeedback && (
                  <p className={`text-[10px] font-semibold ${promoFeedback.success ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {promoFeedback.message}
                  </p>
                )}
              </form>

              {/* Subtotals breakdown */}
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal prendas:</span>
                  <span className="font-semibold text-white">{subtotal.toFixed(2)}€</span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Descuento ({appliedPromo.code}):</span>
                    <span>-{discountAmount.toFixed(2)}€</span>
                  </div>
                )}

                {totalDeposit > 0 && (
                  <div className="flex justify-between text-amber-400">
                    <span>Fianza Alquiler (Reembolsable):</span>
                    <span>+{totalDeposit.toFixed(2)}€</span>
                  </div>
                )}

                <div className="flex justify-between text-sm font-extrabold text-white border-t border-white/10 pt-2">
                  <span>Total Final:</span>
                  <span className="text-rose-400 text-lg">{finalTotal.toFixed(2)}€</span>
                </div>
              </div>

              {/* Checkout Trigger */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-extrabold shadow-xl flex items-center justify-center gap-2 border border-rose-400/30 transition transform hover:scale-[1.02]"
              >
                <span>Proceder a la Reserva</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
