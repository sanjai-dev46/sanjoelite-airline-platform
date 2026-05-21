import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navLinks = ['Start', 'Story', 'Rates', 'Benefits', 'FAQ'];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <section className="relative h-screen overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4"
          />
          <div className="absolute inset-0 bg-white/10 pointer-events-none"></div>
        </div>

        {/* Content Wrapper */}
        <div className="relative z-10 h-full flex flex-col">

          {/* Navigation Bar */}
          <nav className="w-full max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
            <div className="text-2xl font-semibold text-gray-900 z-50">
              SanjoElite
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-gray-900 hover:text-gray-700 transition-colors duration-200 font-medium"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden z-50 text-gray-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </nav>

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="absolute top-20 left-0 right-0 mx-4 p-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl md:hidden z-40 flex flex-col gap-4 border border-gray-100">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-gray-900 text-lg font-medium hover:text-gray-600 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
            </div>
          )}

          {/* Main Hero Content */}
          <main className="flex-1 flex flex-col items-center justify-center text-center px-4 -mt-20 md:-mt-32">

            {/* Label */}
            <span className="text-sm font-semibold text-gray-600 tracking-widest uppercase mb-4">
              Private Jets
            </span>

            {/* Heading with Overlap Effect */}
            <div className="flex flex-col items-center mb-6">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-normal text-gray-400 leading-none tracking-tighter">
                Premium.
              </h1>
              <h1 
                className="text-6xl md:text-7xl lg:text-8xl font-normal leading-none tracking-tighter"
                style={{ color: '#202A36', marginTop: '-12px' }}
              >
                Accessible.
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
              Your dedication deserves recognition.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="px-8 py-3 rounded-full bg-gray-300 text-gray-800 font-medium hover:bg-gray-400 transition-colors duration-300 w-full sm:w-auto">
                Discover
              </button>
              <button 
                className="px-8 py-3 rounded-full text-white font-medium transition-colors duration-300 w-full sm:w-auto"
                style={{ backgroundColor: '#202A36' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1a2229'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#202A36'}
              >
                Book Now
              </button>
            </div>

          </main>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
