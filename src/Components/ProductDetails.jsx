import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Leaf, Truck, Check, ChevronRight, MessageCircle } from 'lucide-react';
import { productsData } from '../data/Products'; // Data import kiya

const ProductDetails = () => {
  const { id } = useParams(); // URL se id nikalega (e.g., 'turmeric')
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('250g');
  const [activeTab, setActiveTab] = useState('description');

  // Product Find karna
  useEffect(() => {
    const foundProduct = productsData.find((p) => p.id === id);
    setProduct(foundProduct);
  }, [id]);

  if (!product) {
    return <div className="text-center py-20 text-2xl">Product Loading or Not Found...</div>;
  }

  // Related Products Logic (Current product ko chhod kar baaki dikhana)
  const relatedProducts = productsData.filter(p => p.id !== id).slice(0, 3);

  return (
    <div className="bg-[#FDFBF7] font-sans pt-24 pb-16">
      
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="text-gray-500 text-sm flex items-center gap-2">
          <Link to="/" className="hover:text-amber-600">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-amber-600">Products</Link>
          <span>/</span>
          <span className="font-semibold text-gray-800 capitalize">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          
          {/* --- LEFT: DYNAMIC IMAGE --- */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 flex items-center justify-center h-[450px] overflow-hidden relative group">
              <div className="absolute top-4 left-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                100% ORGANIC
              </div>
              
              {/* Dynamic Background Color Circle */}
              <div 
                className="absolute w-96 h-96 rounded-full blur-3xl -z-0 opacity-20"
                style={{ backgroundColor: product.color }}
              ></div>

              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full max-h-[350px] object-contain transition-transform duration-500 group-hover:scale-105 z-10"
              />
            </div>
          </div>

          {/* --- RIGHT: DYNAMIC DETAILS --- */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-gray-500 text-lg mb-4">{product.shortDesc}</p>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <span className="text-gray-400 text-sm">(Verified Quality)</span>
            </div>

            {/* Price Display (Static calculation for demo) */}
            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl font-bold" style={{ color: product.color }}>
                ₹{selectedSize === '250g' ? product.price : (product.price * 2)}
              </span>
              <span className="text-gray-500 text-sm mb-1"> / {selectedSize}</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <span className="block text-gray-800 font-bold mb-3">Available Pack Sizes:</span>
              <div className="flex gap-3">
                {['100g', '250g', '500g', '1kg'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border font-medium transition-all ${
                      selectedSize === size
                        ? 'text-white border-transparent'
                        : 'border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: selectedSize === size ? product.color : 'transparent' }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* ACTION BUTTONS (Added Enquiry instead of Cart) */}
            <div className="flex gap-4 mb-8">
              <Link 
                to="/contact" 
                className="flex-1 text-white font-bold py-4 px-8 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all hover:-translate-y-1"
                style={{ backgroundColor: product.color }}
              >
                <MessageCircle size={20} />
                Enquire for Bulk Order
              </Link>
            </div>

            {/* Key Benefits List */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-3">Why Choose This?</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                            <Check size={16} className="text-green-500 mr-2" />
                            {benefit}
                        </li>
                    ))}
                </ul>
            </div>

          </div>
        </div>

        {/* --- TABS SECTION --- */}
        <div className="mt-16">
          <div className="border-b border-gray-200 flex gap-8 mb-6">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-3 text-lg font-bold capitalize transition-all ${
                activeTab === 'description' ? 'border-b-4' : 'text-gray-400'
              }`}
              style={{ borderColor: activeTab === 'description' ? product.color : 'transparent', color: activeTab === 'description' ? product.color : '' }}
            >
              Nutrition Info
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <table className="w-full max-w-md text-left">
                <tbody>
                  {product.nutrition.map((item, index) => (
                    <tr key={index} className="border-b last:border-0">
                        <td className="py-2 font-medium text-gray-700">{item.label}</td>
                        <td className="py-2 text-gray-600">{item.value}</td>
                    </tr>
                  ))}
                </tbody>
             </table>
          </div>
        </div>

        {/* --- RELATED PRODUCTS --- */}
       
      </div>
    </div>
  );
};

export default ProductDetails;