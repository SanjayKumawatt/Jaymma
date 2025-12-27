import React from 'react';
import { Link } from 'react-router-dom';
import img from "../assets/about.jpg"

const AboutSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          
          {/* --- LEFT COLUMN: IMAGE --- */}
          <div className="relative">
            <div className="relative rounded-sm overflow-hidden shadow-lg border-4 border-white">
              {/* Image wahi rahegi jo tune choose ki hai */}
              <img 
                src={img} 
                alt="Jayamma Foods Ingredients" 
                className="w-full h-auto object-cover" 
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-full h-full border-2 border-[#C20000]/20 -z-10 rounded-sm"></div>
          </div>

          {/* --- RIGHT COLUMN: TEXT CONTENT (Startup Focused) --- */}
          <div className="space-y-6">
            
            {/* Heading */}
            <h2 
              className="text-4xl md:text-5xl font-bold text-[#C20000]"
              style={{ fontFamily: '"Dancing Script", cursive, serif' }} 
            >
              About us
            </h2>

            {/* Paragraph 1: Introduction & Passion (No fake years) */}
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              Welcome to <strong>Jayamma Foods</strong>. We are a fresh, passionate team on a mission to bring the authentic aroma of Indian spices back to your kitchen. 
              Born from a love for pure ingredients, we believe that good food starts with great spices. We don't just sell powders; we deliver the essence of home-cooked meals.
            </p>

            {/* Paragraph 2: Quality & Promise (Startup's Strength) */}
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              Unlike mass-produced brands, we focus on <strong>quality over quantity</strong>. 
              We source our raw materials directly from trusted farmers to ensure that every pinch contains natural oils and distinct flavours-unadulterated and untouched by harmful chemicals or artificial colours. 
              This is just the beginning of our journey, and we are committed to setting a new standard for purity.
            </p>

            {/* Button */}
            <div className="pt-4">
              <Link 
                to="/about" 
                className="inline-block bg-[#C20000] hover:bg-red-800 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                Our Story
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;