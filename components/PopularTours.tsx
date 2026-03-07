
import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
  const leftPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: leftPanelRef.current,
        onUpdate: (self) => {
          const progress = self.progress;
          let newIndex = 0;
          if (progress > 0.33 && progress <= 0.66) newIndex = 1;
          else if (progress > 0.66) newIndex = 2;
          
          if (newIndex !== activeIndex) {
            setActiveIndex(newIndex);
          }
        }
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <section ref={containerRef} className="relative bg-black">
      {/* Mobile Stacked Layout */}
      <div className="lg:hidden flex flex-col py-20 px-6 relative z-10">
        <div className="space-y-2 mb-12">
          <p className="font-script text-2xl text-cyan-400">Chosen by people who finally went</p>
          <h2 className="text-4xl font-bold text-white tracking-tighter leading-tight uppercase">
            Trips People Wish They Took Sooner
          </h2>
        </div>
        
        <div className="flex flex-col gap-20">
          {TOURS.map((tour, index) => (
            <div key={tour.id} className="flex flex-col gap-8">
              <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
                <img
                  src={`${tour.image}?q=80&w=800&auto=format&fit=crop`}
                  alt={tour.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-white/40 font-black text-5xl italic leading-none shadow-black drop-shadow-lg">0{index + 1}</span>
                    <h3 className="text-4xl font-black uppercase tracking-tighter text-white drop-shadow-lg">{tour.name}</h3>
                  </div>
                </div>
              </div>
              <p className="text-zinc-400 text-lg leading-relaxed">
                {tour.description}
              </p>
              <div className="flex flex-col">
                <span className="text-zinc-600 text-[10px] font-black tracking-[0.3em] uppercase mb-1">Price per person</span>
                <span className="text-white text-3xl font-bold tracking-tighter">{tour.price} <span className="text-sm font-normal text-zinc-500 uppercase">USD</span></span>
              </div>
              <button className="group relative inline-flex items-center justify-center gap-6 px-10 py-5 bg-white text-black rounded-[2rem] font-bold text-xs tracking-[0.4em] hover:bg-zinc-200 transition-all uppercase self-start mt-2">
                I’M IN <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Sticky Layout */}
      <div className="hidden lg:flex flex-row relative w-full bg-black">
        
        {/* Left Side: GSAP Pinned Container Wrapper */}
        <div className="w-1/2 relative bg-black">
          {/* Inner pinned content */}
          <div ref={leftPanelRef} className="h-screen flex flex-col justify-center px-10 xl:px-24 bg-black z-20 overflow-hidden">
            
            <div className="w-full max-w-lg mx-auto lg:ml-8 xl:ml-20">
              <div className="mb-10 lg:mb-14">
                <p className="font-script text-2xl lg:text-3xl text-cyan-400 mb-3">Chosen by people who finally went</p>
                <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white tracking-tighter leading-[1.05] uppercase cursor-default">
                  Trips People<br/>Wish They Took<br/>Sooner
                </h2>
              </div>

              <div className="relative h-[300px] lg:h-[350px]">
                {TOURS.map((tour, index) => (
                  <div
                    key={tour.id} 
                    className={`absolute inset-0 flex flex-col transition-all duration-700 ease-in-out transform ${
                      activeIndex === index 
                        ? 'opacity-100 translate-y-0 pointer-events-auto' 
                        : 'opacity-0 translate-y-8 pointer-events-none'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 mb-4 lg:mb-6">
                      <span className="text-zinc-600 font-black text-5xl lg:text-6xl italic leading-none tracking-tighter">0{index + 1}</span>
                      <h3 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white">{tour.name}</h3>
                    </div>
                    <p className="text-zinc-400 text-sm lg:text-base xl:text-lg leading-relaxed max-w-sm mb-8 lg:mb-10">
                      {tour.description}
                    </p>
                    
                    <div className="flex flex-col mb-6 lg:mb-8">
                      <span className="text-zinc-600 text-[9px] lg:text-[10px] font-black tracking-[0.4em] uppercase mb-1 lg:mb-2">Price per person</span>
                      <div className="flex items-baseline gap-2">
                         <span className="text-white text-3xl xl:text-4xl font-bold tracking-tighter">{tour.price}</span>
                         <span className="text-zinc-500 text-xs font-bold uppercase">{tour.price.includes('USD') ? '' : 'USD'}</span>
                      </div>
                    </div>

                    <div>
                      <button className="group relative inline-flex items-center gap-4 lg:gap-6 px-8 py-4 lg:px-10 lg:py-5 bg-white text-black rounded-full font-black text-xs tracking-[0.4em] hover:bg-zinc-200 transition-all uppercase shadow-2xl">
                        I’M IN
                        <div className="w-8 h-8 lg:w-10 lg:h-10 bg-black rounded-full flex items-center justify-center text-white transition-transform group-hover:translate-x-2">
                          <ArrowRight size={14} />
                        </div>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Indicators */}
            <div className="absolute left-4 lg:left-8 xl:left-12 top-1/2 -translate-y-1/2 flex flex-col gap-3 lg:gap-4">
              {TOURS.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-1 transition-all duration-500 rounded-full ${activeIndex === i ? 'h-8 lg:h-12 bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]' : 'h-3 lg:h-4 bg-zinc-800'}`} 
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Scrollable Images */}
        <div className="w-1/2 bg-black">
          {TOURS.map((tour, index) => (
            <div
              key={`desktop-${tour.id}`}
              className="h-screen relative overflow-hidden bg-zinc-900"
            >
              <img
                src={`${tour.image}?q=80&w=1400&auto=format&fit=crop`}
                alt={tour.name}
                className="w-full h-full object-cover transition-all duration-[1200ms] ease-out origin-center"
                style={{
                   opacity: activeIndex === index ? 1 : 0.4,
                   transform: activeIndex === index ? 'scale(1.02)' : 'scale(1.15)',
                   filter: activeIndex === index ? 'brightness(0.9) blur(0px)' : 'brightness(0.3) blur(4px)'
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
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
