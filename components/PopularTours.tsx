
import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Compass } from 'lucide-react';

interface TourData {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

const TOURS: TourData[] = [
  {
    id: 'europe',
    name: 'Europe',
    description: 'See it properly. Not through a screen. Experience the cobbled streets of Prague and the sun-drenched coasts of Italy.',
    price: '$2,499',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b',
  },
  {
    id: 'croatia',
    name: 'Croatia',
    description: 'Quiet waters. Loud memories. Sail the Adriatic Sea and discover the walled city of Dubrovnik.',
    price: '$1,850',
    image: 'https://images.unsplash.com/photo-1552535045-802f0672074e',
  },
  {
    id: 'botswana',
    name: 'Botswana',
    description: 'Where stories come from. An unfiltered journey through the Okavango Delta and Chobe National Park.',
    price: '$3,200',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801',
  },
];

const PopularTours: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const sectionHeight = rect.height;
        const windowHeight = window.innerHeight;
        
        // Calculate how much of the section has been scrolled
        // We subtract windowHeight to get the range of actual scrollable area
        const scrollDistance = -rect.top;
        const totalScrollable = sectionHeight - windowHeight;
        
        const progress = Math.max(0, Math.min(1, scrollDistance / totalScrollable));
        
        // Map progress (0 to 1) to our 3 indices (0, 1, 2)
        // Using a slight offset (0.1) to prevent flickering at the very start
        let newIndex = 0;
        if (progress > 0.33 && progress <= 0.66) newIndex = 1;
        else if (progress > 0.66) newIndex = 2;
        
        if (newIndex !== activeIndex) {
          setActiveIndex(newIndex);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeIndex]);

  return (
    <section ref={containerRef} className="relative bg-black">
      <div className="flex flex-col lg:flex-row">
        
        {/* Left Side: Sticky Content - Stays in place while right side scrolls */}
        <div className="lg:sticky lg:top-0 lg:h-screen lg:w-1/2 flex flex-col justify-center px-8 md:px-24 py-20 bg-black z-20">
          <div className="space-y-2 mb-12">
            <p className="font-script text-2xl text-cyan-400">Chosen by people who finally went</p>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-tight uppercase">
              Trips People Wish They Took Sooner
            </h2>
          </div>

          <div className="relative h-[500px]">
            {TOURS.map((tour, index) => (
              <div
                key={tour.id} 
                className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${
                  activeIndex === index 
                    ? 'opacity-100 translate-y-0 pointer-events-auto' 
                    : 'opacity-0 translate-y-8 pointer-events-none'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="text-white/20 font-black text-6xl italic leading-none">0{index + 1}</span>
                    <h3 className="text-5xl font-black uppercase tracking-tighter text-white">{tour.name}</h3>
                  </div>
                  <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
                    {tour.description}
                  </p>
                  <div className="flex flex-col pt-4">
                    <span className="text-zinc-600 text-[10px] font-black tracking-[0.3em] uppercase mb-1">Price per person</span>
                    <span className="text-white text-3xl font-bold tracking-tighter">{tour.price} <span className="text-sm font-normal text-zinc-500 uppercase">USD</span></span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-12">
            <button className="group relative flex items-center gap-6 px-12 py-6 bg-white text-black rounded-full font-black text-xs tracking-[0.4em] hover:bg-zinc-200 transition-all uppercase shadow-2xl">
              I’M IN
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white transition-transform group-hover:translate-x-2">
                <ArrowRight size={18} />
              </div>
            </button>
          </div>

          {/* Progress Indicators */}
          <div className="absolute left-8 lg:left-12 top-1/2 -translate-y-1/2 flex flex-col gap-4">
            {TOURS.map((_, i) => (
              <div 
                key={i} 
                className={`w-1 transition-all duration-500 rounded-full ${activeIndex === i ? 'h-12 bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]' : 'h-4 bg-zinc-800'}`} 
              />
            ))}
          </div>
        </div>

        {/* Right Side: Scrollable Images */}
        <div className="lg:w-1/2 bg-black">
          {TOURS.map((tour, index) => (
            <div
              key={tour.id}
              className="h-screen relative overflow-hidden bg-zinc-900"
            >
              <img
                src={`${tour.image}?q=80&w=1400&auto=format&fit=crop`}
                alt={tour.name}
                className="w-full h-full object-cover transition-all duration-[1200ms] ease-out"
                style={{
                   opacity: activeIndex === index ? 1 : 0.4,
                   transform: activeIndex === index ? 'scale(1.05)' : 'scale(1.15)',
                   filter: activeIndex === index ? 'brightness(0.8)' : 'brightness(0.3) blur(2px)'
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
              
              {/* Image specific overlay details for mobile */}
              <div className="absolute bottom-12 left-12 lg:hidden">
                 <h4 className="text-white text-4xl font-black uppercase tracking-tighter">{tour.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background Decorative element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.015] select-none z-0">
        <Compass size={800} strokeWidth={0.5} className="text-white rotate-[15deg]" />
      </div>
    </section>
  );
};

export default PopularTours;
