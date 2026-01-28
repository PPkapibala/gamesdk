import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown, 
  History, 
  UploadCloud, 
  Save, 
  ChevronRight,
  Monitor,
  LayoutGrid
} from 'lucide-react';

interface OnlineParamsProps {
  activeSubId: string;
}

interface ParameterItem {
  id: string;
  name: string;
  description: string;
  value: string;
  type: 'switch' | 'sort'; // switch: 0/1, sort: 1-6
}

interface Channel {
  id: string;
  name: string;
  count: string;
  active?: boolean;
}

const OnlineParams: React.FC<OnlineParamsProps> = ({ activeSubId }) => {
  const [selectedVersion, setSelectedVersion] = useState('1.0.0 (标准版本)');
  const [activeChannel, setActiveChannel] = useState('tencent');
  const [searchQuery, setSearchQuery] = useState('');

  const channels: Channel[] = [
    { id: 'tencent', name: '腾讯应用宝', count: '0/1', active: true },
    { id: 'hykb', name: '好游快爆', count: '0/1', active: false },
    { id: 'huawei', name: '华为', count: '0/1', active: false },
    { id: 'vivo', name: 'VIVO', count: '0/2', active: false },
  ];

  // Mock Data for Login Parameters
  const [userCenterParams, setUserCenterParams] = useState<ParameterItem[]>([
    { id: 'uc-1', name: '安全提醒', description: '快速登录是否展示安全提醒 0：关闭 1：开启', value: '0', type: 'switch' },
    { id: 'uc-2', name: '切换账号', description: '用户中心是否展示切换账号功能，仅控制UI。0：关闭 1：开启，默认关闭', value: '0', type: 'switch' },
    { id: 'uc-3', name: '账号注销 (合规页开启)', description: '用户中心是否展示账号注销功能，仅控制UI。0：关闭 1：开启，默认关闭', value: '0', type: 'switch' },
  ]);

  const [loginMethodParams, setLoginMethodParams] = useState<ParameterItem[]>([
    { id: 'lm-1', name: '微信登录', description: '用于控制登录面板上登录方式入口的开启和关闭。请输入1-6的不重复数字，确认在登录面板上的显示顺序。', value: '1', type: 'sort' },
    { id: 'lm-2', name: '访客登录', description: '用于控制访客模式入口。0：禁用 1-6：显示序号', value: '2', type: 'sort' },
  ]);

  // Mock Data for Payment Parameters
  const [paymentParams, setPaymentParams] = useState<ParameterItem[]>([
    { id: 'pay-1', name: '微信支付', description: '用于控制支付面板上微信支付入口的开启和关闭。0：关闭 1：开启', value: '1', type: 'switch' },
    { id: 'pay-2', name: '支付宝支付', description: '用于控制支付面板上支付宝支付入口的开启和关闭。0：关闭 1：开启', value: '1', type: 'switch' },
    { id: 'pay-3', name: '苹果支付', description: '用于控制iOS端苹果内购入口。0：关闭 1：开启', value: '0', type: 'switch' },
  ]);

  // Validation Helper
  const validateInput = (value: string, type: 'switch' | 'sort', currentItems: ParameterItem[], currentId: string): boolean => {
    if (value === '') return true; // Allow empty during typing
    
    if (type === 'switch') {
      return value === '0' || value === '1';
    }
    
    if (type === 'sort') {
      const num = parseInt(value);
      if (isNaN(num)) return false;
      if (num === 0) return true; // 0 is allowed for disabled state in some contexts (like Guest Login)
      if (num < 1 || num > 6) return false;
      
      // Check for duplicates only if it's not 0 (disabled)
      const isDuplicate = currentItems.some(item => item.id !== currentId && item.value === value && item.value !== '0');
      if (isDuplicate) return false;
      
      return true;
    }
    
    return true;
  };

  // Handle value changes
  const handleUserCenterChange = (id: string, newValue: string) => {
    // Only allow single char input for switch
    if (newValue.length > 1) return;
    
    setUserCenterParams(prev => prev.map(p => p.id === id ? { ...p, value: newValue } : p));
  };

  const handleLoginMethodChange = (id: string, newValue: string) => {
    // Only allow single char input
    if (newValue.length > 1) return;

    setLoginMethodParams(prev => prev.map(p => p.id === id ? { ...p, value: newValue } : p));
  };

  const handlePaymentChange = (id: string, newValue: string) => {
    if (newValue.length > 1) return;
    setPaymentParams(prev => prev.map(p => p.id === id ? { ...p, value: newValue } : p));
  };

  const handleSave = (item: ParameterItem, list: ParameterItem[]) => {
    const isValid = validateInput(item.value, item.type, list, item.id);
    if (!isValid) {
      alert(`参数校验失败：${item.type === 'switch' ? '请输入 0 或 1' : '请输入 1-6 的不重复数字（0表示禁用）'}`);
      return;
    }
    // Simulate API call
    console.log(`Saving ${item.name}: ${item.value}`);
    // In a real app, we might show a toast here
  };

  const renderTable = (title: string, items: ParameterItem[], onChange: (id: string, val: string) => void) => (
    <div className="mb-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <div className="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
        {title} 
        {title === '用户中心' && <span className="text-sm font-normal text-slate-400 ml-2">(User Center Settings)</span>}
        {title === '登录方式' && <span className="text-sm font-normal text-slate-400 ml-2">(Login Methods)</span>}
        {title === '支付设置' && <span className="text-sm font-normal text-slate-400 ml-2">(Payment Settings)</span>}
      </h3>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100">
              <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-1/5">参数项</th>
              <th className="px-8 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-2/5">配置参数描述</th>
              <th className="px-8 py-5 text-center text-xs font-bold text-slate-500 uppercase tracking-wider w-1/5">参数键值</th>
              <th className="px-8 py-5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider w-1/5">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {items.map((item) => {
              const isHighlighted = item.name.includes('账号注销');
              const isValid = validateInput(item.value, item.type, items, item.id);
              
              return (
                <tr 
                  key={item.id} 
                  className={`transition-colors group ${isHighlighted ? 'bg-indigo-50/60' : 'hover:bg-slate-50/50'}`}
                >
                  <td className="px-8 py-6">
                    <span className={`font-bold text-sm ${isHighlighted ? 'text-indigo-600' : 'text-slate-700'}`}>
                      {item.name}
                    </span>
                    {isHighlighted && <span className="ml-2 w-2 h-2 bg-indigo-400 rounded-full inline-block animate-pulse"></span>}
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-500 leading-relaxed">
                    {item.description}
                  </td>
                  <td className="px-8 py-6 text-center">
                    <input 
                      type="text" 
                      value={item.value}
                      onChange={(e) => onChange(item.id, e.target.value)}
                      className={`w-24 px-3 py-2 text-center text-sm font-medium border rounded-lg outline-none transition-all ${
                        !isValid 
                          ? 'border-red-300 text-red-600 focus:ring-2 focus:ring-red-200' 
                          : 'border-gray-200 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                      }`}
                    />
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => handleSave(item, items)}
                      className={`inline-flex items-center gap-1.5 font-bold text-sm px-4 py-2 rounded-lg transition-all active:scale-95 ${
                        isHighlighted 
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 hover:bg-indigo-700' 
                          : 'text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50'
                      }`}
                    >
                      <Save size={16} />
                      <span>保存</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-[#f8f9fc]">
      {/* Left Sidebar - Channel & Version */}
      <div className="w-72 bg-[#1e2235] flex flex-col border-r border-white/5 shadow-2xl z-10">
        {/* Header - Config Center */}
        <div className="p-6 pb-0">
           <div className="flex items-center gap-2 text-white/80 mb-6">
             <LayoutGrid size={18} className="text-indigo-400" />
             <span className="font-bold tracking-wide">配置中心</span>
           </div>
        </div>

        {/* Version Management */}
        <div className="px-6 pb-6 border-b border-white/10">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">版本管理</div>
          <div className="relative">
            <button className="w-full flex items-center justify-between bg-[#2a2f45] hover:bg-[#323852] text-white px-4 py-3 rounded-xl transition-all border border-white/5 shadow-lg group">
              <span className="text-sm font-medium">{selectedVersion}</span>
              <ChevronDown size={16} className="text-slate-400 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        {/* Distribution Channels */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="px-6 pt-6 pb-2 flex items-center justify-between">
             <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">分发渠道</div>
             <button className="text-slate-400 hover:text-white transition-colors"><UploadCloud size={16} /></button>
          </div>
          
          <div className="px-6 py-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text" 
                placeholder="搜索渠道号..." 
                className="w-full bg-[#121626] border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
            <div className="px-3 py-2">
              <button 
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-all group relative overflow-hidden ${activeChannel === 'tencent' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                onClick={() => setActiveChannel('tencent')}
              >
                <div className="flex items-center gap-3 relative z-10">
                  <ChevronRight size={14} className={`transition-transform duration-300 ${activeChannel === 'tencent' ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
                  <span className="font-medium">腾讯应用宝</span>
                </div>
                <span className={`text-xs opacity-60 relative z-10 ${activeChannel === 'tencent' ? 'text-white' : 'text-slate-600'}`}>0/1</span>
                {activeChannel === 'tencent' && (
                  <div className="px-3 py-1.5 mt-2 bg-indigo-500/30 rounded text-xs text-indigo-100 flex items-center gap-2 absolute left-4 bottom-2 opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto group-hover:static transition-all duration-300">
                    <span className="truncate">NTOSON00000 终端搭载...</span>
                  </div>
                )}
              </button>
            </div>
            
            {channels.filter(c => c.id !== 'tencent').map(channel => (
              <div key={channel.id} className="px-3">
                 <button 
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-all group ${activeChannel === channel.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                  onClick={() => setActiveChannel(channel.id)}
                >
                  <div className="flex items-center gap-3">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    <span className="font-medium">{channel.name}</span>
                  </div>
                  <span className="text-xs text-slate-600 opacity-60">{channel.count}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Header */}
        <div className="h-20 border-b border-gray-100 flex items-center justify-between px-10 bg-white sticky top-0 z-20">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
               <span className="hover:text-indigo-600 cursor-pointer transition-colors">配置管理</span>
               <ChevronRight size={10} />
               <span className="text-indigo-600 font-bold">参数配置工作台</span>
            </div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">全局参数配置</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 text-slate-600 font-bold text-sm hover:bg-gray-50 hover:text-slate-900 transition-all active:scale-95">
              <History size={16} />
              <span>配置历史</span>
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-600 text-white font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all active:scale-95">
              <UploadCloud size={16} />
              <span>批量发布</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-10 bg-[#fbfbfe]">
           <div className="max-w-6xl mx-auto">
             {activeSubId === 'params-login' ? (
               <>
                 {renderTable('用户中心', userCenterParams, handleUserCenterChange)}
                 {renderTable('登录方式', loginMethodParams, handleLoginMethodChange)}
               </>
             ) : activeSubId === 'params-payment' ? (
               <>
                 {renderTable('支付设置', paymentParams, handlePaymentChange)}
               </>
             ) : (
               <div className="flex flex-col items-center justify-center py-20 text-slate-400 animate-in fade-in zoom-in-95 duration-500">
                 <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                   <Monitor size={40} className="text-gray-300" />
                 </div>
                 <h3 className="text-lg font-bold text-slate-600 mb-2">在线参数配置</h3>
                 <p className="text-sm">请从左侧菜单选择具体的配置模块</p>
               </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default OnlineParams;
