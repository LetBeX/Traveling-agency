
import React from 'react';

interface HeroProps {
  category: string;
}

const Hero: React.FC<HeroProps> = ({ category }) => {
  const displayTag = category === 'ALL' ? 'AIR VALET' : category;

  return (
    <div className="relative h-screen w-full flex items-center justify-center bg-black">
      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 max-w-7xl text-center">
        
        {/* Category Pill Tag */}
        <div className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold tracking-[0.4em] px-8 py-2.5 rounded-full mb-12 border border-white/20 uppercase">
          {displayTag}
        </div>
        
        {/* Main Title - Playfair Display for that premium editorial look */}
        <h1 className="font-serif-premium text-5xl md:text-7xl lg:text-[8vw] xl:text-[9vw] text-white leading-[0.95] mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          Last Year You<br />
          <span className="italic">Said Next Year</span>
        </h1>
        
        {/* Subtext - Montserrat */}
        <div className="max-w-2xl mx-auto space-y-6">
          <p className="text-white/60 text-xs md:text-sm font-medium tracking-[0.2em] leading-relaxed uppercase">
            The world is waiting for your story to begin.
          </p>
          <div className="w-12 h-[1px] bg-white/30 mx-auto"></div>
        </div>

      </div>

      {/* Minimal Scroll Indicator - Moved outside the text container to anchor to screen bottom */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40 z-20">
        <span className="text-[9px] tracking-[0.5em] font-bold uppercase text-white">Discover</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;