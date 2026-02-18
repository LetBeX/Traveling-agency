
import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, Quote } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  source: string;
  content: string;
  color: string;
  textColor: string;
  avatar: string;
  rotation: number;
  baseAngle: number; // Angle for the bloom direction
  distance: number;  // Max distance for the bloom
  speed: number;
}

const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Sara Graptek',
    source: 'Yelp Review',
    content: 'Great staff, always smiling and helpful. The trip planning was incredibly knowledgeable in their field. Great service.',
    color: 'bg-[#f0f9e8]',
    textColor: 'text-[#2d6a4f]',
    avatar: 'https://i.pravatar.cc/150?u=sara',
    rotation: -12,
    baseAngle: 210, // Bottom-left
    distance: 650,
    speed: 1.2,
  },
  {
    id: '2',
    name: 'Jonah Kapman',
    source: 'Instagram Review',
    content: 'Just the adventure I needed for a mid-life reset. I was dealing with burnout. Finally got me feeling good like I used to.',
    color: 'bg-[#e0f2f1]',
    textColor: 'text-[#004d40]',
    avatar: 'https://i.pravatar.cc/150?u=jonah',
    rotation: 15,
    baseAngle: 330, // Bottom-right
    distance: 700,
    speed: 1.1,
  },
  {
    id: '3',
    name: 'Isa Lee',
    source: 'Google Review',
    content: 'Plenty of good things to say about this office and wonderful team! Emily assisted me at every step and was very kind and understanding.',
    color: 'bg-[#fff0eb]',
    textColor: 'text-[#9a3412]',
    avatar: 'https://i.pravatar.cc/150?u=isa',
    rotation: -5,
    baseAngle: 90, // Top
    distance: 550,
    speed: 1.4,
  },
  {
    id: '4',
    name: 'Marcus Chen',
    source: 'TripAdvisor',
    content: 'Was such a pleasant experience! Had my faith in solo travel restored in 3 months after 2 years of sitting at home.',
    color: 'bg-[#e8eaf6]',
    textColor: 'text-[#1a237e]',
    avatar: 'https://i.pravatar.cc/150?u=marcus',
    rotation: 8,
    baseAngle: 45, // Top-right
    distance: 750,
    speed: 1.3,
  },
  {
    id: '5',
    name: 'Elena Rossi',
    source: 'Facebook Review',
    content: 'The guides were exceptional. Not just showing us places, but telling us the soul of the city. Exceptional standard.',
    color: 'bg-[#fce4ec]',
    textColor: 'text-[#880e4f]',
    avatar: 'https://i.pravatar.cc/150?u=elena',
    rotation: -15,
    baseAngle: 150, // Top-left
    distance: 680,
    speed: 0.9,
  },
  {
    id: '6',
    name: "Liam O'Shea",
    source: 'TripAdvisor',
    content: "I've been a traveler for 20 years, and this was the first time I felt like a guest of the planet, not just a tourist.",
    color: 'bg-[#e0f7fa]',
    textColor: 'text-[#006064]',
    avatar: 'https://i.pravatar.cc/150?u=liam',
    rotation: 20,
    baseAngle: 270, // Bottom
    distance: 620,
    speed: 1.5,
  },
  {
    id: '7',
    name: 'Chloe Tan',
    source: 'Google Review',
    content: "The attention to detail is staggering. They knew my favorite coffee and had it ready at the trailhead. Gold standard.",
    color: 'bg-[#f3e5f5]',
    textColor: 'text-[#4a148c]',
    avatar: 'https://i.pravatar.cc/150?u=chloe',
    rotation: -20,
    baseAngle: 10, // Right
    distance: 720,
    speed: 1.25,
  },
  {
    id: '8',
    name: 'David Miller',
    source: 'Yelp Review',
    content: "My kids actually put their phones down. For three whole days. If that's not magic, I don't know what is. Botswana changed us.",
    color: 'bg-[#fffde7]',
    textColor: 'text-[#827717]',
    avatar: 'https://i.pravatar.cc/150?u=david',
    rotation: 6,
    baseAngle: 190, // Left-ish
    distance: 780,
    speed: 1.0,
  },
  {
    id: '9',
    name: 'Sarah Jenkins',
    source: 'Instagram',
    content: "The hidden cafes in Tokyo they found for us... I felt like I was in a Haruki Murakami novel. Pure atmosphere.",
    color: 'bg-[#ffebee]',
    textColor: 'text-[#b71c1c]',
    avatar: 'https://i.pravatar.cc/150?u=sarahj',
    rotation: -25,
    baseAngle: 100, // Top-ish
    distance: 660,
    speed: 1.6,
  },
  {
    id: '10',
    name: 'Omar Hassan',
    source: 'Facebook',
    content: "A journey of a thousand miles begins with one click here. Best decision of my life to see the Swiss Alps with this crew.",
    color: 'bg-[#f1f8e9]',
    textColor: 'text-[#33691e]',
    avatar: 'https://i.pravatar.cc/150?u=omar',
    rotation: 12,
    baseAngle: 250, // Bottom-left-ish
    distance: 730,
    speed: 1.15,
  }
];

const CustomerReviews: React.FC = () => {
  const [bloomProgress, setBloomProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const sectionHeight = rect.height;
        const viewportHeight = window.innerHeight;
        
        // Calculate progress based on how much of the section has been scrolled
        const scrollStart = rect.top;
        const progress = Math.max(0, Math.min(1, -scrollStart / (sectionHeight - viewportHeight)));
        
        setBloomProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Map progress for the text reveal (starts much sooner: at 5% progress)
  const textOpacity = Math.max(0, Math.min(1, (bloomProgress - 0.05) * 3));
  const textScale = 0.8 + (textOpacity * 0.2);
  const textTranslate = 100 * (1 - textOpacity);

  return (
    <section 
      ref={sectionRef}
      className="relative bg-black h-[250vh] -mt-64 z-50 overflow-visible"
    >
      {/* Sticky container for the animation - Removed overflow-hidden to allow blooming cards to paint outside bounds */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center">
        
        {/* Content Header - Revealing from BEHIND the cards layer */}
        <div 
          className="max-w-[1400px] mx-auto px-6 text-center z-10 pointer-events-none transition-all duration-300"
          style={{
            opacity: textOpacity,
            transform: `scale(${textScale}) translateY(${textTranslate}px)`,
          }}
        >
          <p className="font-script text-4xl text-cyan-400 mb-6 drop-shadow-lg">Real people. Real departures.</p>
          <h2 className="font-serif-premium text-6xl md:text-9xl text-white mb-8 leading-[0.9] uppercase tracking-tighter">
            They Almost Didn’t<br />
            <span className="italic">Go Either</span>
          </h2>
          <p className="text-zinc-400 text-xl md:text-2xl font-medium max-w-3xl mx-auto mb-12">
            Until they did. And now they don’t stop talking about it.
          </p>
          <button className="group pointer-events-auto inline-flex items-center gap-6 px-12 py-6 bg-white text-black rounded-full font-black text-xs tracking-[0.4em] uppercase transition-all hover:bg-zinc-200 shadow-2xl active:scale-95">
            See Their Stories
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
          </button>
        </div>

        {/* Bloom Cards Layer - Positioned ABOVE the text to allow reveal from behind */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {REVIEWS.map((review) => {
            // Convert angle to radians
            const rad = (review.baseAngle * Math.PI) / 180;
            
            // Bloom logic: 
            // Using a power less than 1 (0.7) makes the bloom start MUCH faster/earlier in the scroll
            const bloomDistanceFactor = Math.pow(bloomProgress, 0.7);
            const currentDistance = review.distance * bloomDistanceFactor;
            
            const tx = Math.cos(rad) * currentDistance;
            const ty = Math.sin(rad) * currentDistance;
            
            // Cards scale up from center
            const scale = 0.5 + (bloomProgress * 0.5); 
            
            // Cards are visible immediately and spread as user scrolls
            const opacity = bloomProgress === 0 ? 0 : Math.min(1, bloomProgress * 10);

            return (
              <div
                key={review.id}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] md:w-[360px] p-6 md:p-10 rounded-[2.5rem] shadow-2xl transition-all duration-75 pointer-events-auto ${review.color}`}
                style={{
                  transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) rotate(${review.rotation}deg) scale(${scale})`,
                  opacity: opacity,
                  zIndex: 100,
                }}
              >
                <div className="mb-4">
                  <Quote size={40} className={`${review.textColor} opacity-30`} />
                </div>
                
                <p className={`font-serif-premium text-lg md:text-xl mb-8 leading-tight tracking-tight ${review.textColor}`}>
                  {review.content}
                </p>
                
                <div className="flex items-center gap-4 mt-auto border-t pt-6 border-black/5">
                  <div className="relative">
                    <img 
                      src={review.avatar} 
                      alt={review.name} 
                      className="w-10 h-10 rounded-full border-2 border-white/50 shadow-md"
                    />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className={`font-bold text-sm tracking-tight leading-none mb-1 ${review.textColor}`}>{review.name}</span>
                    <span className={`text-[9px] uppercase tracking-[0.2em] font-black opacity-40 ${review.textColor}`}>
                      {review.source}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Atmospheric Glow */}
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-1000 z-0"
          style={{ opacity: bloomProgress * 0.6 }}
        >
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[180px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[180px]" />
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
