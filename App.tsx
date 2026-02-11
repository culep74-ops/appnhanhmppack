
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ManagementView } from './components/ManagementView';
import { ViewMode } from './types';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.DASHBOARD);

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
      {/* 1. Menu Gọn (Narrow Sidebar) - Always visible on desktop */}
      <Sidebar currentView={viewMode} setView={setViewMode} />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {viewMode === ViewMode.DASHBOARD ? (
          <Dashboard />
        ) : (
          <ManagementView />
        )}
      </main>
    </div>
  );
};

export default App;
