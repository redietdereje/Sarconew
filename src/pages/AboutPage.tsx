import { useEffect, useState } from 'react';
import { Heart, Handshake, Sprout, Globe } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { SiteContent } from '../types/database';

export function AboutPage() {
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
      <section className="py-16 px-4" style={{ backgroundColor: '#f6f2ed' }}>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: '#4b382a' }}>
            About Sarco Premium
          </h1>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl font-bold mb-6" style={{ color: '#4b382a' }}>
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  {content.about_founder || 'Sarco was founded by Saron Nigussie, whose family roots trace back to Harar, Ethiopia.'}
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="/img-20251218-wa0001.jpg"
                alt="Ethiopian coffee farmers"
                className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>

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
                Our Approach
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                We work directly with farmers and exporters in Ethiopia, building long-term partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4" style={{ backgroundColor: '#f6f2ed' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#4b382a' }}>
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6" style={{ backgroundColor: '#8a9a5b' }}>
                <Heart className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#4b382a' }}>
                Integrity
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We operate with honesty and transparency.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6" style={{ backgroundColor: '#8a9a5b' }}>
                <Handshake className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#4b382a' }}>
                Partnership
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Building lasting relationships.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6" style={{ backgroundColor: '#8a9a5b' }}>
                <Sprout className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#4b382a' }}>
                Sustainability
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Supporting sustainable practices.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6" style={{ backgroundColor: '#8a9a5b' }}>
                <Globe className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#4b382a' }}>
                Community
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Uplifting communities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
