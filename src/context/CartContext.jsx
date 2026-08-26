import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('bodegon_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState(() => {
    const saved = localStorage.getItem('bodegon_promo');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('bodegon_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (appliedPromo) {
      localStorage.setItem('bodegon_promo', JSON.stringify(appliedPromo));
    } else {
      localStorage.removeItem('bodegon_promo');
    }
  }, [appliedPromo]);

  const addToCart = (itemData) => {
    const cartItemId = `${itemData.costume.id}-${itemData.mode}-${itemData.size}-${itemData.startDate || 'buy'}`;
    
    setCartItems(prev => {
      const existing = prev.find(i => i.cartItemId === cartItemId);
      if (existing) {
        return prev.map(i => i.cartItemId === cartItemId ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...itemData, cartItemId, quantity: 1 }];
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId) => {
    setCartItems(prev => prev.filter(i => i.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems(prev => prev.map(i => i.cartItemId === cartItemId ? { ...i, quantity: newQty } : i));
  };

  const applyPromoCode = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'BODEGON15' || cleanCode === 'CARNAVAL15' || cleanCode === 'TEMPORADA15') {
      const promo = { code: cleanCode, discountPercent: 15 };
      setAppliedPromo(promo);
      return { success: true, message: '¡Código de 15% de descuento aplicado!' };
    }
    if (cleanCode === 'FIESTA20') {
      const promo = { code: cleanCode, discountPercent: 20 };
      setAppliedPromo(promo);
      return { success: true, message: '¡Descuento VIP del 20% aplicado!' };
    }
    return { success: false, message: 'Código no válido o expirado.' };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedPromo(null);
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => {
    if (item.mode === 'rental') {
      const rentalCostPerUnit = item.costume.rentalPrice * (item.days || 1);
      const accCost = (item.selectedAccessories || []).reduce((sum, a) => sum + a.price, 0);
      return acc + (rentalCostPerUnit + accCost) * item.quantity;
    } else {
      const buyCostPerUnit = item.costume.purchasePrice;
      const accCost = (item.selectedAccessories || []).reduce((sum, a) => sum + a.price, 0);
      return acc + (buyCostPerUnit + accCost) * item.quantity;
    }
  }, 0);

  const totalDeposit = cartItems.reduce((acc, item) => {
    if (item.mode === 'rental') {
      return acc + (50 * item.quantity); // standard refundable deposit 50€ per rental
    }
    return acc;
  }, 0);

  const discountAmount = appliedPromo ? (subtotal * appliedPromo.discountPercent) / 100 : 0;
  const finalTotal = subtotal - discountAmount + totalDeposit;
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      isCartOpen,
      setIsCartOpen,
      isCheckoutOpen,
      setIsCheckoutOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      applyPromoCode,
      removePromoCode,
      appliedPromo,
      clearCart,
      subtotal,
      totalDeposit,
      discountAmount,
      finalTotal,
      totalItemCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
