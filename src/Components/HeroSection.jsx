import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import heroImage from "../assets/hero.webp";

const HeroSection = () => {
  // Important: Is image ko apne project ke 'public' folder mein rakhna.
  // Maan lo tune iska naam 'hero-spice-bg.png' rakha hai.
   // Yahan apna actual path dalna

  return (
    // h-screen means ye section poori screen height lega
    <section className="relative h-screen w-full flex items-center font-sans">

      {/* --- Background Image & Overlay --- */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Halka sa dark overlay taaki white text ache se padha jaye */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* --- Content Box --- */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* White Border Box Container */}
        {/* Photo jaisa look dene ke liye border aur padding set ki hai */}
        <div className="border-[3px] border-white p-6 md:p-10 max-w-xl lg:max-w-2xl backdrop-blur-[2px]">
          
          {/* Heading */}
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-wide drop-shadow-lg">
            Spice Up Your Life with Our Flavours
          </h1>
          
          {/* Sub-heading Paragraph */}
          <p className="text-gray-100 text-lg md:text-xl mb-8 leading-relaxed font-medium drop-shadow-md">
            Transform everyday moments into extraordinary experiences by infusing your life with our exceptional flavours.
          </p>

          {/* Call to Action Button (Button to Products Page) */}
          <Link
            to="/products"
            className="group inline-flex items-center bg-amber-600 hover:bg-amber-700 text-white font-bold text-lg px-8 py-3 transition-all duration-300 rounded-sm shadow-md hover:shadow-amber-600/50"
          >
            DISCOVER OUR SPICES
            {/* Arrow Icon jo hover hone par thoda move karega */}
            <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
          </Link>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;