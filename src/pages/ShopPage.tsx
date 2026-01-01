import { useEffect, useState } from 'react';
import { MapPin, Package, Award, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { CoffeeLot } from '../types/database';

export function ShopPage() {
  const [coffeeLots, setCoffeeLots] = useState<CoffeeLot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCoffeeLots();
  }, []);

  const loadCoffeeLots = async () => {
    const { data } = await supabase
      .from('coffee_lots')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (data) {
      setCoffeeLots(data as CoffeeLot[]);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div style={{ color: '#4b382a' }}>Loading...</div></div>;
  }

  return (
    <div className="bg-white">
      <section className="py-16 px-4" style={{ backgroundColor: '#f6f2ed' }}>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: '#4b382a' }}>
            Our Coffee Lots
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Discover our carefully curated selection of premium Ethiopian coffee.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coffeeLots.map((lot) => (
              <div
                key={lot.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200"
              >
                <div className="h-48 overflow-hidden" style={{ backgroundColor: '#d9c7b0' }}>
                  {lot.image_url ? (
                    <img
                      src={lot.image_url}
                      alt={lot.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package size={64} style={{ color: '#4b382a' }} />
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1" style={{ color: '#4b382a' }}>
                        {lot.name}
                      </h3>
                      <p className="text-sm text-gray-500">Lot #{lot.lot_id}</p>
                    </div>
                    {lot.score && (
                      <div className="flex items-center gap-1 px-3 py-1 rounded-full" style={{ backgroundColor: '#8a9a5b', color: 'white' }}>
                        <Star size={14} fill="currentColor" />
                        <span className="text-sm font-semibold">{lot.score}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={16} style={{ color: '#8a9a5b' }} />
                      <span>{lot.region}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Award size={16} style={{ color: '#8a9a5b' }} />
                      <span>{lot.grade} • {lot.processing}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Package size={16} style={{ color: '#8a9a5b' }} />
                      <span>{lot.inventory_bags} bags available</span>
                    </div>
                  </div>

                  {lot.notes && (
                    <div className="mb-4">
                      <p className="text-sm font-semibold mb-1" style={{ color: '#4b382a' }}>
                        Tasting Notes:
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {lot.notes}
                      </p>
                    </div>
                  )}

                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-2xl font-bold" style={{ color: '#4b382a' }}>
                          ${lot.price_per_lb.toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">per pound</p>
                      </div>
                      <button
                        className="px-6 py-2 rounded-md font-medium transition-colors duration-300"
                        style={{ backgroundColor: '#8a9a5b', color: 'white' }}
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
