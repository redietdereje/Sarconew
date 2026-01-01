import { useEffect, useState } from 'react';
import { LogOut, Save, Package, Edit2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import type { CoffeeLot, SiteContent } from '../types/database';

interface AdminPageProps {
  onNavigate: (page: string) => void;
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<'content' | 'coffee' | 'subscribers'>('content');
  const [content, setContent] = useState<SiteContent[]>([]);
  const [coffeeLots, setCoffeeLots] = useState<CoffeeLot[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingContent, setEditingContent] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    if (!user) {
      onNavigate('login');
      return;
    }
    loadData();
  }, [user, activeTab]);

  const loadData = async () => {
    setLoading(true);
    if (activeTab === 'content') {
      const { data } = await supabase.from('site_content').select('*');
      if (data) setContent(data as SiteContent[]);
    } else if (activeTab === 'coffee') {
      const { data } = await supabase.from('coffee_lots').select('*').order('display_order');
      if (data) setCoffeeLots(data as CoffeeLot[]);
    } else if (activeTab === 'subscribers') {
      const { data } = await supabase.from('newsletter_subscribers').select('*');
      if (data) setSubscribers(data);
    }
    setLoading(false);
  };

  const handleSaveContent = async (section: string) => {
    await supabase
      .from('site_content')
      .update({ content: editValue, updated_by: user?.id })
      .eq('section', section);

    setEditingContent(null);
    loadData();
  };

  const handleEditContent = (item: SiteContent) => {
    setEditingContent(item.section);
    setEditValue(item.content);
  };

  const handleLogout = async () => {
    await signOut();
    onNavigate('home');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold" style={{ color: '#4b382a' }}>
              Content Management System
            </h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-md text-white transition-colors"
              style={{ backgroundColor: '#4b382a' }}
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('content')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'content'
                  ? 'border-[#8a9a5b] text-[#4b382a]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Site Content
            </button>
            <button
              onClick={() => setActiveTab('coffee')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'coffee'
                  ? 'border-[#8a9a5b] text-[#4b382a]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Coffee Lots
            </button>
            <button
              onClick={() => setActiveTab('subscribers')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'subscribers'
                  ? 'border-[#8a9a5b] text-[#4b382a]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Newsletter Subscribers
            </button>
          </nav>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <>
            {activeTab === 'content' && (
              <div className="space-y-4">
                {content.map((item) => (
                  <div key={item.id} className="bg-white rounded-lg shadow p-6 border border-gray-200">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold" style={{ color: '#4b382a' }}>
                        {item.section.replace(/_/g, ' ').toUpperCase()}
                      </h3>
                      {editingContent !== item.section && (
                        <button
                          onClick={() => handleEditContent(item)}
                          className="flex items-center gap-1 px-3 py-1 text-sm rounded-md text-white"
                          style={{ backgroundColor: '#8a9a5b' }}
                        >
                          <Edit2 size={14} />
                          Edit
                        </button>
                      )}
                    </div>
                    {editingContent === item.section ? (
                      <div>
                        <textarea
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-opacity-50 mb-4"
                          rows={4}
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSaveContent(item.section)}
                            className="flex items-center gap-1 px-4 py-2 rounded-md text-white"
                            style={{ backgroundColor: '#8a9a5b' }}
                          >
                            <Save size={16} />
                            Save
                          </button>
                          <button
                            onClick={() => setEditingContent(null)}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-700 whitespace-pre-wrap">{item.content}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'coffee' && (
              <div className="space-y-4">
                {coffeeLots.map((lot) => (
                  <div key={lot.id} className="bg-white rounded-lg shadow p-6 border border-gray-200">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Package size={24} style={{ color: '#8a9a5b' }} />
                          <h3 className="text-xl font-bold" style={{ color: '#4b382a' }}>
                            {lot.name}
                          </h3>
                          <span className="text-sm text-gray-500">Lot #{lot.lot_id}</span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                          <div>
                            <span className="text-sm text-gray-500">Region:</span>
                            <p className="font-medium">{lot.region}</p>
                          </div>
                          <div>
                            <span className="text-sm text-gray-500">Processing:</span>
                            <p className="font-medium">{lot.processing}</p>
                          </div>
                          <div>
                            <span className="text-sm text-gray-500">Price/lb:</span>
                            <p className="font-medium">${lot.price_per_lb.toFixed(2)}</p>
                          </div>
                          <div>
                            <span className="text-sm text-gray-500">Inventory:</span>
                            <p className="font-medium">{lot.inventory_bags} bags</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'subscribers' && (
              <div className="bg-white rounded-lg shadow border border-gray-200">
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-4" style={{ color: '#4b382a' }}>
                    Total Subscribers: {subscribers.length}
                  </h3>
                  <div className="space-y-2">
                    {subscribers.map((sub) => (
                      <div key={sub.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                        <span className="text-gray-700">{sub.email}</span>
                        <span className="text-sm text-gray-500">
                          {new Date(sub.subscribed_at).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
