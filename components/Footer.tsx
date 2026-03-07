
import React from 'react';
import { ArrowRight, Instagram, Facebook, Twitter, ShieldCheck, Globe, CreditCard, Plane } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#fdf9f0] text-[#1a1a1a] overflow-hidden pt-32">
      {/* 1. Final Conversion CTA Section */}
      <div className="max-w-[1400px] mx-auto px-6 mb-32">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-zinc-900 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl group-hover:bg-red-500/20 transition-all duration-1000" />
          
          <div className="relative z-10 max-w-2xl">
            <h3 className="font-serif-premium text-4xl md:text-6xl mb-6 leading-tight">
              You don’t need more time.<br />
              <span className="italic">You need a departure date.</span>
            </h3>
            <div className="flex gap-6 items-center opacity-60">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">IATA Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">Global Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">Secure Payments</span>
              </div>
            </div>
          </div>

          <button className="relative z-10 group bg-white text-black px-12 py-6 rounded-full font-black text-xs tracking-[0.4em] uppercase transition-all hover:bg-red-600 hover:text-white shadow-xl flex items-center gap-4">
            Start Planning
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
          </button>
        </div>
      </div>

      {/* 2. Visual Brand Section inspired by Mammoth Murals / Air Valet */}
      <div className="relative mb-24">
        {/* Top Nav Row */}
        <div className="max-w-[1600px] mx-auto px-8 md:px-16 flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-4 mb-12 border-b border-black/10 pb-8">
          {['HOME', 'WORK', 'ABOUT', 'SERVICES', 'CONTACT'].map((link) => (
            <a key={link} href="#" className="text-lg sm:text-xl md:text-3xl font-black tracking-tighter hover:text-red-600 transition-colors">
              {link}
            </a>
          ))}
        </div>

        {/* Brand Text Block */}
        <div className="relative flex flex-col items-center justify-center py-12 px-4 select-none">
          {/* Email & Address (Left) */}
          <div className="hidden lg:block absolute left-16 top-0 w-64 text-[10px] font-black leading-tight uppercase tracking-widest opacity-80">
            INFO@AIRVALETTRAVEL.COM<br />
            GLOBAL EXPEDITION CENTER<br />
            ADVENTURE CITY, AC 54321
          </div>

          {/* Large Title - Updated to AIR VALET TRAVEL */}
          <div className="relative text-center w-full max-w-[100vw] overflow-hidden px-4">
            <h2 className="text-[3.5rem] sm:text-[5rem] md:text-[10rem] lg:text-[16rem] xl:text-[22rem] font-black leading-[0.8] tracking-tighter uppercase whitespace-normal sm:whitespace-nowrap overflow-visible">
              AIR VALET<br className="sm:hidden" /> <span className="hidden sm:inline"> </span> TRAVEL
            </h2>
            {/* Handwritten Overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-2">
              <span className="font-script text-3xl sm:text-5xl md:text-7xl lg:text-9xl xl:text-[12rem] text-red-600 drop-shadow-[0_4px_4px_rgba(255,255,255,0.4)] whitespace-normal sm:whitespace-nowrap transform -rotate-6 inline-block leading-tight">
                Last year you said next year
              </span>
            </div>
          </div>

          {/* Socials & Attribution (Right) */}
          <div className="hidden lg:block absolute right-16 top-0 text-right text-[10px] font-black leading-tight uppercase tracking-widest opacity-80">
            WEBSITE BY AI STUDIO<br />
            ©2025—ALL RIGHTS RESERVED
          </div>
          <div className="hidden lg:block absolute right-16 bottom-0 text-right text-[10px] font-black leading-tight uppercase tracking-widest opacity-80 underline hover:text-red-600 transition-colors cursor-pointer">
            INSTAGRAM
          </div>
        </div>
      </div>

      {/* 3. Link Columns & Newsletter Section */}
      <div className="bg-[#1a1a1a] text-white py-24 px-8 md:px-16">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16">
          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-500">Quick Links</h4>
            <ul className="space-y-4 text-sm font-bold tracking-tight">
              <li><a href="#" className="hover:text-red-500 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Expedition Guides</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Sustainability</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-500">Services</h4>
            <ul className="space-y-4 text-sm font-bold tracking-tight">
              <li><a href="#" className="hover:text-red-500 transition-colors">Private Charters</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Group Expeditions</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Travel Insurance</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Concierge Desk</a></li>
            </ul>
          </div>

          {/* Destinations */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-500">Destinations</h4>
            <ul className="space-y-4 text-sm font-bold tracking-tight">
              <li><a href="#" className="hover:text-red-500 transition-colors">Antarctica</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Amazon Basin</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Sub-Saharan Africa</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Himalayan Peaks</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-zinc-500">The Dispatch</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Sign up for the monthly dispatch. No spam, just pure discovery and early access to global expeditions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-full px-6 py-4 w-full sm:flex-1 text-sm font-bold focus:outline-none focus:border-red-500 transition-colors"
              />
              <button className="bg-white text-black px-8 py-4 rounded-full font-black text-[10px] tracking-widest uppercase hover:bg-red-600 hover:text-white transition-all w-full sm:w-auto shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* 4. Bottom Bar */}
        <div className="max-w-[1600px] mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer">
              <Instagram size={18} />
            </div>
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer">
              <Facebook size={18} />
            </div>
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer">
              <Twitter size={18} />
            </div>
          </div>

          {/* Logo Replacement for 'Discovery CHANNEL' */}
          <div className="flex items-center gap-4 group">
            <span className="w-12 h-[1px] bg-zinc-800"></span>
            
            <div className="flex items-center">
              <div className="relative w-8 h-8 flex items-center justify-center mr-3">
                <div className="absolute inset-0 border-[2px] border-red-500 rounded-full opacity-80 scale-95 group-hover:scale-100 transition-transform duration-500"></div>
                <div className="absolute inset-0 border border-red-400 rounded-full opacity-40 scale-105"></div>
                <div className="relative z-10 text-red-600 animate-plane">
                  <Plane size={14} fill="currentColor" strokeWidth={1} className="rotate-45" />
                </div>
              </div>

              <div className="flex flex-col">
                <h4 className="text-white font-black tracking-tighter leading-none uppercase text-xs">
                  AIR VALET<br />
                  <span className="text-red-500">TRAVEL</span>
                </h4>
              </div>
            </div>

            <span className="w-12 h-[1px] bg-zinc-800"></span>
          </div>

          <div className="flex gap-12 text-[10px] font-black tracking-[0.4em] uppercase text-zinc-600">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>

          <p className="text-zinc-700 text-[10px] font-black tracking-widest uppercase">
            AIR VALET TRAVEL © 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
