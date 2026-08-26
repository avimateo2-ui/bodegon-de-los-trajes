import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Calendar, 
  Printer, 
  CreditCard, 
  Store, 
  Truck,
  Sparkles,
  Barcode
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { useInventory } from '../context/InventoryContext';

export default function CheckoutModal() {
  const {
    cartItems,
    isCheckoutOpen,
    setIsCheckoutOpen,
    clearCart,
    subtotal,
    totalDeposit,
    discountAmount,
    finalTotal
  } = useCart();

  const { addBooking } = useInventory();

  const [step, setStep] = useState('form'); // 'form' or 'confirmation'
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('store'); // 'store' or 'delivery'
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'bizum', 'store'
  const [createdOrderRef, setCreatedOrderRef] = useState(null);

  if (!isCheckoutOpen) return null;

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Por favor completa tu nombre y teléfono de contacto.');
      return;
    }

    // Save rental bookings for each rental item in cart
    cartItems.forEach(item => {
      if (item.mode === 'rental') {
        addBooking({
          costumeId: item.costume.id,
          costumeTitle: item.costume.title,
          customerName,
          customerPhone,
          customerEmail,
          startDate: item.startDate || '2026-08-28',
          endDate: item.endDate || '2026-08-31',
          totalPrice: (item.costume.rentalPrice * (item.days || 1)) * item.quantity,
          deposit: 50 * item.quantity
        });
      }
    });

    const orderRef = `RES-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setCreatedOrderRef(orderRef);
    setStep('confirmation');

    // Trigger visual celebration confetti!
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.log('Confetti loaded');
    }
  };

  const handleFinish = () => {
    clearCart();
    setIsCheckoutOpen(false);
    setStep('form');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-slate-900 text-white my-8 p-6 sm:p-8">
        
        {/* Close button */}
        <button
          onClick={() => setIsCheckoutOpen(false)}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-rose-500 transition flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        {step === 'form' ? (
          <div className="space-y-6">
            <div className="border-b border-white/10 pb-4">
              <span className="px-2.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold border border-rose-500/30">
                Paso Final • Confirmación de Reserva
              </span>
              <h2 className="text-2xl font-black text-white font-heading mt-1">
                Datos del Arrendatario & Pago
              </h2>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Nombre Completo:</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: María Fernández"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Teléfono Móvil (WhatsApp):</label>
                  <input
                    type="tel"
                    required
                    placeholder="+34 600 000 000"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Correo Electrónico (para justificante):</label>
                <input
                  type="email"
                  required
                  placeholder="maria@email.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              {/* Delivery Method Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Método de Recogida / Entrega:</label>
                <div className="grid grid-cols-2 gap-3">
                  <div
                    onClick={() => setDeliveryMethod('store')}
                    className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center gap-2 transition ${
                      deliveryMethod === 'store'
                        ? 'bg-rose-500/20 border-rose-500 text-white font-bold'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    <Store className="w-4 h-4 text-rose-400" />
                    <span>Recogida Gratuita en Tienda (Madrid/Sevilla)</span>
                  </div>

                  <div
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center gap-2 transition ${
                      deliveryMethod === 'delivery'
                        ? 'bg-rose-500/20 border-rose-500 text-white font-bold'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    <Truck className="w-4 h-4 text-rose-400" />
                    <span>Envío Exprés a Domicilio (+8.90€)</span>
                  </div>
                </div>
              </div>

              {/* Summary Box */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Total Alquiler & Prendas:</span>
                  <span>{subtotal.toFixed(2)}€</span>
                </div>
                {totalDeposit > 0 && (
                  <div className="flex justify-between text-amber-400">
                    <span>Fianza Reembolsable (se devuelve al entregar):</span>
                    <span>+{totalDeposit.toFixed(2)}€</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-extrabold text-white border-t border-white/10 pt-2">
                  <span>Importe Total:</span>
                  <span className="text-rose-400 text-lg">{finalTotal.toFixed(2)}€</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white text-xs font-black shadow-xl flex items-center justify-center gap-2 transition transform hover:scale-[1.02]"
              >
                <CheckCircle2 className="w-4 h-4" />
                Confirmar Reserva & Generar Contrato
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation & Printable Voucher */
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                ¡RESERVA CONFIRMADA CON ÉXITO!
              </span>
              <h2 className="text-2xl font-black text-white font-heading mt-1">
                Contrato de Alquiler de Indumentaria
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Se ha enviado una copia digital a <span className="text-rose-300 font-bold">{customerEmail}</span>
              </p>
            </div>

            {/* Simulated Receipt Voucher */}
            <div className="p-6 rounded-2xl bg-white text-slate-900 text-left space-y-4 shadow-2xl font-mono relative overflow-hidden border-2 border-dashed border-slate-300">
              <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                <div>
                  <h3 className="font-extrabold text-sm uppercase">Bodegón de los Trajes S.L.</h3>
                  <p className="text-[10px] text-slate-500">Comprobante Oficial de Reserva</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-rose-600">{createdOrderRef}</span>
                  <p className="text-[10px] text-slate-400">{new Date().toLocaleDateString()}</p>
                </div>
              </div>

              <div className="text-xs space-y-1">
                <p><strong>Titular:</strong> {customerName}</p>
                <p><strong>Móvil:</strong> {customerPhone}</p>
                <p><strong>Modalidad:</strong> {deliveryMethod === 'store' ? 'Recogida en tienda' : 'Envío a domicilio'}</p>
              </div>

              {/* Items List */}
              <div className="border-t border-b border-slate-200 py-2 space-y-1 text-xs">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>{item.quantity}x {item.costume.title} ({item.size})</span>
                    <span className="font-bold">
                      {(item.mode === 'rental' ? item.costume.rentalPrice * item.days : item.costume.purchasePrice).toFixed(2)}€
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-baseline font-bold text-sm">
                <span>TOTAL ABONADO:</span>
                <span className="text-rose-600 text-base">{finalTotal.toFixed(2)}€</span>
              </div>

              {/* Barcode Simulation */}
              <div className="pt-2 text-center border-t border-slate-200">
                <div className="h-8 bg-slate-900 w-3/4 mx-auto rounded flex items-center justify-center text-white text-[10px] tracking-widest font-mono">
                  ||||| | |||| ||||| || ||||| ||| ||
                </div>
                <p className="text-[9px] text-slate-400 mt-1">Presente este código QR/Barras al recoger</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-2 border border-white/15"
              >
                <Printer className="w-4 h-4" />
                Imprimir Comprobante
              </button>

              <button
                onClick={handleFinish}
                className="flex-1 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
              >
                Volver a la Tienda
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
