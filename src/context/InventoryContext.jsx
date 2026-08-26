import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_COSTUMES } from '../data/costumes';

const InventoryContext = createContext();

const INITIAL_BOOKINGS = [
  {
    id: "B-2026-001",
    costumeId: "costume-101",
    costumeTitle: "Conjunto Corsaria Real del Caribe",
    customerName: "Elena Gómez",
    customerPhone: "+34 612 345 678",
    customerEmail: "elena.gomez@email.com",
    startDate: "2026-08-28",
    endDate: "2026-08-31",
    totalPrice: 114, // 3 days x 38
    deposit: 50,
    status: "Activo", // "Reservado", "Activo", "Devuelto", "Vencido"
    createdDate: "2026-08-25"
  },
  {
    id: "B-2026-002",
    costumeId: "costume-102",
    costumeTitle: "Caballera Guerrera Medieval con Escudo",
    customerName: "Carlos Mendoza",
    customerPhone: "+34 689 112 233",
    customerEmail: "carlos.m@email.com",
    startDate: "2026-09-02",
    endDate: "2026-09-05",
    totalPrice: 126,
    deposit: 50,
    status: "Reservado",
    createdDate: "2026-08-26"
  },
  {
    id: "B-2026-003",
    costumeId: "costume-104",
    costumeTitle: "Traje de Catrina Real Espectacular",
    customerName: "Sofia Ramirez",
    customerPhone: "+34 644 998 877",
    customerEmail: "sofia.ramirez@email.com",
    startDate: "2026-08-15",
    endDate: "2026-08-18",
    totalPrice: 144,
    deposit: 60,
    status: "Devuelto",
    createdDate: "2026-08-10"
  }
];

const INITIAL_IMAGE_LIBRARY = [
  { id: "img-1", title: "Corsarias & Bucaneros del Caribe (Oficial)", url: "/hero_bodegon.jpg", tags: ["Piratas", "Oficial", "Portada"] },
  { id: "img-2", title: "Caballero Guerrero Medieval", url: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop", tags: ["Medieval", "Armadura"] },
  { id: "img-3", title: "Arlequín Carnaval Veneciano", url: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800&auto=format&fit=crop", tags: ["Carnaval", "Venecia"] },
  { id: "img-4", title: "Flamenca de Gala Sevilla", url: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop", tags: ["Flamenco", "Tradicional"] },
  { id: "img-5", title: "Vampiro Victoriano Gótico", url: "https://images.unsplash.com/photo-1508361001413-7a9dca21d0b6?q=80&w=800&auto=format&fit=crop", tags: ["Halloween", "Vampiro"] },
  { id: "img-6", title: "Realeza / Gala de Invierno", url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop", tags: ["Realeza", "Gala"] },
  { id: "img-7", title: "Ciberpunk Sci-Fi Neo", url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop", tags: ["Cosplay", "Futurista"] },
  { id: "img-8", title: "Catrina Día de Muertos", url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop", tags: ["Día de Muertos", "Flores"] }
];

export function InventoryProvider({ children }) {
  const [costumes, setCostumes] = useState(() => {
    const saved = localStorage.getItem('bodegon_costumes');
    return saved ? JSON.parse(saved) : INITIAL_COSTUMES;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bodegon_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [imageLibrary, setImageLibrary] = useState(() => {
    const saved = localStorage.getItem('bodegon_images');
    return saved ? JSON.parse(saved) : INITIAL_IMAGE_LIBRARY;
  });

  useEffect(() => {
    localStorage.setItem('bodegon_costumes', JSON.stringify(costumes));
  }, [costumes]);

  useEffect(() => {
    localStorage.setItem('bodegon_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('bodegon_images', JSON.stringify(imageLibrary));
  }, [imageLibrary]);

  const addCostume = (newCostumeData) => {
    const costume = {
      ...newCostumeData,
      id: `costume-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 1,
      stock: parseInt(newCostumeData.stock || 1, 10),
      rentalPrice: parseFloat(newCostumeData.rentalPrice || 0),
      purchasePrice: parseFloat(newCostumeData.purchasePrice || 0),
      gallery: newCostumeData.image ? [newCostumeData.image] : [],
      inclusions: typeof newCostumeData.inclusions === 'string' 
        ? newCostumeData.inclusions.split(',').map(s => s.trim()).filter(Boolean)
        : (newCostumeData.inclusions || []),
      accessories: newCostumeData.accessories || []
    };
    setCostumes(prev => [costume, ...prev]);
    return costume;
  };

  const updateCostume = (id, updatedData) => {
    setCostumes(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          ...updatedData,
          inclusions: typeof updatedData.inclusions === 'string'
            ? updatedData.inclusions.split(',').map(s => s.trim()).filter(Boolean)
            : (updatedData.inclusions || c.inclusions)
        };
      }
      return c;
    }));
  };

  const deleteCostume = (id) => {
    setCostumes(prev => prev.filter(c => c.id !== id));
  };

  const uploadImageToLibrary = (title, url, tags = []) => {
    const newImage = {
      id: `img-${Date.now()}`,
      title,
      url,
      tags
    };
    setImageLibrary(prev => [newImage, ...prev]);
    return newImage;
  };

  const deleteImageFromLibrary = (imageId) => {
    setImageLibrary(prev => prev.filter(img => img.id !== imageId));
  };

  const addBooking = (bookingData) => {
    const newBooking = {
      ...bookingData,
      id: `B-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      createdDate: new Date().toISOString().split('T')[0],
      status: "Reservado"
    };
    setBookings(prev => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
  };

  const resetToDefaults = () => {
    setCostumes(INITIAL_COSTUMES);
    setBookings(INITIAL_BOOKINGS);
    setImageLibrary(INITIAL_IMAGE_LIBRARY);
    localStorage.removeItem('bodegon_costumes');
    localStorage.removeItem('bodegon_bookings');
    localStorage.removeItem('bodegon_images');
  };

  return (
    <InventoryContext.Provider value={{
      costumes,
      bookings,
      imageLibrary,
      addCostume,
      updateCostume,
      deleteCostume,
      uploadImageToLibrary,
      deleteImageFromLibrary,
      addBooking,
      updateBookingStatus,
      resetToDefaults
    }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}
