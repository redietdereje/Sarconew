import { useState } from 'react';
import { Menu, X, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'about', label: 'About' },
    { id: 'newsletter', label: 'Newsletter' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <img src="/logo.jpg" alt="Sarco Premium" className="h-12 w-12 object-contain" />
            <div className="ml-3">
              <div className="text-xl font-bold" style={{ color: '#4b382a' }}>SARCO PREMIUM</div>
              <div className="text-xs tracking-wider" style={{ color: '#8a9a5b' }}>ETHIOPIAN COFFEE</div>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  currentPage === item.id
                    ? 'text-[#4b382a] border-b-2 border-[#8a9a5b]'
                    : 'text-gray-600 hover:text-[#4b382a]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => onNavigate(user ? 'admin' : 'login')}
              className="text-sm font-medium text-gray-600 hover:text-[#4b382a] transition-colors flex items-center gap-1"
            >
              <LogIn size={16} />
              {user ? 'Admin' : 'Login'}
            </button>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-sm font-medium ${
                    currentPage === item.id ? 'text-[#4b382a]' : 'text-gray-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  onNavigate(user ? 'admin' : 'login');
                  setMobileMenuOpen(false);
                }}
                className="text-left text-sm font-medium text-gray-600 flex items-center gap-1"
              >
                <LogIn size={16} />
                {user ? 'Admin' : 'Login'}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
