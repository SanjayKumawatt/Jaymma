import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, ChevronRight } from 'lucide-react';
import logo from "../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FDFBF7] pt-16 border-t-4 border-[#C20000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* --- COLUMN 1: LOGO & COMPANY INFO --- */}
          <div className="space-y-6">
            {/* Logo Section */}
            <Link to="/" className="inline-block">
                             <img src={logo} className='h-20' alt="" />
               
            </Link>

            <p className="text-gray-600 text-sm leading-relaxed">
              Premium quality spices grounded to perfection. Bringing the authentic taste of tradition to your kitchen.
            </p>
          </div>

          {/* --- COLUMN 2: OFFICE ADDRESS --- */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6 pb-2 border-b-2 border-[#C20000] inline-block">
              Registered Office
            </h3>
            
            <ul className="space-y-6">
              {/* Address */}
              <li className="flex items-start space-x-3">
                <MapPin className="w-6 h-6 text-amber-500 mt-1 flex-shrink-0" />
                <span className="text-gray-600 text-sm leading-relaxed">
                  Flot No 202, Navayuga, <br />
                  Gokul Residency, Anantapur, <br />
                  Andhra Pradesh, India, 515001.
                </span>
              </li>

              {/* Email */}
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <a 
                  href="mailto:support@jayammafoods.in" 
                  className="text-gray-600 text-sm hover:text-[#C20000] transition-colors"
                >
                  support@jayammafoods.in
                </a>
              </li>
            </ul>
          </div>

          {/* --- COLUMN 3: QUICK LINKS --- */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6 pb-2 border-b-2 border-[#C20000] inline-block">
              Quick Links
            </h3>
            
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Products', path: '/products' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'Privacy Policy', path: '/' }, // Link can be updated later
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="group flex items-center text-gray-600 hover:text-[#C20000] transition-colors text-sm font-medium"
                  >
                    <ChevronRight className="w-4 h-4 text-amber-500 mr-2 group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* --- COPYRIGHT BOTTOM BAR --- */}
      <div className="bg-[#f4f1ea] py-4 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs text-center md:text-left">
            © {currentYear} <span className="font-bold text-[#C20000]">Jayamma Foods Pvt Ltd</span>. All Rights Reserved.
          </p>
          <p className="text-gray-400 text-xs mt-2 md:mt-0">
            Designed with ❤️ for Startup
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;