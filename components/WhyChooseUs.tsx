
import React from 'react';
import { ArrowRight, ShieldCheck, Heart, Map, Sparkles, Star } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="relative bg-white py-32 px-6 overflow-hidden text-zinc-900">
      {/* Background Decorative Blobs/Lines */}
      <div className="absolute top-1/4 right-[-10%] w-[500px] h-[500px] bg-yellow-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-[-10%] w-[400px] h-[400px] bg-cyan-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto">
        {/* Top Header Area */}
        <div className="flex flex-col items-center mb-16 relative">
          <div className="absolute -top-12 left-1/4 animate-bounce hidden md:block">
            <Heart fill="#f43f5e" className="text-rose-500" size={32} />
          </div>
          {/* Main Heading - Preserved as requested */}
          <h2 className="font-serif-premium text-5xl md:text-7xl lg:text-[7vw] xl:text-[8vw] text-zinc-900 leading-[0.85] text-center uppercase tracking-tighter">
            BECAUSE<br />
            <span className="flex items-center justify-center gap-2 md:gap-4">
               WINGING <div className="w-12 h-12 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden border-[3px] md:border-4 border-zinc-900 shadow-xl shrink-0">
                 <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Paris" />
               </div> IT IS
            </span>
            OVERRATED
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
          
          {/* Left Column: Feature 1 & About */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="group relative">
               <div className="w-48 h-48 rounded-full overflow-hidden border-[12px] border-zinc-50 shadow-2xl mb-6 mx-auto lg:mx-0">
                  <img src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Tailored" />
               </div>
               <div className="text-center lg:text-left">
                 <h4 className="font-serif-premium text-3xl text-zinc-900 mb-2 italic">Tailored Itineraries</h4>
                 <p className="text-zinc-500 text-sm font-medium max-w-xs mx-auto lg:mx-0 leading-relaxed">
                   Your life isn’t generic. Your trip shouldn’t be either. We build around your pulse.
                 </p>
               </div>
            </div>

            <div className="mt-24 text-center lg:text-left">
              <div className="flex items-center gap-2 mb-4 justify-center lg:justify-start">
                <span className="font-script text-2xl text-cyan-600">Why this works</span>
                <Sparkles size={20} className="text-yellow-500" />
              </div>
              <h3 className="font-serif-premium text-4xl text-zinc-900 mb-6 uppercase tracking-tighter">About Our Method</h3>
              <p className="text-zinc-600 text-base mb-8 max-w-sm mx-auto lg:mx-0 leading-relaxed">
                Savor the joy of pure, seamless travel made with care and real, local expertise. No guesswork, just great stories.
              </p>
              <button className="bg-[#ff5722] hover:bg-[#e64a19] text-white px-10 py-5 rounded-full font-bold text-[10px] tracking-[0.4em] uppercase transition-all shadow-xl hover:shadow-orange-200 active:scale-95 flex items-center gap-3 mx-auto lg:mx-0">
                 <Star size={16} fill="white" />
                 Book Now
              </button>
            </div>
          </div>

          {/* Center Column: Hero Visuals */}
          <div className="lg:col-span-4 relative flex justify-center items-center">
            <div className="relative z-10 w-full max-w-[400px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#facc15_0%,_transparent_70%)] opacity-20 animate-pulse" />
              <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl border-2 border-zinc-100">
                <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Explorer" />
              </div>
              
              <div className="absolute -left-12 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md px-6 py-4 rounded-full shadow-xl border border-zinc-100 flex items-center gap-3 animate-float-slow hidden xl:flex">
                 <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                   <Map size={16} className="text-white" />
                 </div>
                 <span className="font-bold text-[10px] uppercase tracking-widest text-zinc-900">Exclusive Access</span>
              </div>
              <div className="absolute -right-12 bottom-1/4 bg-white/90 backdrop-blur-md px-6 py-4 rounded-full shadow-xl border border-zinc-100 flex items-center gap-3 animate-float hidden xl:flex">
                 <ShieldCheck size={20} className="text-green-500" />
                 <span className="font-bold text-[10px] uppercase tracking-widest text-zinc-900">Travel Insurance</span>
              </div>
            </div>
            
            <div className="absolute -top-10 -right-4 w-32 h-40 bg-white p-2 shadow-2xl rotate-12 hidden md:block">
               <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=300&auto=format&fit=crop" className="w-full h-full object-cover mb-2" alt="Beach" />
            </div>
          </div>

          {/* Right Column: Feature 2 & Footer Visual */}
          <div className="lg:col-span-4 flex flex-col justify-between items-center lg:items-end">
             <div className="bg-zinc-900 text-white px-6 py-2 rounded-full font-bold text-[9px] tracking-[0.4em] uppercase mb-12">
               Established 2012
             </div>

             <div className="group text-center lg:text-right">
                <div className="relative inline-block mb-8">
                  <div className="w-40 h-40 bg-zinc-50 rounded-2xl overflow-hidden shadow-xl rotate-3 group-hover:rotate-0 transition-all duration-500">
                     <img src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" alt="Experience" />
                  </div>
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#ff5722] rounded-full flex items-center justify-center text-white shadow-lg">
                    <Sparkles size={20} />
                  </div>
                </div>
                <h4 className="font-serif-premium text-3xl text-zinc-900 mb-4 italic leading-none">
                  Unforgettable<br />Experiences
                </h4>
                <p className="text-zinc-500 text-sm font-medium max-w-xs lg:ml-auto leading-relaxed">
                  Photos fade. Stories don’t. We design for the legacy of the journey.
                </p>
                <a href="#" className="inline-flex items-center gap-2 mt-6 font-bold text-[10px] tracking-[0.2em] uppercase text-zinc-900 border-b-2 border-zinc-900 pb-1 hover:text-[#ff5722] hover:border-[#ff5722] transition-all">
                  Meet the adventure <ArrowRight size={14} />
                </a>
             </div>

             {/* Bottom Feature */}
             <div className="mt-20 flex flex-col items-center lg:items-end gap-2 opacity-60 hover:opacity-100 transition-opacity">
               <ShieldCheck size={40} className="text-zinc-900" />
               <span className="font-bold text-[11px] uppercase tracking-[0.3em] text-zinc-900">Peace of Mind</span>
               <p className="text-[10px] text-zinc-500 max-w-[140px] text-center lg:text-right font-medium">
                 Lets you actually enjoy the moment without looking back.
               </p>
             </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(-50%); }
          50% { transform: translateY(calc(-50% - 15px)); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
      `}} />
    </section>
  );
};

export default WhyChooseUs;
