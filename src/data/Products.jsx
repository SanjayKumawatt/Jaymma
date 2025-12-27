// src/data/products.js

export const productsData = [
  {
    id: 'turmeric',
    name: 'Turmeric Powder',
    shortDesc: 'Haldi Powder | High Curcumin',
    price: 190,
    color: '#F48120',
    // Yahan dhyan dena: new URL(...) use kiya hai
    image: new URL('../assets/product/img1.webp', import.meta.url).href,
    
    description: 'Sourced from the finest farms...',
    benefits: ['High Curcumin Content', 'Boosts Immunity'],
    nutrition: [{ label: 'Energy', value: '354 Kcal' }]
  },
  {
    id: 'chilli',
    name: 'Red Chilli Powder',
    shortDesc: 'Lal Mirch | Spicy & Vibrant',
    price: 220,
    color: '#C20000',
    // Dusri image ke liye
    image: new URL('../assets/product/img2.jpg', import.meta.url).href,
    
    description: 'Our Red Chilli Powder...',
    benefits: ['Stemless Chillies used', 'Rich Red Colour'],
    nutrition: [{ label: 'Energy', value: '280 Kcal' }]
  },
  {
    id: 'coriander',
    name: 'Coriander Powder',
    shortDesc: 'Dhaniya | Fresh Aroma',
    price: 160,
    color: '#8B6E45',
    // Tisri image
    image: new URL('../assets/product/img4.webp', import.meta.url).href,

    description: 'Made from green coriander seeds...',
    benefits: ['Cooling Effect', 'Fresh Garden Aroma'],
    nutrition: [{ label: 'Energy', value: '298 Kcal' }]
  },
  {
    id: 'cumin',
    name: 'Cumin Powder',
    shortDesc: 'Jeera | Roasted Flavour',
    price: 350,
    color: '#C69C6D',
    // Chauthi image
    image: new URL('../assets/product/img3.webp', import.meta.url).href,

    description: 'Freshly roasted and ground Cumin powder...',
    benefits: ['Aids Digestion', 'Cooling Properties'],
    nutrition: [{ label: 'Energy', value: '375 Kcal' }]
  }
];