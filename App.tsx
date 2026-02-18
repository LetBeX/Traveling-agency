
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DestinationsSection from './components/DestinationsSection';
import SpecialOffers from './components/SpecialOffers';
import TravelAdvisory from './components/TravelAdvisory';
import PopularTours from './components/PopularTours';
import ContentGrid from './components/ContentGrid';
import InsightSection from './components/InsightSection';
import WhyChooseUs from './components/WhyChooseUs';
import CustomerReviews from './components/CustomerReviews';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import { getCategoryInsight } from './services/geminiService';
import { AIInsight } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch category insights when the active category changes
  useEffect(() => {
    if (activeCategory !== 'ALL' && activeCategory !== 'BLOG' && activeCategory !== 'SHOWS') {
      const fetchInsight = async () => {
        setLoading(true);
        try {
          const data = await getCategoryInsight(activeCategory);
          setInsight(data);
        } catch (error) {
          console.error("Error fetching category insight:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchInsight();
    } else {
      setInsight(null);
    }
  }, [activeCategory]);

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category);
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar 
        onCategorySelect={handleCategorySelect} 
        activeCategory={activeCategory} 
      />
      
      <main className="w-full">
        <Hero category={activeCategory} />
        
        {activeCategory === 'ALL' ? (
          <>
            <DestinationsSection />
            <SpecialOffers />
            <TravelAdvisory />
            <PopularTours />
            <WhyChooseUs />
            <CustomerReviews />
            <BlogSection />
          </>
        ) : (
          <div className="bg-black py-12">
            <InsightSection insight={insight} loading={loading} />
            <ContentGrid filter={activeCategory} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
