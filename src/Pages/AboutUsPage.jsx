import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Target, HeartHandshake } from 'lucide-react'; // Icons for cards
import img from "../assets/about.jpg";

const AboutUsPage = () => {
  return (
    <div className="bg-[#FDFBF7] font-sans">
      
      {/* --- 1. PAGE HEADER (Who Are We?) --- */}
      <div className="bg-[#4A3226] py-16 text-center relative overflow-hidden">
        {/* Decorative leafy pattern background (Optional) */}
        <div className="absolute inset-0 opacity-10 bg-[url('/images/pattern-leaf.png')]"></div>
        
        <div className="relative z-10">
          <p 
            className="text-amber-400 text-2xl mb-2"
            style={{ fontFamily: '"Dancing Script", cursive' }}
          >
            About us
          </p>
          <h1 className="text-white text-5xl md:text-6xl font-extrabold uppercase tracking-wide">
            Who Are We?
          </h1>
          
          {/* Breadcrumb */}
          <div className="mt-4 text-gray-300 text-sm font-medium">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span className="mx-2">-</span>
            <span className="text-amber-500">About Us</span>
          </div>
        </div>
      </div>

      {/* --- 2. MAIN CONTENT (Story + Image) --- */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Text */}
          <div className="space-y-6">
            <div>
              <h3 
                className="text-[#C20000] text-3xl font-bold mb-2"
                style={{ fontFamily: '"Dancing Script", cursive' }}
              >
                About Us
              </h3>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                Welcome to Jayamma Foods,
              </h2>
            </div>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              We are a passionate startup with a single vision: to bring the lost aroma of authentic Indian spices back to your kitchen. In a market flooded with mass-produced mixtures, we stand for <strong>purity, freshness, and tradition</strong>.
            </p>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Our journey started with a simple observation—that modern food often lacks the soul of homemade meals. We set out to change that by sourcing raw spices directly from the fields, ensuring that every pouch we seal contains nothing but 100% natural goodness.
            </p>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Explore our wide range of spices, each carefully selected, sun-dried, and processed to preserve its natural essential oils. From vibrant Turmeric to fiery Chilli, we offer the accuracy of spices that will transform your dishes into culinary delights.
            </p>
          </div>

          {/* Right Side: Image (Plate with Spices) */}
          <div className="relative flex justify-center">
            {/* Main Image */}
            <div className="relative z-10 w-full max-w-md">
                {/* Is image me wo 'plate wala spice collage' lagana jo design me hai */}
               <img 
                 src={img} 
                 alt="Spice Temple Plate" 
                 className="w-full h-auto object-contain drop-shadow-2xl rounded-full border-4 border-white" 
               />
               
               {/* Center Logo Overlay (Agar image me logo nahi hai toh ye uncomment karna) */}
               {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-4 shadow-lg">
                  <img src="/logo.png" alt="Logo" className="w-20" />
               </div> 
               */}
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. VALUES CARDS (Vision, Mission, Value) --- */}
      <section className="py-16 bg-[#F5F5F5] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Vision */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group">
              <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-200 transition-colors">
                <Eye className="text-orange-600 w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Our Vision</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-[#C20000]">Enriching Lives with Authentic Flavours.</strong><br/>
                Our vision is to enrich lives by making authentic, high-quality spices accessible to kitchens around the world, ensuring every meal is a celebration.
              </p>
              {/* Decorative Corner Shape */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-orange-50 rounded-full opacity-50"></div>
            </div>

            {/* Card 2: Mission */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group">
              <div className="bg-red-100 w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-200 transition-colors">
                <Target className="text-[#C20000] w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Our Mission</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-[#C20000]">Connecting Nature to Your Plate.</strong><br/>
                Our mission is to preserve nature's bounty for your plate, ensuring that the flavours and aromas remain pure, unadulterated, and untouched by chemicals.
              </p>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-red-50 rounded-full opacity-50"></div>
            </div>

            {/* Card 3: Value */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors">
                <HeartHandshake className="text-blue-600 w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Our Values</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                <strong className="text-[#C20000]">Quality, Authenticity & Ethics.</strong><br/>
                We pledge to maintain the highest standards of quality and ethics. For us, customer satisfaction isn't just a goal, it's the foundation of our startup.
              </p>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-blue-50 rounded-full opacity-50"></div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutUsPage;