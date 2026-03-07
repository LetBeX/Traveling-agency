
import React, { useState } from 'react';
import { ArrowRight, Plus, ArrowUpRight } from 'lucide-react';

interface BlogPost {
  id: number;
  category: string;
  date: string;
  title: string;
  description: string;
  image: string;
  color: string;
  type: 'image' | 'text' | 'hero';
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 0,
    category: 'Travel',
    date: 'Sep 06, 2022',
    title: 'Best All-Inclusive Mexico → Why “someday” usually means never.',
    description: 'Get to your dream now destinations with Travel Pro. Experience the vibrant culture and pristine beaches of Mexico.',
    image: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&q=80&w=1200',
    color: 'bg-[#cedede]',
    type: 'hero'
  },
  {
    id: 1,
    category: 'Comparison',
    date: 'Oct 12, 2024',
    title: 'Mexico vs. Caribbean: Choose the one future you won’t regret.',
    description: 'Real talk in a corporate world. Deciding where your soul needs to be next.',
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=1200',
    color: 'bg-[#bcd3d3]',
    type: 'text'
  },
  {
    id: 2,
    category: 'Lifestyle',
    date: 'Nov 05, 2024',
    title: 'Meaningful Travel: The antidote to routine.',
    description: 'Break free from the mundane. Find yourself in places you never expected to be.',
    image: 'https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&q=80&w=800',
    color: 'bg-[#e2e8f0]',
    type: 'image'
  }
];

const BlogSection: React.FC = () => {
  const [activeId, setActiveId] = useState(0);

  return (
    <section className="relative bg-white py-32 px-6 md:px-16 overflow-hidden z-[60]">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="font-script text-3xl text-cyan-600 mb-4">For when doubt creeps in</p>
            <h2 className="text-5xl md:text-7xl font-bold text-zinc-900 tracking-tighter leading-none uppercase">
              Read This Before You <br />
              <span className="italic">Talk Yourself Out of It</span>
            </h2>
          </div>
          <button className="flex items-center gap-2 text-zinc-400 font-bold text-xs tracking-widest uppercase hover:text-zinc-900 transition-colors pb-2">
            See all posts <ArrowRight size={14} />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[700px]">
          {BLOG_POSTS.map((post) => {
            const isActive = activeId === post.id;
            
            return (
              <div 
                key={post.id}
                onMouseEnter={() => setActiveId(post.id)}
                className={`relative rounded-[3rem] overflow-hidden transition-all duration-700 ease-in-out cursor-pointer group shadow-xl min-h-[400px] lg:min-h-0 ${
                  isActive ? 'flex-[2.5]' : 'flex-1'
                } ${isActive ? 'z-10' : 'z-0'}`}
              >
                {/* Background Image Container - Always visible now */}
                <div className="absolute inset-0 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className={`w-full h-full object-cover transition-all duration-1000 ${
                      isActive ? 'scale-105 brightness-90' : 'scale-110 blur-[2px] opacity-70 brightness-75'
                    }`}
                  />
                  {/* Subtle color tint based on the post's defined color */}
                  <div className={`absolute inset-0 opacity-20 ${post.color}`} />
                  {!isActive && <div className="absolute inset-0 bg-black/10" />}
                </div>

                <div className={`relative h-full w-full p-10 flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                   <div className="flex gap-3 mb-auto">
                    <div className="bg-white px-4 py-1.5 rounded-full text-[10px] font-bold text-zinc-900 uppercase tracking-wider shadow-sm">
                      {post.date}
                    </div>
                    <div className="bg-white/40 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-white uppercase tracking-wider border border-white/20">
                      • {post.category}
                    </div>
                  </div>

                  <div className="absolute inset-x-4 bottom-4 md:inset-x-auto md:bottom-auto md:top-1/2 md:left-1/2 w-auto md:w-full md:max-w-md bg-white p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl transform transition-transform duration-700 delay-100 translate-x-0 md:-translate-x-[25%] md:-translate-y-1/2">
                    <div className="flex items-center gap-2 mb-3 md:mb-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-400"></div>
                      <span className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.3em]">{post.category}</span>
                    </div>
                    <h3 className="font-serif-premium text-2xl sm:text-3xl md:text-5xl text-zinc-900 leading-tight tracking-tighter mb-6 md:mb-8">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-2">
                       <button className="text-cyan-600 font-black text-xs tracking-[0.3em] uppercase border-b-2 border-cyan-100 pb-1 hover:border-cyan-600 transition-all">
                        Read More
                       </button>
                    </div>
                  </div>

                  <div className="mt-auto flex justify-end">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-zinc-900 shadow-xl transition-all duration-300 hover:bg-cyan-500 hover:text-white">
                      <ArrowUpRight size={28} />
                    </div>
                  </div>
                </div>

                {/* Visible content for inactive state */}
                {!isActive && (
                  <div className="absolute inset-0 p-10 flex flex-col justify-between transition-opacity duration-500">
                    <div className="flex items-center justify-between">
                      <div className="bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-black text-zinc-900 uppercase tracking-widest shadow-sm">
                        {post.date}
                      </div>
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-zinc-900 shadow-sm">
                        <Plus size={18} />
                      </div>
                    </div>
                    <div className="space-y-4 bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                      <p className="text-white text-[11px] font-bold tracking-widest uppercase">{post.category}</p>
                      <h4 className="font-serif-premium text-2xl text-white leading-[1.1] tracking-tight line-clamp-2">
                        {post.title}
                      </h4>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
