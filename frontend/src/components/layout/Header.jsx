import { useState, useEffect } from 'react';
import { Menu, Bell } from 'lucide-react';
import LanguageDropdown from '../common/LanguageDropdown';
import { getAuthUser } from '../../services/authService';

const getTimeGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

const getFormattedDate = () => {
  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return new Date().toLocaleDateString('en-US', dateOptions);
};

export default function Header({ setIsMobileOpen }) {
  const authUser = getAuthUser();
  const userName = authUser?.name || 'Farmer';
  const [greeting, setGreeting] = useState(getTimeGreeting);
  const [currentDate, setCurrentDate] = useState(getFormattedDate);

  useEffect(() => {
    const updateHeaderTime = () => {
      setGreeting(getTimeGreeting());
      setCurrentDate(getFormattedDate());
    };

    const intervalId = window.setInterval(updateHeaderTime, 60 * 1000);
    return () => window.clearInterval(intervalId);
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
          <h2 className="text-lg font-semibold text-gray-800 tracking-tight">{greeting}, {userName}</h2>
          <p className="text-xs text-gray-500 font-medium mt-0.5">{currentDate}</p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 md:gap-3">
        {/* Notifications */}
        <button className="relative p-2 text-gray-500 hover:bg-green-50 hover:text-green-600 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border border-white rounded-full"></span>
        </button>

        <LanguageDropdown />
      </div>
    </header>
  );
}
