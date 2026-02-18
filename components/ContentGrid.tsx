
import React from 'react';
import { MOCK_CONTENT } from '../constants';
import { PlayCircle } from 'lucide-react';

interface ContentGridProps {
  filter: string;
}

const ContentGrid: React.FC<ContentGridProps> = ({ filter }) => {
  const filteredContent = filter === 'ALL' 
    ? MOCK_CONTENT 
    : MOCK_CONTENT.filter(item => item.category === filter);

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
      <div className="flex items-center justify-between mb-10">
        <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tight">
          {filter === 'ALL' ? 'Trending Now' : `Featured in ${filter}`}
        </h3>
        <button className="text-orange-400 font-bold text-sm uppercase tracking-widest hover:text-orange-300 transition-colors">
          View All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredContent.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            <div className="relative aspect-video overflow-hidden rounded-lg mb-4">
              <img 
                src={item.imageUrl} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <PlayCircle className="text-white w-12 h-12" />
              </div>
              <div className="absolute top-2 left-2 bg-orange-600 text-white text-[10px] font-bold px-2 py-1 rounded">
                {item.category}
              </div>
            </div>
            <h4 className="text-white font-bold text-lg mb-2 group-hover:text-orange-400 transition-colors">
              {item.title}
            </h4>
            <p className="text-gray-400 text-sm line-clamp-2">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {filteredContent.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No featured content for this category yet. Check back soon!
        </div>
      )}
    </div>
  );
};

export default ContentGrid;
