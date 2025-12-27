import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';


import img1 from "../assets/product/img1.webp"
import img2 from "../assets/product/img2.jpg"
import img3 from "../assets/product/img3.webp"
import img4 from "../assets/product/img4.webp"
const PopularSpices = () => {
  // Products Data
  const products = [
    { id: 1, name: 'Turmeric Powder', image: img1},
    { id: 2, name: 'Red Chilli Powder', image: img2 },
    { id: 3, name: 'Coriander Powder', image: img3},
    { id: 4, name: 'Cumin Powder', image: img4}, // Extra for slider demo
  ];

  // Slider Logic
  const [startIndex, setStartIndex] = useState(0);

  const nextSlide = () => {
    // Loop wapis start par aa jayega agar end pahunch gaya
    setStartIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  // Mobile aur Desktop ke liye visible items decide karna thoda complex hota hai bina library ke,
  // lekin yahan main ek simple logic laga raha hoon jo hamesha 3 cards dikhayega (desktop) loop mein.
  
  const getVisibleProducts = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(products[(startIndex + i) % products.length]);
    }
    return visible;
  };

  return (
    <section className="py-16 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Header */}
        <div className="mb-10">
          <p 
            className="text-[#C20000] text-2xl md:text-3xl mb-2"
            style={{ fontFamily: '"Dancing Script", cursive' }}
          >
            Our
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Popular Spices
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative flex items-center justify-center px-4 md:px-12">
          
          {/* Left Arrow */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 z-10 p-2 text-[#C20000] hover:scale-110 transition-transform hidden md:block"
          >
            <ChevronLeft size={40} strokeWidth={3} />
          </button>

          {/* Cards Grid (Mobile: 1 card, Desktop: 3 cards via logic) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {/* Note: Mobile pe sirf 1st visible product dikhayenge, Desktop pe teeno */}
            {getVisibleProducts().map((product, index) => (
              <div 
                key={`${product.id}-${index}`}
                className={`relative group ${index !== 0 ? 'hidden md:block' : 'block'}`} // Mobile pe sirf pehla dikhana
              >
                {/* Product Card */}
                <Link to="/products" className="block p-4 bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                  {/* Colored Box Background for Image */}
                  <div className={` h-full w-full rounded-lg flex items-center justify-center mb-4 relative overflow-hidden`}>
                     {/* Image Placeholder */}
                     <img src={product.image} alt={product.name} className="h-full object-fill drop-shadow-md" />
                     <div className="text-white font-bold opacity-80 text-sm transform -rotate-6">
                        {product.name} Pouch
                     </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#C20000] transition-colors">
                    {product.name}
                  </h3>
                </Link>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button 
            onClick={nextSlide}
            className="absolute right-0 z-10 p-2 text-[#C20000] hover:scale-110 transition-transform hidden md:block"
          >
            <ChevronRight size={40} strokeWidth={3} />
          </button>

          {/* Mobile Navigation Buttons (Neeche dikhenge sirf mobile pe) */}
          <div className="flex md:hidden justify-center gap-4 mt-6 w-full absolute -bottom-12">
             <button onClick={prevSlide} className="p-2 bg-white rounded-full shadow text-[#C20000]"><ChevronLeft /></button>
             <button onClick={nextSlide} className="p-2 bg-white rounded-full shadow text-[#C20000]"><ChevronRight /></button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PopularSpices;