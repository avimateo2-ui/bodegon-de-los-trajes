export const INITIAL_COSTUMES = [
  {
    id: "costume-101",
    title: "Conjunto Corsaria Real del Caribe",
    category: "Piratas & Marinos",
    rentalPrice: 38,
    purchasePrice: 145,
    sizes: ["S", "M", "L"],
    stock: 5,
    rating: 4.9,
    reviewsCount: 28,
    featuredMonth: 8, // Agosto / Pirate theme
    isPopular: true,
    isNew: false,
    typeAvailability: "both", // "rental", "purchase", "both"
    image: "/hero_bodegon.jpg",
    gallery: [
      "/hero_bodegon.jpg",
      "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Traje completo de pirata corsaria de gala con corpiño encorsetado rojo y negro, camisa blanca con encaje, falda con vuelo y tricorne pirata a juego. Ideal para obras, fiestas de la armada y carnavales.",
    inclusions: ["Camisa campesina de encaje blanco", "Corpiño encorsetado bordado", "Falta de capas con encaje", "Sombrero Tricorne Pirata", "Cinturón de cuero sintético"],
    accessories: [
      { name: "Sable Pirata Forjado", price: 12 },
      { name: "Peluca Rizada Negra", price: 15 },
      { name: "Catalejo Bronce Retro", price: 10 }
    ]
  },
  {
    id: "costume-102",
    title: "Caballera Guerrera Medieval con Escudo",
    category: "Medieval & Vikingos",
    rentalPrice: 42,
    purchasePrice: 165,
    sizes: ["S", "M", "L", "XL"],
    stock: 4,
    rating: 5.0,
    reviewsCount: 34,
    featuredMonth: 3, // Marzo / Medieval
    isPopular: true,
    isNew: true,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Túnica medieval con blasón de león rampante, toca de encaje, manguitos plateados simulando malla y escudo réplica leonado. Elegancia y fortaleza histórica para ferias medievales.",
    inclusions: ["Túnica negra con emblema bordado león", "Vestido interior rojo encendido", "Cofia de encaje tradicional", "Manguitos malla simulada", "Réplica Escudo Leonesa"],
    accessories: [
      { name: "Espada de Acero de Utilería", price: 18 },
      { name: "Capa de Terciopelo Negro", price: 14 }
    ]
  },
  {
    id: "costume-103",
    title: "Capitán Bucanero del Mar Caribe",
    category: "Piratas & Marinos",
    rentalPrice: 40,
    purchasePrice: 150,
    sizes: ["M", "L", "XL", "XXL"],
    stock: 6,
    rating: 4.8,
    reviewsCount: 19,
    featuredMonth: 8,
    isPopular: false,
    isNew: false,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Chaleco de cuero marrón con broches de latón, camisa holgada de algodón, rastas pirata ajustables y pañuelo. Inspirado en los grandes capitanes corsarios.",
    inclusions: ["Camisa de algodón con chorrera", "Chaleco pirata corte histórico", "Pantalón de época ajustado", "Pañuelo y paño de cabeza", "Cinturón cruzado porta-espadas"],
    accessories: [
      { name: "Trabuco Pirata Réplica", price: 15 },
      { name: "Parche para Ojo con Bordado Gold", price: 6 }
    ]
  },
  {
    id: "costume-104",
    title: "Traje de Catrina Real Espectacular",
    category: "Terror & Halloween",
    rentalPrice: 48,
    purchasePrice: 189,
    sizes: ["XS", "S", "M", "L"],
    stock: 3,
    rating: 4.9,
    reviewsCount: 42,
    featuredMonth: 11, // Noviembre / Día de los muertos
    isPopular: true,
    isNew: true,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Espectacular vestido negro de encaje con estampados florales, velo con corona de flores de cempasúchil rojas y amarillas y velo transparente. Pieza icónica para el Día de los Muertos.",
    inclusions: ["Vestido de gala estilo sirena con encaje", "Velo largo de tul", "Diadema con flores de Cempasúchil grandes", "Maquillaje profesional kit de calavera"],
    accessories: [
      { name: "Sombrero de Catrina de Ala Ancha", price: 20 },
      { name: "Abanico de Encaje Negro", price: 10 }
    ]
  },
  {
    id: "costume-105",
    title: "Vampiro Victoriano Señor de la Sombra",
    category: "Terror & Halloween",
    rentalPrice: 45,
    purchasePrice: 175,
    sizes: ["M", "L", "XL"],
    stock: 5,
    rating: 4.7,
    reviewsCount: 31,
    featuredMonth: 10, // Octubre
    isPopular: true,
    isNew: false,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1508361001413-7a9dca21d0b6?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1508361001413-7a9dca21d0b6?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Capa de terciopelo bordado con forro rojo satén, chaleco brocado aristocrático, corbatín victoriano y medallón gótico con piedra rubí sintética.",
    inclusions: ["Capa larga cuello rígido victoriano", "Chaleco brocado dorado/negro", "Camisa blanca con chorrera de encaje", "Pantalón de vestir gótico", "Medallón Vampírico"],
    accessories: [
      { name: "Bastón con Cabeza de Murciélago", price: 14 },
      { name: "Prótesis Colmillos de Acrílico", price: 8 }
    ]
  },
  {
    id: "costume-106",
    title: "Rey Baltasar / Melchor Real de Época",
    category: "Realeza & Época",
    rentalPrice: 55,
    purchasePrice: 220,
    sizes: ["M", "L", "XL", "XXL"],
    stock: 2,
    rating: 5.0,
    reviewsCount: 15,
    featuredMonth: 1, // Enero
    isPopular: false,
    isNew: true,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Túnica majestuosa de satén borgoña con ribetes dorados, manto de armiño sintético y corona enjoyada con pedrería fina. Perfecto para la Cabalgata de Reyes.",
    inclusions: ["Túnica de satén de seda sintética", "Manto real de armiño", "Corona metálica enjoyada ajustarle", "Cinturón de gala brocado"],
    accessories: [
      { name: "Cofre Dorado de Mirra o Incensario", price: 16 },
      { name: "Cetro Real con Joya", price: 18 }
    ]
  },
  {
    id: "costume-107",
    title: "Traje de Flamenco de Gala Sevilla",
    category: "Folklore & Tradicional",
    rentalPrice: 45,
    purchasePrice: 195,
    sizes: ["XS", "S", "M", "L"],
    stock: 6,
    rating: 4.9,
    reviewsCount: 50,
    featuredMonth: 4, // Abril
    isPopular: true,
    isNew: false,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Traje de canastera con volantes en tonos rojo pasión y lunares blancos, mantoncillo bordado a mano con flecos largos y flor para el cabello.",
    inclusions: ["Vestido flamenco tejido elástico con volantes", "Mantoncillo bordado con flecos de seda", "Peineta tradicional", "Flor roja de tela para el pelo"],
    accessories: [
      { name: "Castañuelas de Madera de Ébano", price: 12 },
      { name: "Zapatos de Flamenca Profesionales", price: 22 }
    ]
  },
  {
    id: "costume-108",
    title: "Vikingo Jarl del Norte",
    category: "Medieval & Vikingos",
    rentalPrice: 44,
    purchasePrice: 170,
    sizes: ["M", "L", "XL", "XXL"],
    stock: 5,
    rating: 4.8,
    reviewsCount: 23,
    featuredMonth: 3,
    isPopular: false,
    isNew: false,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Túnica de lana nórdica con adornos de piel sintética de lobo, cinturón ancho de cuero con hebilla escandinava y brazaletes de cuero grabados con runas.",
    inclusions: ["Túnica corte vikingo", "Capa con cuello de piel sintética", "Cinturón de cuero ancho", "Brazales rúnicos de piel"],
    accessories: [
      { name: "Hacha de Batalla Vikinga Utilería", price: 16 },
      { name: "Cuerno de Bebida con Soporte", price: 14 }
    ]
  },
  {
    id: "costume-109",
    title: "Traje Arlequín del Carnaval Veneciano",
    category: "Mascarada & Galas",
    rentalPrice: 39,
    purchasePrice: 140,
    sizes: ["S", "M", "L"],
    stock: 4,
    rating: 4.6,
    reviewsCount: 18,
    featuredMonth: 2, // Febrero
    isPopular: false,
    isNew: true,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Mono en rombos dorados, morados y negros con gorguera de cuello encaje blanco y sombrero de cascabeles. Elegancia atemporal de la Commedia dell'Arte.",
    inclusions: ["Chaqueta y pantalón rombos venecianos", "Cuello gorguera plisado", "Sombrero arlequín con cascabeles reales", "Máscara antifaz dorado"],
    accessories: [
      { name: "Máscara Veneciana de Palo", price: 15 }
    ]
  },
  {
    id: "costume-110",
    title: "Guerrera Ciberpunk & Cosplay Sci-Fi",
    category: "Cosplay & Anime",
    rentalPrice: 49,
    purchasePrice: 199,
    sizes: ["XS", "S", "M", "L"],
    stock: 3,
    rating: 4.9,
    reviewsCount: 37,
    featuredMonth: 7, // Julio
    isPopular: true,
    isNew: true,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Traje futurista de neopreno con apliques brillantes de luz LED programables, arnés táctico y visera holográfica. Diseñado para convenciones de cómics.",
    inclusions: ["Mono táctico ajustado con paneles ciber", "Arnés con leds integrados y batería", "Visera transparente HUD", "Guantes tácticos sin dedos"],
    accessories: [
      { name: "Kukri Neón Luz Láser", price: 25 },
      { name: "Peluca Cuerdas Neón Rosa/Azul", price: 18 }
    ]
  },
  {
    id: "costume-111",
    title: "Papa Noel / Elfo de la Navidad Mágica",
    category: "Navidad & Festivos",
    rentalPrice: 35,
    purchasePrice: 125,
    sizes: ["S", "M", "L", "XL", "Infantil"],
    stock: 8,
    rating: 4.9,
    reviewsCount: 45,
    featuredMonth: 12, // Diciembre
    isPopular: true,
    isNew: false,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Traje de lujo de Papá Noel en felpa suave carmesí con bordes de borreguillo blanco denso, cinturón de cuero negro con hebilla dorada y cubrebotas.",
    inclusions: ["Chaqueta de felpa roja con felpa blanca", "Pantalón cómodo ajustables", "Gorro navideño con borla", "Cinturón ancho metálico", "Barba y peluca rizada blanca"],
    accessories: [
      { name: "Saco Gigante de Regalos de Arpillera", price: 10 },
      { name: "Campana Dorada de Mano", price: 8 }
    ]
  },
  {
    id: "costume-112",
    title: "Princesa del Bosque de Encanto (Infantil / Adulto)",
    category: "Fantasía",
    rentalPrice: 32,
    purchasePrice: 115,
    sizes: ["Infantil", "XS", "S", "M"],
    stock: 6,
    rating: 4.8,
    reviewsCount: 22,
    featuredMonth: 6, // Junio
    isPopular: false,
    isNew: false,
    typeAvailability: "both",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Vestido verde bosque y verde menta con mangas de gasa transparente, tiara de hojas con flores silvestres y alas de hada iridiscentes desmontables.",
    inclusions: ["Vestido tutú multicapa de organza", "Alas iridiscentes con tirantes transparentes", "Corona de flores silvestres", "Varita mágica con estrella"],
    accessories: [
      { name: "Zapatos de Purpurina Dorada", price: 14 }
    ]
  }
];
