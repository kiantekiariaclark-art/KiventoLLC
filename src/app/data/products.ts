export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Fender Stratocaster",
    category: "Guitars",
    price: 1299,
    description: "The iconic electric guitar used by legends. Smooth playability and classic tone.",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&q=80",
    featured: true,
  },
  {
    id: 2,
    name: "Gibson Les Paul",
    category: "Guitars",
    price: 2499,
    description: "Rich, warm tones with sustain that never quits. A rock and roll staple.",
    image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=600&q=80",
    featured: true,
  },
  {
    id: 3,
    name: "Yamaha P-125 Digital Piano",
    category: "Keyboards",
    price: 699,
    description: "Authentic piano feel with 88 weighted keys and stunning sound quality.",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&q=80",
    featured: true,
  },
  {
    id: 4,
    name: "Roland TD-17KVX Drum Kit",
    category: "Drums",
    price: 1799,
    description: "Professional electronic drum kit with mesh heads and advanced sound module.",
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=600&q=80",
    featured: true,
  },
  {
    id: 5,
    name: "Martin D-28 Acoustic",
    category: "Guitars",
    price: 3199,
    description: "The gold standard in acoustic guitars. Legendary projection and clarity.",
    image: "https://images.unsplash.com/photo-1550291652-6ea9114a47b1?w=600&q=80",
    featured: false,
  },
  {
    id: 6,
    name: "Nord Stage 3",
    category: "Keyboards",
    price: 3999,
    description: "World-class stage keyboard with organ, piano, and synth sections.",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=80",
    featured: false,
  },
  {
    id: 7,
    name: "Pearl Export Drum Set",
    category: "Drums",
    price: 899,
    description: "Professional-grade acoustic drum set perfect for gigging and recording.",
    image: "https://images.unsplash.com/photo-1524230616393-d4b8d4c5f7a1?w=600&q=80",
    featured: false,
  },
  {
    id: 8,
    name: "Shure SM58 Microphone",
    category: "Accessories",
    price: 99,
    description: "The world's most popular vocal microphone. Built to last a lifetime.",
    image: "https://images.unsplash.com/photo-1453738773917-9c3eff1db985?w=600&q=80",
    featured: false,
  },
  {
    id: 9,
    name: "Fender Jazz Bass",
    category: "Bass",
    price: 1099,
    description: "Versatile bass with a slim neck and punchy, defined tone.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    featured: false,
  },
  {
    id: 10,
    name: "Moog Subsequent 37",
    category: "Synthesizers",
    price: 1799,
    description: "Legendary analog synthesizer with raw, powerful sound.",
    image: "https://images.unsplash.com/photo-1607434472257-d9f8e57a643d?w=600&q=80",
    featured: false,
  },
  {
    id: 11,
    name: "Yamaha Alto Saxophone",
    category: "Wind",
    price: 2299,
    description: "Professional alto sax with brilliant tone and exceptional intonation.",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80",
    featured: false,
  },
  {
    id: 12,
    name: "Boss GT-1000 Effects Pedal",
    category: "Accessories",
    price: 549,
    description: "Pro-level guitar effects processor with hundreds of premium sounds.",
    image: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=600&q=80",
    featured: false,
  },
];

export const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];
