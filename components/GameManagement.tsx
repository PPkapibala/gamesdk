
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  ChevronDown, 
  Monitor, 
  Smartphone, 
  Globe, 
  Layers, 
  Upload, 
  Eye, 
  ArrowLeft,
  Key,
  Shield,
  FileCode,
  Hash,
  Copy,
  LayoutGrid,
  MoreVertical,
  Check,
  Pencil,
  Download
} from 'lucide-react';

type Platform = 'ios' | '网页' | 'Android' | '桌面客户端' | '小程序';

interface GameRecord {
  id: string;
  name: string;
  platforms: Platform[];
  issuingEntity: string;
  appGroup: string;
  icon: string;
  remarks: string;
  // Technical details
  appKey: string;
  appSecret: string;
  appParams: string;
  appId: string;
  secretKey: string;
}

const PLATFORMS: Platform[] = ['ios', '网页', 'Android', '桌面客户端', '小程序'];

const GameManagement: React.FC = () => {
  const [view, setView] = useState<'list' | 'form' | 'detail' | 'edit'>('list');
  const [selectedGame, setSelectedGame] = useState<GameRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showGroupInput, setShowGroupInput] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  
  const [appGroups, setAppGroups] = useState<string[]>(['核心项目组', '二次元小组', '休闲出海组']);
  
  const [games, setGames] = useState<GameRecord[]>([
    {
      id: 'G-1001',
      name: '龙之魂：起源',
      platforms: ['ios', 'Android', '桌面客户端'],
      issuingEntity: '创梦天地（深圳）科技有限公司',
      appGroup: '核心项目组',
      icon: 'https://picsum.photos/seed/dragonsoul/80/80',
      remarks: '2024年重点S级项目，全球同步发行。',
      appKey: 'ak_f2e9d8c7b6a5',
      appSecret: 'as_1234567890abcdef1234567890abcdef',
      appParams: '{"env":"prod", "region":"cn", "debug":false}',
      appId: '1000102',
      secretKey: 'sk_8822114455'
    },
    {
      id: 'G-1002',
      name: '梦幻庄园 3D',
      platforms: ['网页', '小程序'],
      issuingEntity: '互动娱乐工作室',
      appGroup: '休闲出海组',
      icon: 'https://picsum.photos/seed/manor/80/80',
      remarks: '轻量化模拟经营，适配多端流量平台。',
      appKey: 'ak_7a8b9c0d1e2f',
      appSecret: 'as_fedcba0987654321fedcba0987654321',
      appParams: '{"env":"stage", "region":"global"}',
      appId: '2000205',
      secretKey: 'sk_1199338844'
    }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    platforms: [] as Platform[],
    issuingEntity: '',
    appGroup: '',
    remarks: '',
    icon: ''
  });

  // Effect to pre-fill form data when editing
  useEffect(() => {
    if (view === 'edit' && selectedGame) {
      setFormData({
        name: selectedGame.name,
        platforms: selectedGame.platforms,
        issuingEntity: selectedGame.issuingEntity,
        appGroup: selectedGame.appGroup,
        remarks: selectedGame.remarks,
        icon: selectedGame.icon
      });
    }
  }, [view, selectedGame]);

  const filteredGames = useMemo(() => {
    if (!searchQuery.trim()) return games;
    return games.filter(g => 
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      g.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [games, searchQuery]);

  const handleAddGame = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `G-${1000 + games.length + 1}`;
    const newGame: GameRecord = {
      ...formData,
      id: newId,
      icon: formData.icon || `https://picsum.photos/seed/${formData.name}/80/80`,
      // Auto-generate some keys for demo
      appKey: `ak_${Math.random().toString(36).substring(7)}`,
      appSecret: `as_${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}`,
      appParams: '{"new":true}',
      appId: (5000000 + games.length).toString(),
      secretKey: `sk_${Math.random().toString(10).substring(2, 12)}`
    };
    setGames([newGame, ...games]);
    setView('list');
    resetForm();
  };

  const handleUpdateGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGame) return;
    
    const updatedGames = games.map(g => 
      g.id === selectedGame.id ? { ...g, ...formData } : g
    );
    setGames(updatedGames);
    setView('list');
    resetForm();
  };

  const resetForm = () => {
    setFormData({ name: '', platforms: [], issuingEntity: '', appGroup: '', remarks: '', icon: '' });
    setSelectedGame(null);
  };

  const addAppGroup = () => {
    if (newGroupName && !appGroups.includes(newGroupName)) {
      setAppGroups([...appGroups, newGroupName]);
      setFormData({ ...formData, appGroup: newGroupName });
      setNewGroupName('');
      setShowGroupInput(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('已复制到剪贴板');
  };

  const renderList = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end">
        <div className="flex items-end space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="搜索游戏 ID 或名称..." 
              className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm w-64 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <button 
          onClick={() => { resetForm(); setView('form'); }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg flex items-center space-x-2 font-medium transition-all shadow-md shadow-indigo-100"
        >
          <Plus size={18} />
          <span>新增游戏</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 border-b border-gray-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">游戏名称</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">游戏 ID</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">平台类型</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">应用组</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">发行主体</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredGames.map((game) => (
              <tr key={game.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <img src={game.icon} alt="" className="w-10 h-10 rounded-xl object-cover shadow-sm border border-gray-100" />
                    <span className="font-bold text-slate-700">{game.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-mono text-slate-400">{game.id}</td>
                <td className="px-6 py-4">
                  <div className="flex -space-x-1">
                    {game.platforms.map((p, i) => (
                      <div key={p} className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[8px] font-bold text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors" title={p}>
                        {p.charAt(0).toUpperCase()}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-600 text-xs font-medium">
                    {game.appGroup}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500 truncate max-w-[200px]">{game.issuingEntity}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end space-x-1">
                    <button 
                      onClick={() => { setSelectedGame(game); setView('edit'); }}
                      className="text-slate-500 hover:text-indigo-600 p-2 hover:bg-indigo-50 rounded-lg transition-all"
                      title="编辑"
                    >
                      <Pencil size={18} />
                    </button>
                    <button 
                      onClick={() => { setSelectedGame(game); setView('detail'); }}
                      className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-lg transition-all"
                      title="查看详情"
                    >
                      <Eye size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredGames.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-slate-400 text-sm">未找到相关游戏记录</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderForm = (isEdit: boolean = false) => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-8 flex items-center space-x-4">
        <button onClick={() => setView('list')} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">{isEdit ? '编辑游戏' : '新增游戏'}</h1>
          <p className="text-slate-500">{isEdit ? '修改当前游戏的各项配置信息' : '创建一个新的游戏应用并配置其基础属性'}</p>
        </div>
      </div>

      <form onSubmit={isEdit ? handleUpdateGame : handleAddGame} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-8 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Basic Info */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">游戏名称 <span className="text-red-500">*</span></label>
              <input 
                required
                type="text" 
                placeholder="例如：龙之魂：起源"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">应用组 <span className="text-red-500">*</span></label>
              <div className="space-y-3">
                <div className="relative">
                  <select 
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none bg-white cursor-pointer"
                    value={formData.appGroup}
                    onChange={e => setFormData({...formData, appGroup: e.target.value})}
                  >
                    <option value="" disabled>请选择应用组</option>
                    {appGroups.map(group => <option key={group} value={group}>{group}</option>)}
                  </select>
                  <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                
                {showGroupInput ? (
                  <div className="flex items-center space-x-2 animate-in slide-in-from-top-1">
                    <input 
                      type="text" 
                      placeholder="输入新应用组名称"
                      className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-indigo-200 focus:ring-1 focus:ring-indigo-500 outline-none"
                      value={newGroupName}
                      onChange={e => setNewGroupName(e.target.value)}
                    />
                    <button 
                      type="button"
                      onClick={addAppGroup}
                      className="bg-indigo-600 text-white p-1.5 rounded-md hover:bg-indigo-700"
                    >
                      <Check size={16} />
                    </button>
                    <button 
                      type="button"
                      onClick={() => setShowGroupInput(false)}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      取消
                    </button>
                  </div>
                ) : (
                  <button 
                    type="button"
                    onClick={() => setShowGroupInput(true)}
                    className="text-xs text-indigo-600 font-medium hover:underline flex items-center space-x-1"
                  >
                    <Plus size={12} />
                    <span>新增应用组</span>
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">游戏发行主体 <span className="text-red-500">*</span></label>
              <input 
                required
                type="text" 
                placeholder="例如：XX 科技有限公司"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.issuingEntity}
                onChange={e => setFormData({...formData, issuingEntity: e.target.value})}
              />
            </div>
          </div>

          {/* Icon and Platforms */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">平台类型 <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-2 gap-3">
                {PLATFORMS.map(p => (
                  <label key={p} className={`flex items-center space-x-3 p-3 rounded-xl border transition-all cursor-pointer ${
                    formData.platforms.includes(p) 
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                      : 'bg-white border-gray-100 text-slate-500 hover:bg-gray-50'
                  }`}>
                    <input 
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      checked={formData.platforms.includes(p)}
                      onChange={() => {
                        const newP = formData.platforms.includes(p) 
                          ? formData.platforms.filter(x => x !== p) 
                          : [...formData.platforms, p];
                        setFormData({...formData, platforms: newP});
                      }}
                    />
                    <span className="text-sm font-medium">{p}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">图标上传 <span className="text-red-500">*</span></label>
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 bg-gray-50 hover:border-indigo-300 transition-colors cursor-pointer group relative overflow-hidden">
                  {formData.icon ? (
                    <img src={formData.icon} alt="Icon Preview" className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <Upload size={24} className="group-hover:text-indigo-500" />
                      <span className="text-[10px] mt-1 font-medium">点击上传</span>
                    </>
                  )}
                  <input type="file" className="hidden" />
                </div>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>建议尺寸: 512x512 px</p>
                  <p>支持格式: PNG, JPG (透明底优先)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-600">备注</label>
          <textarea 
            rows={3}
            placeholder="请输入项目背景或其他补充说明..."
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
            value={formData.remarks}
            onChange={e => setFormData({...formData, remarks: e.target.value})}
          />
        </div>

        <div className="pt-6 border-t border-gray-50 flex items-center justify-end space-x-4">
          <button 
            type="button" 
            onClick={() => setView('list')}
            className="px-6 py-2.5 text-slate-500 font-medium hover:bg-gray-50 rounded-lg transition-colors"
          >
            取消
          </button>
          <button 
            type="submit" 
            className="px-10 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-[0.98]"
          >
            {isEdit ? '确认更新' : '保存并创建'}
          </button>
        </div>
      </form>
    </div>
  );

  const renderDetail = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={() => setView('list')} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center space-x-4">
            <img src={selectedGame?.icon} className="w-14 h-14 rounded-2xl shadow-sm border border-gray-100" />
            <div>
              <h1 className="text-2xl font-bold text-slate-800 leading-tight">{selectedGame?.name}</h1>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono text-slate-400">ID: {selectedGame?.id}</span>
                <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-medium">{selectedGame?.appGroup}</span>
              </div>
            </div>
          </div>
        </div>
        {/* Removed Edit Profile and Channel Config buttons as requested */}
      </div>

      <div className="space-y-6 max-w-5xl">
        {/* Basic Info Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center space-x-2">
            <Layers size={18} className="text-indigo-500" />
            <h3 className="font-bold text-slate-700">基础属性</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">游戏发行主体</p>
              <p className="text-sm font-semibold text-slate-700">{selectedGame?.issuingEntity}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">平台类型</p>
              <div className="flex flex-wrap gap-2">
                {selectedGame?.platforms.map(p => (
                  <span key={p} className="px-2 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold rounded flex items-center space-x-1 border border-slate-100">
                    {p === 'ios' || p === 'Android' ? <Smartphone size={10} /> : p === '网页' ? <Globe size={10} /> : <Monitor size={10} />}
                    <span>{p}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">备注说明</p>
              <p className="text-sm text-slate-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 italic">
                "{selectedGame?.remarks}"
              </p>
            </div>
          </div>
        </div>

        {/* Technical Configuration Card */}
        <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden ring-1 ring-indigo-50">
          <div className="p-6 border-b border-indigo-50 flex items-center justify-between bg-indigo-50/30">
            <div className="flex items-center space-x-2">
              <Shield size={18} className="text-indigo-600" />
              <h3 className="font-bold text-indigo-900">应用参数与秘钥</h3>
            </div>
            <span className="text-[10px] font-bold text-indigo-400 bg-white px-2 py-1 rounded-full border border-indigo-100">安全区域</span>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              <div className="space-y-1">
                 <div className="flex items-center justify-between">
                   <label className="text-xs text-slate-400 flex items-center space-x-1">
                     <Hash size={12} /> <span>App ID</span>
                   </label>
                   <button onClick={() => copyToClipboard(selectedGame?.appId || '')} className="text-indigo-500 hover:text-indigo-700 p-1"><Copy size={12}/></button>
                 </div>
                 <p className="text-sm font-mono font-bold text-slate-800 p-2 bg-slate-50 rounded border border-slate-100">{selectedGame?.appId}</p>
              </div>
              <div className="space-y-1">
                 <div className="flex items-center justify-between">
                   <label className="text-xs text-slate-400 flex items-center space-x-1">
                     <Key size={12} /> <span>App Key</span>
                   </label>
                   <button onClick={() => copyToClipboard(selectedGame?.appKey || '')} className="text-indigo-500 hover:text-indigo-700 p-1"><Copy size={12}/></button>
                 </div>
                 <p className="text-sm font-mono font-bold text-slate-800 p-2 bg-slate-50 rounded border border-slate-100">{selectedGame?.appKey}</p>
              </div>
              <div className="space-y-1">
                 <div className="flex items-center justify-between">
                   <label className="text-xs text-slate-400 flex items-center space-x-1">
                     <Shield size={12} /> <span>App Secret</span>
                   </label>
                   <button onClick={() => copyToClipboard(selectedGame?.appSecret || '')} className="text-indigo-500 hover:text-indigo-700 p-1"><Copy size={12}/></button>
                 </div>
                 <p className="text-sm font-mono font-bold text-slate-800 p-2 bg-slate-50 rounded border border-slate-100 truncate">••••••••••••••••••••••••••••••••</p>
              </div>
              <div className="space-y-1">
                 <div className="flex items-center justify-between">
                   <label className="text-xs text-slate-400 flex items-center space-x-1">
                     <Lock size={12} /> <span>秘钥 (Secret Key)</span>
                   </label>
                   <button onClick={() => copyToClipboard(selectedGame?.secretKey || '')} className="text-indigo-500 hover:text-indigo-700 p-1"><Copy size={12}/></button>
                 </div>
                 <p className="text-sm font-mono font-bold text-slate-800 p-2 bg-slate-50 rounded border border-slate-100">{selectedGame?.secretKey}</p>
              </div>
            </div>
            
            {/* SDK Configuration Section (Updated from App Parameters) */}
            <div className="space-y-2">
               <label className="text-xs text-slate-400 flex items-center space-x-1">
                 <FileCode size={12} /> <span>sdk配置文件</span>
               </label>
               <div className="p-4 bg-indigo-50/30 rounded-xl border border-indigo-100 flex items-center justify-between shadow-sm">
                 <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-white rounded-lg border border-indigo-100 text-indigo-500">
                      <FileCode size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">msConfig.json</p>
                      <p className="text-[10px] text-slate-400">包含当前应用的所有接入配置参数与安全令牌</p>
                    </div>
                 </div>
                 <button 
                  onClick={() => alert('正在生成并下载 msConfig.json...')}
                  className="flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-all shadow-md active:scale-95"
                 >
                   <Download size={16} />
                   <span>下载msConfig.json</span>
                 </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {view === 'list' && renderList()}
      {(view === 'form' || view === 'edit') && renderForm(view === 'edit')}
      {view === 'detail' && renderDetail()}
    </div>
  );
};

// Re-defining icons not available or for specific styling
const Lock = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
);

export default GameManagement;
