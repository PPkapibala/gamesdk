
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AssetLibrary from './components/AssetLibrary';
import AccountApplication from './components/AccountApplication';
import GameManagement from './components/GameManagement';
import SDKIntegration from './components/SDKIntegration';
import GameConfiguration from './components/GameConfiguration';
import ChannelPacking from './components/ChannelPacking';
import OnlineParams from './components/OnlineParams';
import EmptyState from './components/EmptyState';
import { NAVIGATION_STRUCTURE } from './constants';

const App: React.FC = () => {
  const [activeId, setActiveId] = useState('account');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Find the label of the active menu item for the header
  const activeLabel = useMemo(() => {
    for (const section of NAVIGATION_STRUCTURE) {
      for (const item of section.items) {
        if (item.id === activeId) return item.label;
        if (item.children) {
          const child = item.children.find(c => c.id === activeId);
          if (child) return `${item.label} / ${child.label}`;
        }
      }
    }
    return '管理系统';
  }, [activeId]);

  const renderContent = () => {
    // Handle GameConfiguration sub-tabs via the activeId
    if (activeId.startsWith('config')) {
      return <GameConfiguration activeSubId={activeId} />;
    }

    // Handle ChannelPacking sub-tabs via the activeId
    if (activeId.startsWith('packing')) {
      return <ChannelPacking activeSubId={activeId} />;
    }

    // Handle OnlineParams sub-tabs via the activeId
    if (activeId.startsWith('params')) {
      return <OnlineParams activeSubId={activeId} />;
    }

    switch (activeId) {
      case 'assets':
        return <AssetLibrary />;
      case 'account':
        return <AccountApplication />;
      case 'games':
        return <GameManagement />;
      case 'sdk':
        return <SDKIntegration />;
      default:
        return <EmptyState title={activeLabel} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar - fixed */}
      <Sidebar 
        activeId={activeId} 
        onNavigate={setActiveId} 
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Main Content Area - offset by sidebar width */}
      <div className={`flex-1 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'} flex flex-col min-h-screen relative z-10 transition-all duration-300`}>
        <Header title={activeLabel} />
        <main className="flex-1 overflow-x-hidden">
          {renderContent()}
        </main>
      </div>

      {/* Background Decorative Element */}
      <div className="fixed top-0 right-0 -z-0 opacity-5 pointer-events-none">
        <div className="w-[800px] h-[800px] bg-indigo-400 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
      </div>
    </div>
  );
};

export default App;
