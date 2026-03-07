
import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Plane } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface NavbarProps {
  onCategorySelect: (category: string) => void;
  activeCategory: string;
}

const Navbar: React.FC<NavbarProps> = ({ onCategorySelect, activeCategory }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger the transition after 20px of scroll
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'bg-black/90 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] border-b border-white/5' 
          : 'liquid-glass shadow-none'
      }`}
    >
      {/* Liquid reflection overlay - only visible when at the top for aesthetic flair */}
      {!isScrolled && <div className="liquid-reflection" />}
      
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 relative z-10">
        <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'h-[70px]' : 'h-[80px]'}`}>
          {/* Brand Logo Section */}
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={() => onCategorySelect('ALL')}
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center mr-3">
              {/* Brush Stroke Ring Effect */}
              <div className="absolute inset-0 border-[3px] border-red-500 rounded-full opacity-80 scale-95 group-hover:scale-100 transition-transform duration-500"></div>
              <div className="absolute inset-0 border border-red-400 rounded-full opacity-40 scale-105"></div>
              
              {/* Airplane Icon */}
              <div className="relative z-10 text-red-600 animate-plane">
                <Plane size={isScrolled ? 18 : 20} fill="currentColor" strokeWidth={1} className="rotate-45 transition-all duration-500" />
              </div>
            </div>

            <div className="flex flex-col">
              <h1 className={`text-white font-black tracking-tighter leading-none uppercase transition-all duration-500 ${isScrolled ? 'text-base md:text-lg' : 'text-lg md:text-xl'}`}>
                AIR VALET<br />
                <span className="text-red-500">TRAVEL</span>
              </h1>
              <span className={`text-white/40 tracking-[0.4em] font-black uppercase mt-0.5 transition-all duration-500 ${isScrolled ? 'text-[5px]' : 'text-[6px]'}`}>
                The Whole World Awaits
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onCategorySelect(item.label)}
                className={`text-white text-[10px] font-black tracking-[0.2em] transition-all duration-500 hover:text-red-500 relative uppercase ${
                  activeCategory === item.label ? 'text-red-500 opacity-100' : 'opacity-70'
                }`}
              >
                {item.label}
                {activeCategory === item.label && (
                  <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-red-500 animate-in fade-in zoom-in duration-500" />
                )}
              </button>
            ))}
          </div>

          {/* Search Icon */}
          <div className="hidden lg:flex items-center">
            <button className="text-white opacity-80 hover:text-red-500 transition-all">
              <Search size={isScrolled ? 14 : 16} strokeWidth={2.5} className="transition-all duration-500" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/98 flex flex-col items-center justify-center gap-8 animate-in fade-in duration-300 overflow-y-auto py-20">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onCategorySelect(item.label);
                setIsMobileMenuOpen(false);
              }}
              className="text-white text-xl font-black tracking-widest uppercase hover:text-red-500 active:scale-95 transition-all"
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="mt-12 text-white/30 uppercase text-[10px] font-bold tracking-[0.5em] hover:text-red-500 transition-colors"
          >
            [ Close Menu ]
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
