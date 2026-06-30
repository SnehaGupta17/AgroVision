import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Sprout, Cloud, TrendingUp, Landmark, 
  BarChart2, History, User, HelpCircle, Settings, LogOut,
  ChevronLeft, ChevronRight
} from 'lucide-react';

import { clearAuthUser } from '../../services/authService';

const MENU_ITEMS = [
  {
    group: "MAIN",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { name: "Crop Recommendation", path: "/recommendation", icon: Sprout },
      { name: "Weather", path: "/weather", icon: Cloud },
      { name: "Market Intelligence", path: "/market", icon: TrendingUp },
      { name: "Government Schemes", path: "/schemes", icon: Landmark },
    ]
  },
  {
    group: "INSIGHTS",
    items: [
      { name: "Analytics", path: "/analytics", icon: BarChart2 },
      { name: "Recommendation History", path: "/history", icon: History },
    ]
  },
  {
    group: "ACCOUNT",
    items: [
      { name: "Profile", path: "/profile", icon: User },
      { name: "Help & Support", path: "/support", icon: HelpCircle },
      { name: "Settings", path: "/settings", icon: Settings },
      { name: "Logout", path: "/login", icon: LogOut },
    ]
  }
];

export default function Sidebar({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }) {
  return (
    <aside className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-100 shadow-sm transform transition-all duration-300 ease-in-out flex flex-col
      ${isCollapsed ? 'w-20' : 'w-64'}
      ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100 shrink-0">
        <div className={`flex items-center gap-2 overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0 hidden' : 'w-auto opacity-100'}`}>
          <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center shrink-0">
            <Sprout size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold text-gray-800 tracking-tight">AgroVision</span>
        </div>
        
        {isCollapsed && (
          <div className="w-full flex justify-center">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center shrink-0">
              <Sprout size={20} className="text-white" />
            </div>
          </div>
        )}
        
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex p-1.5 hover:bg-green-50 hover:text-green-600 rounded-lg text-gray-400 transition-colors absolute -right-3 top-5 bg-white border border-gray-100 shadow-sm"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4 scrollbar-hide flex flex-col gap-6">
        {MENU_ITEMS.map((group, index) => (
          <div key={index} className="px-3">
            {!isCollapsed ? (
              <h3 className="px-3 mb-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                {group.group}
              </h3>
            ) : (
              <div className="mb-2 text-center border-b border-gray-100 pb-2 mx-2"></div>
            )}
            
            <ul className="space-y-1.5">
              {group.items.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => `
                      flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
                      ${isActive 
                        ? 'bg-green-500 text-white shadow-md shadow-green-500/20 font-medium' 
                        : 'text-gray-500 hover:bg-green-50 hover:text-green-600'}
                      ${isCollapsed ? 'justify-center' : ''}
                    `}
                    title={isCollapsed ? item.name : undefined}
                    onClick={() => {
                      if (item.name === "Logout") {
                        clearAuthUser();
                      }
                      setIsMobileOpen(false);
                    }}
                  >
                    <item.icon size={20} className={`shrink-0 ${isCollapsed ? 'mx-auto' : ''}`} />
                    
                    {!isCollapsed && (
                      <span className="truncate">{item.name}</span>
                    )}
                    
                    {isCollapsed && (
                      <div className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                        {item.name}
                      </div>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
