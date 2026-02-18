
import React from 'react';
import { Percent, ArrowRight } from 'lucide-react';

interface OfferCardProps {
  image: string;
  title: string;
  description: string;
  discount: string;
  validDate: string;
}

const OfferCard: React.FC<OfferCardProps> = ({ image, title, description, discount, validDate }) => (
  <div className="group relative w-full md:w-[380px] h-[240px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.02] bg-zinc-800">
    {/* Background Image - Verified Unsplash Source */}
    <img 
      src={`${image}?auto=format&fit=crop&q=80&w=800`} 
      alt={title} 
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
      onError={(e) => {
        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800";
      }}
    />
    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
    
    {/* Top Badges */}
    <div className="absolute top-4 left-4">
      <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center text-white shadow-lg">
        <Percent size={18} />
      </div>
    </div>
    <div className="absolute top-4 right-4">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-lg text-[9px] text-white/90 font-bold tracking-wider">
        Valid on {validDate}
      </div>
    </div>

    {/* Content */}
    <div className="absolute bottom-6 left-6 right-6">
      <h4 className="text-white font-bold text-lg leading-tight mb-1">{title}</h4>
      <p className="text-white/70 text-[10px] leading-relaxed mb-3 line-clamp-2 max-w-[240px]">
        {description}
      </p>
      <div className="flex items-end gap-1">
        <span className="text-white font-black text-4xl leading-none">{discount}</span>
        <span className="text-white/50 text-[10px] font-bold mb-1 uppercase tracking-tight">*with Terms and Conditions</span>
      </div>
    </div>
  </div>
);

const SpecialOffers: React.FC = () => {
  return (
    <section className="relative bg-black py-32 px-6 overflow-hidden">
      {/* Animated Airplane Trail Decoration */}
      <div className="absolute top-10 left-[-5%] w-full pointer-events-none opacity-40">
        <svg width="100%" height="120" viewBox="0 0 1400 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M0 80C100 80 200 20 400 20C600 20 800 100 1000 100C1200 100 1400 40 1600 40" 
            stroke="white" 
            strokeWidth="1.5" 
            strokeDasharray="6 6" 
            className="animate-[dash_30s_linear_infinite]"
          />
          <path d="M15.5 10.5L25 5L15.5 0V4L0 5L15.5 6V10.5Z" fill="#0EA5E9" className="animate-[move-plane_30s_linear_infinite]">
            <animateMotion 
              path="M0 80C100 80 200 20 400 20C600 20 800 100 1000 100C1200 100 1400 40 1600 40" 
              dur="30s" 
              repeatCount="indefinite" 
              rotate="auto" 
            />
          </path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="mb-20">
          <p className="font-script text-3xl text-cyan-400 mb-2">If not now, when?</p>
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">Moments Priced to Move You</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-20">
          <OfferCard 
            image="https://images.unsplash.com/photo-1512813195386-6cf811ad3542"
            title="Mexico Flash Deals"
            description="Sun, silence, and a reason to stop checking emails."
            discount="15%"
            validDate="20Jan - 27 Jan 2025"
          />
          <OfferCard 
            image="https://images.unsplash.com/photo-1436491865332-7a61a109c0f3"
            title="Flight Deals"
            description="The world isn’t expensive. Waiting is."
            discount="25%"
            validDate="20Jan - 27 Jan 2025"
          />
          <OfferCard 
            image="https://images.unsplash.com/photo-1582719508461-905c673771fd"
            title="Stay & Fly"
            description="One decision. Everything handled."
            discount="35%"
            validDate="20Jan - 27 Jan 2025"
          />
        </div>

        <button className="group relative inline-flex items-center gap-4 px-12 py-5 bg-white text-black rounded-full font-bold text-xs tracking-[0.3em] hover:bg-zinc-100 transition-all shadow-2xl uppercase">
          TAKE THE HINT
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes dash {
          to { stroke-dashoffset: -200; }
        }
      `}} />
    </section>
  );
};

export default SpecialOffers;
