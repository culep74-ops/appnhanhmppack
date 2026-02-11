
import React from 'react';
import { LayoutDashboard, FileText, Search, Settings, Users, LogOut, ChevronRight } from 'lucide-react';
import { ViewMode } from '../types';

interface SidebarProps {
  currentView: ViewMode;
  setView: (view: ViewMode) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: ViewMode.DASHBOARD, icon: LayoutDashboard, label: 'Báo cáo', color: 'text-orange-500' },
    { id: ViewMode.MANAGEMENT, icon: FileText, label: 'Hồ sơ', color: 'text-blue-500' },
    { id: 'search', icon: Search, label: 'Tìm kiếm', color: 'text-gray-400' },
    { id: 'users', icon: Users, label: 'Nhân sự', color: 'text-gray-400' },
  ];

  return (
    <aside className="w-16 md:w-20 bg-white border-r border-gray-200 flex flex-col items-center py-6 gap-6 z-50">
      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white mb-4 shadow-lg shadow-blue-200">
        <span className="font-bold text-xl">D</span>
      </div>

      <nav className="flex-1 flex flex-col gap-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => typeof item.id === 'string' ? null : setView(item.id as ViewMode)}
            className={`p-3 rounded-xl transition-all duration-200 group relative ${
              currentView === item.id ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-400 hover:bg-gray-100'
            }`}
          >
            <item.icon size={24} className={currentView === item.id ? 'text-blue-600' : 'text-gray-400'} />
            <span className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      <div className="flex flex-col gap-4">
        <button className="p-3 text-gray-400 hover:text-blue-600 transition-colors">
          <Settings size={24} />
        </button>
        <button className="p-3 text-gray-400 hover:text-red-500 transition-colors">
          <LogOut size={24} />
        </button>
      </div>
    </aside>
  );
};
