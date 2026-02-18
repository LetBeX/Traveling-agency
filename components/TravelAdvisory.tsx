
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface AdvisoryCardProps {
  category: 'IMPORTANT' | 'NEWS' | 'ADVISORY';
  title: string;
  date: string;
  image: string;
  className?: string;
}

const AdvisoryCard: React.FC<AdvisoryCardProps> = ({ category, title, date, image, className }) => (
  <div className={`group flex flex-col bg-white rounded-3xl overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${className}`}>
    <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?q=80&w=800&auto=format&fit=crop";
        }}
      />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
        <span className="text-[9px] font-black tracking-widest text-zinc-900 uppercase">{category}</span>
      </div>
    </div>
    <div className="p-6 flex flex-col flex-1">
      <span className="text-[10px] text-zinc-400 font-bold mb-2 uppercase tracking-widest">{date}</span>
      <h4 className="text-zinc-900 font-bold text-lg leading-snug mb-4 flex-1">
        {title}
      </h4>
      <a href="#" className="inline-flex items-center gap-2 text-[10px] font-black text-cyan-600 tracking-[0.2em] uppercase hover:text-cyan-700 transition-colors">
        Read More <ArrowUpRight size={14} />
      </a>
    </div>
  </div>
);

const TravelAdvisory: React.FC = () => {
  return (
    <section className="relative bg-[#f8f9fa] py-32 px-6 overflow-hidden">
      {/* Visual Header Decoration (Faint Background Text) */}
      <div className="absolute top-40 right-[-5%] text-[15rem] font-black text-black/[0.02] pointer-events-none select-none italic leading-none">
        Discovery
      </div>

      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          {/* Text Content Area */}
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <p className="font-script text-3xl text-cyan-500">Travel smarter</p>
              <h2 className="text-5xl md:text-6xl font-bold text-zinc-900 tracking-tight leading-[1.1]">
                Before You Go,<br />Know This
              </h2>
            </div>
            
            <p className="text-zinc-500 text-lg leading-relaxed max-w-md">
              Rules change. Routes shift. We keep you ahead so nothing stops you once you decide to leave.
            </p>

            <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-10 py-4 rounded-full font-black text-xs tracking-[0.3em] uppercase transition-all shadow-xl hover:shadow-yellow-400/20 active:scale-95">
              Read More
            </button>
          </div>

          {/* Staggered Image Collage */}
          <div className="lg:col-span-7 relative h-[500px] order-1 lg:order-2">
            <div className="absolute top-0 right-0 w-2/3 h-full rounded-[2.5rem] overflow-hidden shadow-2xl rotate-2 z-10 border-8 border-white">
               <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Traveler" />
            </div>
            <div className="absolute top-12 left-0 w-1/3 aspect-square rounded-3xl overflow-hidden shadow-2xl -rotate-6 z-20 border-4 border-white">
               <img src="https://images.unsplash.com/photo-1506466010722-395aa2bef877?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Advisory" />
            </div>
            <div className="absolute bottom-4 left-1/4 w-1/2 aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl rotate-3 z-30 border-4 border-white">
               <img src="https://images.unsplash.com/photo-1444723121867-7a241cacace9?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Airport" />
            </div>
          </div>
        </div>

        {/* The 3 Advisory Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-40">
          <AdvisoryCard 
            category="IMPORTANT"
            title="Important Travel Advisory – Digital Arrival Card for India"
            date="Jan 15, 2025"
            image="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop"
          />
          <AdvisoryCard 
            category="NEWS"
            title="News Travel Advisory – Amritsar Airport Delays and Upgrades"
            date="Jan 12, 2025"
            image="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=800&auto=format&fit=crop"
          />
          <AdvisoryCard 
            category="ADVISORY"
            title="Air Valet Transit Trip – Simplified Boarding for Global Routes"
            date="Jan 08, 2025"
            image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop"
          />
        </div>

        {/* Footer of section */}
        <div className="mt-24 pt-16 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="text-center md:text-left">
              <h3 className="text-zinc-900 font-bold text-2xl">Ready to start your journey?</h3>
              <p className="text-zinc-400 text-sm mt-1">Don't let these moments pass you by.</p>
           </div>
           <button className="group flex items-center gap-3 text-zinc-900 font-black tracking-[0.3em] uppercase text-xs">
              Take the Hint
              <div className="w-12 h-12 rounded-full bg-zinc-900 text-white flex items-center justify-center group-hover:bg-cyan-600 transition-all">
                 <ArrowUpRight size={18} />
              </div>
           </button>
        </div>
      </div>
    </section>
  );
};

export default TravelAdvisory;
