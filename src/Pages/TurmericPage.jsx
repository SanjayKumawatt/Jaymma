import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck, Leaf, ShoppingCart, Plus, Minus, Check } from 'lucide-react';

const TurmericPage = () => {
  // State for Size Selection
  const [selectedSize, setSelectedSize] = useState('250g');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  // Dummy Pricing Logic based on size
  const prices = {
    '100g': 80,
    '250g': 190,
    '500g': 360,
    '1kg': 700,
  };

  const handleQuantityChange = (type) => {
    if (type === 'inc') setQuantity(quantity + 1);
    if (type === 'dec' && quantity > 1) setQuantity(quantity - 1);
  };

  return (
    <div className="bg-[#FDFBF7] font-sans pt-24 pb-16"> {/* Header ke liye top padding */}
      
      {/* --- BREADCRUMB --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="text-gray-500 text-sm flex items-center gap-2">
          <Link to="/" className="hover:text-amber-600">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-amber-600">Products</Link>
          <span>/</span>
          <span className="font-semibold text-gray-800">Turmeric Powder</span>
        </div>
      </div>

      {/* --- MAIN PRODUCT SECTION --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          
          {/* LEFT: Product Image */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 flex items-center justify-center h-[500px] overflow-hidden relative group">
              {/* Badge */}
              <div className="absolute top-4 left-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                100% ORGANIC
              </div>

              {/* Decorative Circle Background */}
              <div className="absolute bg-[#F48120]/10 w-96 h-96 rounded-full blur-3xl -z-0"></div>

              {/* Image */}
              <img 
                src="/images/turmeric-pouch.png" 
                alt="Jayamma Foods Turmeric Powder" 
                className="w-full max-h-[400px] object-contain transition-transform duration-500 group-hover:scale-110 z-10"
              />
            </div>
            
            {/* Thumbnails (Optional) */}
            <div className="flex gap-4 mt-6 justify-center">
               {[1, 2, 3].map((item) => (
                 <div key={item} className="w-20 h-20 border-2 border-transparent hover:border-amber-500 rounded-lg bg-white p-2 cursor-pointer shadow-sm">
                    <img src="/images/turmeric-pouch.png" className="w-full h-full object-contain" />
                 </div>
               ))}
            </div>
          </div>

          {/* RIGHT: Product Details */}
          <div>
            {/* Title & Rating */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Turmeric Powder</h1>
            <p className="text-gray-500 text-lg mb-4">Haldi Powder | High Curcumin</p>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <span className="text-gray-400 text-sm">(120 Reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-8">
              <span className="text-4xl font-bold text-[#C20000]">₹{prices[selectedSize] * quantity}</span>
              <span className="text-gray-400 text-lg line-through mb-1">₹{(prices[selectedSize] * 1.2 * quantity).toFixed(0)}</span>
              <span className="text-green-600 font-bold mb-1 text-sm bg-green-100 px-2 py-0.5 rounded">20% OFF</span>
            </div>

            {/* Description Short */}
            <p className="text-gray-600 leading-relaxed mb-8">
              Sourced from the finest farms of Andhra Pradesh, our Turmeric Powder is rich in Curcumin and natural oils. 
              It gives a distinct golden colour and authentic flavour to your dishes while boosting immunity.
              <strong> No artificial colours, no preservatives.</strong>
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <span className="block text-gray-800 font-bold mb-3">Select Pack Size:</span>
              <div className="flex flex-wrap gap-3">
                {Object.keys(prices).map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-2 rounded-full border-2 font-medium transition-all ${
                      selectedSize === size
                        ? 'border-[#F48120] bg-[#F48120] text-white'
                        : 'border-gray-200 text-gray-600 hover:border-[#F48120]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {/* Quantity Counter */}
              <div className="flex items-center border-2 border-gray-200 rounded-lg w-fit">
                <button 
                  onClick={() => handleQuantityChange('dec')}
                  className="px-4 py-3 hover:bg-gray-100 text-gray-600"
                >
                  <Minus size={18} />
                </button>
                <span className="px-4 font-bold text-lg w-12 text-center">{quantity}</span>
                <button 
                  onClick={() => handleQuantityChange('inc')}
                  className="px-4 py-3 hover:bg-gray-100 text-gray-600"
                >
                  <Plus size={18} />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button className="flex-1 bg-[#C20000] hover:bg-red-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all hover:-translate-y-1">
                <ShoppingCart size={20} />
                ADD TO CART
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-green-600" size={20} />
                <span>Lab Tested Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="text-green-600" size={20} />
                <span>100% Vegan & Pure</span>
              </div>
              <div className="flex items-center gap-2">
                 <Truck className="text-green-600" size={20} />
                 <span>Fast Delivery India-wide</span>
              </div>
              <div className="flex items-center gap-2">
                 <Check className="text-green-600" size={20} />
                 <span>FSSAI Certified</span>
              </div>
            </div>

          </div>
        </div>

        {/* --- TABS SECTION (Description/Nutrition) --- */}
        <div className="mt-20">
          <div className="border-b border-gray-200 flex gap-8 mb-8">
            {['description', 'nutrition', 'usage'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-lg font-bold capitalize transition-all ${
                  activeTab === tab 
                    ? 'text-[#C20000] border-b-4 border-[#C20000]' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            {activeTab === 'description' && (
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Jayamma Foods Turmeric Powder is made from premium quality turmeric rhizomes. 
                  We follow a traditional grinding process (Low Temperature Grinding) to ensure that the essential oils 
                  and the natural golden colour are preserved.
                </p>
                <p>
                  Known for its antiseptic and anti-inflammatory properties, our turmeric is not just a spice but a superfood. 
                  It adds a rich colour and a distinct earthy aroma to your curries, dals, and vegetables.
                </p>
                <h4 className="font-bold text-gray-900 mt-4">Key Benefits:</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>High Curcumin Content (Above market average).</li>
                  <li>No Artificial Colours (e.g., no Lead Chromate).</li>
                  <li>Sourced directly from farmers.</li>
                  <li>Hygienically packed to retain freshness.</li>
                </ul>
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Nutritional Facts (Per 100g)</h4>
                <div className="overflow-x-auto">
                  <table className="w-full max-w-md text-left border-collapse">
                    <tbody>
                      <tr className="border-b"><td className="py-2 font-medium">Energy</td><td className="py-2 text-gray-600">354 Kcal</td></tr>
                      <tr className="border-b"><td className="py-2 font-medium">Protein</td><td className="py-2 text-gray-600">8 g</td></tr>
                      <tr className="border-b"><td className="py-2 font-medium">Carbohydrates</td><td className="py-2 text-gray-600">65 g</td></tr>
                      <tr className="border-b"><td className="py-2 font-medium">Fat</td><td className="py-2 text-gray-600">10 g</td></tr>
                      <tr><td className="py-2 font-medium">Curcumin</td><td className="py-2 text-gray-600">3-5%</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'usage' && (
              <div className="text-gray-700">
                 <p className="mb-4"><strong>For Cooking:</strong> Add 1/2 tsp to your tadka (tempering) for vegetables, dals, or curries to get a vibrant yellow colour.</p>
                 <p><strong>For Health:</strong> Mix 1/4 tsp in warm milk (Golden Milk) with a pinch of black pepper to boost immunity and heal internal wounds.</p>
              </div>
            )}
          </div>
        </div>

        {/* --- RELATED PRODUCTS --- */}
        <div className="mt-20 mb-10">
           <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">You May Also Like</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Product 1: Chilli */}
              <Link to="/products/chilli" className="block p-4 bg-white rounded-xl shadow hover:shadow-xl transition-all border border-gray-100 group">
                  <div className="bg-[#C20000] h-48 w-full rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                     <span className="text-white font-bold opacity-80 transform -rotate-6">Red Chilli Pouch</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#C20000]">Red Chilli Powder</h3>
                  <p className="text-gray-500 text-sm">Spicy & Vibrant</p>
              </Link>

              {/* Product 2: Coriander */}
              <Link to="/products/coriander" className="block p-4 bg-white rounded-xl shadow hover:shadow-xl transition-all border border-gray-100 group">
                  <div className="bg-[#8B6E45] h-48 w-full rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                     <span className="text-white font-bold opacity-80 transform -rotate-6">Coriander Pouch</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#C20000]">Coriander Powder</h3>
                  <p className="text-gray-500 text-sm">Fresh Aroma</p>
              </Link>

              {/* Product 3: Cumin */}
              <Link to="/products/cumin" className="block p-4 bg-white rounded-xl shadow hover:shadow-xl transition-all border border-gray-100 group">
                  <div className="bg-[#C69C6D] h-48 w-full rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                     <span className="text-white font-bold opacity-80 transform -rotate-6">Cumin Pouch</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#C20000]">Cumin Powder</h3>
                  <p className="text-gray-500 text-sm">Rich Flavour</p>
              </Link>

           </div>
        </div>

      </div>
    </div>
  );
};

export default TurmericPage;