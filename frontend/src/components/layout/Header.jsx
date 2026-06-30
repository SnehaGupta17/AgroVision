import { useState, useEffect } from 'react';
import { Menu, Bell, ChevronDown } from 'lucide-react';
import LanguageDropdown from '../common/LanguageDropdown';
import GoogleTranslate from '../common/GoogleTranslate';

export default function Header({ setIsMobileOpen }) {
  const [greeting, setGreeting] = useState('Good Morning');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');

    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(new Date().toLocaleDateString('en-US', dateOptions));
  }, []);

  return (
    <header className="h-16 bg-white border-b border-gray-100 sticky top-0 z-30 px-4 md:px-6 flex items-center justify-between shadow-sm transition-all duration-300">
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button 
          onClick={() => setIsMobileOpen(true)}
          className="lg:hidden p-2 -ml-2 text-gray-500 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
        
        {/* Greeting & Date */}
        <div className="hidden sm:block">
          <h2 className="text-lg font-semibold text-gray-800 tracking-tight">{greeting}, User</h2>
          <p className="text-xs text-gray-500 font-medium mt-0.5">{currentDate}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <LanguageDropdown />

        {/* Notifications */}
        <button className="relative p-2 text-gray-500 hover:bg-green-50 hover:text-green-600 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border border-white rounded-full"></span>
        </button>
        
        <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
        
        {/* Profile Dropdown Trigger */}
        <button className="flex items-center gap-2 hover:bg-gray-50 p-1 pr-2 rounded-full transition-colors border border-transparent hover:border-gray-200">
          <img 
            src="https://ui-avatars.com/api/?name=User&background=16a34a&color=fff&rounded=true" 
            alt="Profile" 
            className="w-8 h-8 rounded-full shadow-sm"
          />
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm font-semibold text-gray-700 leading-tight">Farmer User</span>
            <span className="text-xs text-green-600 font-medium">Free Plan</span>
          </div>
          <ChevronDown size={16} className="text-gray-400 hidden md:block ml-1" />
        </button>
      </div>
    </header>
  );
}
