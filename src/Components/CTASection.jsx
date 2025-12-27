import React from 'react';
import { Link } from 'react-router-dom';
import img from "../assets/p.webp";

const CTASection = () => {
    return (
        // 'bg-fixed' use kiya hai Parallax effect ke liye
        <section
            className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center bg-cover bg-center bg-fixed"
            // Note: Yahan apni spices/leaves wali background image lagana
            style={{ backgroundImage: `url(${img})` }}
        >

            {/* Dark Overlay (Taaki text white background pe bhi chamke) */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content Container */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">

                {/* Cursive Tagline */}
                <p
                    className="text-amber-400 text-2xl md:text-3xl mb-4"
                    style={{ fontFamily: '"Dancing Script", cursive, serif' }}
                >
                    Choose pure, choose us
                </p>

                {/* Main Heading */}
                <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight drop-shadow-md">
                    The natural spices to <br className="hidden md:block" />
                    enhance your recipe
                </h2>

                {/* Action Button */}
                <Link
                    to="/products"
                    className="inline-block bg-[#C20000] hover:bg-red-800 text-white font-bold text-sm md:text-base py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                    SEE ALL PRODUCTS
                </Link>

            </div>
        </section>
    );
};

export default CTASection;