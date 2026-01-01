import { useEffect, useState } from 'react';
import { Coffee, Users, TrendingUp, Award } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { SiteContent } from '../types/database';

export function HomePage() {
  const [content, setContent] = useState<Record<string, string>>({});

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    const { data } = await supabase
      .from('site_content')
      .select('*');

    if (data) {
      const contentMap: Record<string, string> = {};
      (data as SiteContent[]).forEach((item) => {
        contentMap[item.section] = item.content;
      });
      setContent(contentMap);
    }
  };

  return (
    <div className="bg-white">
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/img-20251218-wa0001.jpg"
            alt="Ethiopian coffee farm"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            {content.hero_title || 'Premium Ethiopian Coffee'}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-light">
            {content.hero_subtitle || 'Bridging farmers and roasters with transparent, traceable lots'}
          </p>
          <button
            className="px-8 py-4 text-lg font-medium transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: '#8a9a5b', color: 'white' }}
          >
            Explore Our Coffee
          </button>
        </div>
      </section>

      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#4b382a' }}>
            Our Mission
          </h2>
          <p className="text-2xl font-light" style={{ color: '#8a9a5b' }}>
            {content.mission || 'To Do Good, One Bean at a Time'}
          </p>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg leading-relaxed text-gray-700">
            {content.vision || 'We believe coffee is more than a commodity. We aim to do it right.'}
          </p>
        </div>
      </section>

      <section className="py-20 px-4" style={{ backgroundColor: '#f6f2ed' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16" style={{ color: '#4b382a' }}>
            Why Choose Sarco
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: '#8a9a5b' }}>
                <Coffee className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#4b382a' }}>
                Ethiopian-led Sourcing
              </h3>
              <p className="text-gray-600">Authentic connections from the source</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: '#8a9a5b' }}>
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#4b382a' }}>
                Direct Partnerships
              </h3>
              <p className="text-gray-600">Working directly with farmers and exporters</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: '#8a9a5b' }}>
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#4b382a' }}>
                Transparent & Traceable
              </h3>
              <p className="text-gray-600">Every lot tells a complete story</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: '#8a9a5b' }}>
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#4b382a' }}>
                US-based Inventory
              </h3>
              <p className="text-gray-600">Ready to ship from Portland</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/img-20251218-wa0002.jpg"
                alt="Coffee processing"
                className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6" style={{ color: '#4b382a' }}>
                From Our Farms to Your Roastery
              </h2>
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                Every cup begins in the highlands of Ethiopia, where generations of farmers have
                perfected the art of coffee cultivation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
