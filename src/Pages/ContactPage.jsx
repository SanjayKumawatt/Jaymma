import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Send, CheckCircle } from 'lucide-react';

const ContactPage = () => {
  // State to handle form submission status
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Page reload rokne ke liye
    
    // Yahan future me backend API call aayegi
    // Abhi ke liye hum bas successful submission dikha rahe hain
    setIsSubmitted(true);

    // Optional: 3 seconds baad message hata dena aur form reset karna
    setTimeout(() => {
      setIsSubmitted(false);
      e.target.reset(); // Form clear karne ke liye
    }, 5000);
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen font-sans">
      
      {/* --- 1. HEADER SECTION --- */}
      <div className="bg-[#4A3226] py-16 text-center relative overflow-hidden">
        <div className="relative z-10 px-4">
          <p 
            className="text-amber-400 text-xl md:text-2xl mb-3 tracking-wide"
            style={{ fontFamily: '"Dancing Script", cursive' }}
          >
            Spicing Up Your Enquiries, Flavouring Your Solutions
          </p>
          <h1 className="text-white text-4xl md:text-6xl font-bold uppercase tracking-wider mb-4">
            CONTACT US
          </h1>
          <div className="text-gray-300 text-sm font-medium">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span className="mx-2 text-amber-500">-</span>
            <span className="text-amber-500">Contact Us</span>
          </div>
        </div>
      </div>

      {/* --- 2. MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* --- LEFT CARD: Contact Info --- */}
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg h-fit border-t-4 border-[#C20000]">
            <div className="space-y-8">
              <div className="flex items-start space-x-5">
                <div className="flex-shrink-0">
                   <MapPin className="w-8 h-8 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Registered Office</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Flot No 202, Navayuga, Gokul Residency,<br />
                    Anantapur, Ananthapur,<br />
                    Anantapur, Andhra Pradesh,<br />
                    India, 515001.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-5 border-t border-gray-100 pt-8">
                <div className="flex-shrink-0">
                   <Mail className="w-8 h-8 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Email Us</h3>
                  <p className="text-gray-600 mb-1">Have any queries? Drop us an email:</p>
                  <a 
                    href="mailto:support@jayammafoods.in" 
                    className="text-[#C20000] font-medium hover:underline text-lg"
                  >
                    support@jayammafoods.in
                  </a>
                </div>
              </div>
              
            </div>
          </div>

          {/* --- RIGHT CARD: Contact Form --- */}
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg border-t-4 border-[#C20000]">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Enter Name <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-4 py-3 bg-[#FDFBF7] border border-gray-200 rounded-lg focus:outline-none focus:border-[#C20000] focus:ring-1 focus:ring-[#C20000] transition-colors"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Enter Email ID <span className="text-red-500">*</span>
                </label>
                <input 
                  type="email" 
                  placeholder="Your Email ID" 
                  className="w-full px-4 py-3 bg-[#FDFBF7] border border-gray-200 rounded-lg focus:outline-none focus:border-[#C20000] focus:ring-1 focus:ring-[#C20000] transition-colors"
                  required
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Enter Message / Address <span className="text-red-500">*</span>
                </label>
                <textarea 
                  rows="4"
                  placeholder="How can we help you?" 
                  className="w-full px-4 py-3 bg-[#FDFBF7] border border-gray-200 rounded-lg focus:outline-none focus:border-[#C20000] focus:ring-1 focus:ring-[#C20000] transition-colors resize-none"
                  required
                ></textarea>
              </div>

              {/* Success Message Notification */}
              {isSubmitted && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative flex items-center gap-2 animate-fade-in-down">
                  <CheckCircle size={20} />
                  <span>Thank you! Your message has been sent successfully.</span>
                </div>
              )}

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full bg-[#C20000] hover:bg-red-800 text-white font-bold py-4 rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                {isSubmitted ? 'Sent!' : 'Submit Message'}
                {!isSubmitted && <Send size={18} />}
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;