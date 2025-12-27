import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import img1 from "../assets/product/img1.webp";
import img2 from "../assets/product/img2.jpg";
import img3 from "../assets/product/img3.webp";
import img4 from "../assets/product/img4.webp";

const ProductGrid = () => {
  // Product Data - Future me yahan aur products add kar sakta hai
  // NOTE: 'image' field me apni actual pouch ki transparent PNG images lagana
  const products = [
    {
      id: 1,
      name: 'Turmeric',
      suffix: 'Powder',
      bgColor: 'bg-[#F48120]', // Photo wala Orange
      image: img1, // Replace with your image path
      link: '/products/turmeric'
    },
    {
      id: 2,
      name: 'Red Chilli',
      suffix: 'Powder',
      bgColor: 'bg-[#C20000]', // Photo wala Deep Red
      image: img2,
      link: '/products/chilli'
    },
    {
      id: 3,
      name: 'Cumin',
      suffix: 'Powder',
      bgColor: 'bg-[#C69C6D]', // Photo wala Light Brown/Beige
      image: img3,
      link: '/products/cumin'
    },
    {
      id: 4,
      name: 'Coriander',
      suffix: 'Powder',
      bgColor: 'bg-[#8B6E45]', // Photo wala Dark Brown
      image: img4,
      link: '/products/coriander'
    }
  ];

  return (
    <section className="py-16 bg-[#FDFBF7]"> {/* Off-white background jaisa photo me hai */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Premium Spices
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hand-picked ingredients ground to perfection. Experience the authentic taste of tradition.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {products.map((product) => (
            <Link 
              key={product.id} 
              to={product.link}
              className="group block relative overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Card Background Container */}
              <div className={`${product.bgColor} h-64 md:h-72 w-full flex items-center justify-between px-6 md:px-10 relative`}>
                
                {/* Text Content (Left Side) */}
                <div className="z-10 flex flex-col justify-center h-full w-1/2">
                  <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                    {product.name}
                    <br />
                    {product.suffix}
                  </h3>
                  
                  {/* Hidden 'View' button that appears/animates on hover */}
                  <div className="mt-4 flex items-center text-white/90 font-medium opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <span>View Details</span>
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </div>
                </div>

                {/* Product Image (Right Side) */}
                {/* Absolute positioning use kiya hai taaki image cut-out jaisi lage */}
                <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-[55%] h-[90%] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3">
                    {/* Placeholder for image */}
                    {/* Jab tak actual image nahi hai, ye div dikhega. Image aate hi <img> uncomment kar dena */}
                    
                     <img 
                      src={product.image} 
                      alt={`${product.name} ${product.suffix}`} 
                      className="w-full h-full object-contain drop-shadow-2xl"
                    />
                    
                </div>

                {/* Decorative Elements (Optional circles in bg) */}
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductGrid;