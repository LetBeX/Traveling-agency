
import React from 'react';
import { Camera, Ticket, ArrowRight } from 'lucide-react';

interface DestinationCardProps {
  image: string;
  name: string;
  className?: string;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ image, name, className }) => (
  <div className={`flex flex-col items-center group cursor-pointer transition-all duration-500 hover:-translate-y-2 ${className}`}>
    <div className="relative w-48 h-64 md:w-56 md:h-72 mb-4 overflow-hidden rounded-[2rem] shadow-xl">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-end justify-center pb-6">
        <button className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          Explore
        </button>
      </div>
    </div>
    <span className="text-zinc-800 font-bold text-sm tracking-tight">{name}</span>
  </div>
);

const DestinationsSection: React.FC = () => {
  return (
    <section className="relative bg-white py-24 px-6 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 opacity-10 -rotate-12 select-none pointer-events-none">
         <Camera size={120} className="text-zinc-400" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-10 rotate-12 select-none pointer-events-none">
         <Ticket size={120} className="text-zinc-400" />
      </div>

      <div className="max-w-[1400px] mx-auto text-center relative z-10">
        {/* Headers */}
        <div className="mb-16">
          <p className="font-script text-2xl text-cyan-500 mb-2">Wonderful place for You</p>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight">Tour Categories</h2>
        </div>

        {/* Floating Icons from Inspiration */}
        <div className="absolute top-0 left-[20%] animate-bounce hidden md:block">
           <div className="bg-green-400 p-2 rounded-lg shadow-lg rotate-12">
             <Camera size={24} className="text-white" />
           </div>
        </div>
        <div className="absolute top-[-20px] right-[25%] animate-pulse hidden md:block">
           <div className="bg-yellow-400 p-2 rounded-lg shadow-lg -rotate-12 flex items-center gap-1">
             <Ticket size={24} className="text-white" />
             <Ticket size={24} className="text-white" />
           </div>
        </div>

        {/* Staggered Grid Layout */}
        <div className="flex flex-wrap justify-center items-end gap-6 md:gap-12 mb-16">
          <DestinationCard 
            image="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=800" 
            name="North America"
            className="md:-translate-y-16"
          />
          <DestinationCard 
            image="https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&q=80&w=800" 
            name="Central America"
            className="md:-translate-y-8"
          />
          <DestinationCard 
            image="https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&q=80&w=800" 
            name="South America"
            className="md:translate-y-4"
          />
          <DestinationCard 
            image="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800" 
            name="Europe"
            className="md:-translate-y-12 hidden lg:flex"
          />
        </div>

        {/* Secondary CTA */}
        <button className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 text-white rounded-full font-bold text-sm tracking-widest hover:bg-zinc-800 transition-all shadow-xl hover:shadow-2xl">
          VIEW ALL DESTINATIONS
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
};

export default DestinationsSection;
