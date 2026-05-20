import { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: "Birthday Bliss Card",
    description: "A colorful and cheerful birthday card featuring hand-drawn balloons, confetti, and a heartfelt message. Perfect for celebrating another year of joy!",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500&h=500&fit=crop",
    category: "Birthday",
    inStock: true,
    rating: 4.8,
    reviewCount: 124
  },
  {
    id: 2,
    name: "Wedding Elegance Card",
    description: "An elegant wedding card with gold foil accents and delicate floral designs. Features a premium matte finish with space for your personal message.",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1533035353720-f1c6a75cd8ab?w=500&h=500&fit=crop",
    category: "Wedding",
    inStock: true,
    rating: 4.9,
    reviewCount: 89
  },
  {
    id: 3,
    name: "Thank You Floral Card",
    description: "Express your gratitude with this beautiful floral thank you card. Watercolor flowers in soft pastels create a warm, sincere message.",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=500&h=500&fit=crop",
    category: "Thank You",
    inStock: true,
    rating: 4.7,
    reviewCount: 203
  },
  {
    id: 4,
    name: "Christmas Joy Card",
    description: "Spread holiday cheer with this festive Christmas card featuring a cozy winter scene with snowflakes and warm holiday wishes.",
    price: 5.49,
    image: "https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=500&h=500&fit=crop",
    category: "Holiday",
    inStock: true,
    rating: 4.6,
    reviewCount: 156
  },
  {
    id: 5,
    name: "Baby's First Year Card",
    description: "Celebrate new beginnings with this adorable baby card. Features cute animal illustrations and space for baby's first photo.",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500&h=500&fit=crop",
    category: "Baby",
    inStock: true,
    rating: 4.8,
    reviewCount: 67
  },
  {
    id: 6,
    name: "Graduation Success Card",
    description: "Congratulate the graduate with this inspiring card featuring a cap and diploma design with motivational quotes.",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&h=500&fit=crop",
    category: "Graduation",
    inStock: true,
    rating: 4.5,
    reviewCount: 45
  },
  {
    id: 7,
    name: "Sympathy & Comfort Card",
    description: "A gentle and comforting card to express condolences. Soft colors and soothing imagery convey your heartfelt sympathy.",
    price: 4.49,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=500&h=500&fit=crop",
    category: "Sympathy",
    inStock: true,
    rating: 4.9,
    reviewCount: 112
  },
  {
    id: 8,
    name: "Valentine's Love Card",
    description: "Declare your love with this romantic Valentine's card. Features red roses, hearts, and a poetic love message inside.",
    price: 6.49,
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500&h=500&fit=crop",
    category: "Valentine's",
    inStock: true,
    rating: 4.7,
    reviewCount: 178
  },
  {
    id: 9,
    name: "Mother's Day Appreciation Card",
    description: "Show mom how much she means with this heartfelt Mother's Day card. Features a beautiful floral wreath and loving message.",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=500&h=500&fit=crop",
    category: "Mother's Day",
    inStock: true,
    rating: 4.8,
    reviewCount: 234
  },
  {
    id: 10,
    name: "Father's Day Superhero Card",
    description: "Celebrate Dad with this fun superhero-themed card. Because every dad is a hero! Features a comic book style design.",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1596394723269-e1b9e6b3e5a6?w=500&h=500&fit=crop",
    category: "Father's Day",
    inStock: true,
    rating: 4.6,
    reviewCount: 89
  },
  {
    id: 11,
    name: "Anniversary Romance Card",
    description: "Celebrate years of love with this elegant anniversary card. Features gold embossed design with romantic poem inside.",
    price: 7.49,
    image: "https://images.unsplash.com/photo-1549488344-cbb6c34cf1b4?w=500&h=500&fit=crop",
    category: "Anniversary",
    inStock: true,
    rating: 4.9,
    reviewCount: 145
  },
  {
    id: 12,
    name: "Get Well Soon Card",
    description: "Send healing thoughts with this cheerful get well card. Bright colors and positive messages to brighten someone's day.",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=500&h=500&fit=crop",
    category: "Get Well",
    inStock: true,
    rating: 4.7,
    reviewCount: 98
  }
];

export const categories = [
  "All",
  "Birthday",
  "Wedding",
  "Thank You",
  "Holiday",
  "Baby",
  "Graduation",
  "Sympathy",
  "Valentine's",
  "Mother's Day",
  "Father's Day",
  "Anniversary",
  "Get Well"
];
