
import React, { useState } from 'react';
import { NAVIGATION_STRUCTURE } from '../constants';
import { PanelLeftClose, PanelLeftOpen, ChevronDown, ChevronRight } from 'lucide-react';
import { MenuItem } from '../types';

interface SidebarProps {
  activeId: string;
  onNavigate: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeId, onNavigate, isCollapsed, onToggleCollapse }) => {
  const [expandedIds, setExpandedIds] = useState<string[]>(['config']);

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCollapsed) return; // Prevent expanding sub-menus when collapsed
    setExpandedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const isSubActive = (item: MenuItem) => {
    if (activeId === item.id) return true;
    if (item.children) {
      return item.children.some(child => child.id === activeId);
    }
    return false;
  };

  const renderMenuItem = (item: MenuItem, isSub = false) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedIds.includes(item.id) && !isCollapsed;
    const isActive = activeId === item.id || (hasChildren && isSubActive(item));

    return (
      <div key={item.id} className="space-y-1">
        <button
          onClick={() => {
            if (hasChildren) {
              if (isCollapsed) {
                // If collapsed, clicking a main item with children navigates to the first child
                onNavigate(item.children![0].id);
              } else {
                onNavigate(item.children![0].id);
                if (!isExpanded) setExpandedIds([...expandedIds, item.id]);
              }
            } else {
              onNavigate(item.id);
            }
          }}
          className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
            isActive && !isSub
              ? 'bg-indigo-600/20 text-indigo-400 font-medium'
              : 'text-gray-400 hover:bg-white/5 hover:text-white'
          } ${isSub ? (isCollapsed ? 'hidden' : 'pl-9 py-2 text-xs') : ''} ${isActive && isSub ? 'text-indigo-400 font-bold bg-indigo-600/10' : ''}`}
        >
          <div className="flex items-center space-x-3 overflow-hidden">
            {!isSub && (
              <span className={`${isActive ? 'text-indigo-400' : 'text-gray-500'} flex-shrink-0`}>
                {item.icon}
              </span>
            )}
            {!isCollapsed && <span className="truncate">{item.label}</span>}
          </div>
          {hasChildren && !isCollapsed && (
            <div 
              onClick={(e) => toggleExpand(item.id, e)}
              className="p-1 hover:bg-white/10 rounded transition-colors"
            >
              {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </div>
          )}
        </button>

        {hasChildren && isExpanded && !isCollapsed && (
          <div className="space-y-1 animate-in slide-in-from-top-1 duration-200">
            {item.children!.map(child => renderMenuItem(child, true))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-64'} bg-[#121626] h-screen flex flex-col fixed left-0 top-0 z-20 transition-all duration-300 border-r border-white/5 shadow-2xl`}>
      {/* Brand */}
      <div className={`p-6 flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} border-b border-white/5 h-16`}>
        <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-900/40 flex-shrink-0 transition-transform active:scale-95">N</div>
        {!isCollapsed && (
          <span className="text-white font-semibold text-lg tracking-tight truncate animate-in fade-in duration-500">
            游戏发行平台
          </span>
        )}
      </div>

      {/* Menu Sections */}
      <div className="flex-1 overflow-y-auto sidebar-scroll px-4 py-6">
        {NAVIGATION_STRUCTURE.map((section, idx) => (
          <div key={idx} className="mb-8">
            {!isCollapsed && (
              <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-3 px-3 animate-in fade-in slide-in-from-left-2">
                {section.title}
              </h3>
            )}
            {isCollapsed && <div className="h-px bg-white/5 mb-6 mx-2"></div>}
            <nav className="space-y-1">
              {section.items.map((item) => renderMenuItem(item))}
            </nav>
          </div>
        ))}
      </div>

      {/* Collapse/Expand Toggle */}
      <div className="p-4 border-t border-gray-800/50 bg-[#0f121f]">
        <button 
          onClick={onToggleCollapse}
          className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} px-3 py-2.5 text-gray-400 hover:text-indigo-400 transition-all text-sm rounded-lg hover:bg-indigo-600/10 active:scale-95`}
          title={isCollapsed ? '展开菜单' : '收起菜单'}
        >
          {isCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          {!isCollapsed && <span className="font-medium">收缩菜单栏</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
