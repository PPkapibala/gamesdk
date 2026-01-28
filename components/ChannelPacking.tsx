import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  Trash2, 
  Save, 
  X, 
  Gamepad2, 
  ChevronDown,
  Clock,
  Tag,
  Upload,
  FileCode,
  Loader2,
  Settings,
  Eye,
  Image as ImageIcon,
  Play,
  RotateCcw,
  FileText as FileTextIcon,
  Download,
  CloudUpload,
  Layers,
  Box
} from 'lucide-react';

interface ChannelPackingProps {
  activeSubId: string;
}

interface AppVersion {
  id: string;
  version: string;
  addTime: string;
}

interface MasterPackageVersion {
  id: string;
  versionName: string;
  versionCode: string;
  packageCount: number;
  createTime: string;
  updateTime: string;
  packages: MasterPackageFile[];
}

interface MasterPackageFile {
  id: string;
  fileName: string;
  alias: string;
  fileSize: string;
  uploadTime: string;
  versionName: string;
  versionCode: string;
  targetSdkVersion: string;
  sdkVersion: string;
  uploader: string;
}

interface PackingTemplate {
  id: string;
  name: string;
  channelCount: number;
  issuer: string; // 'ids' | 'other'
  sdkConfigStatus: 'configured' | 'pending';
  pluginConfigStatus: 'configured' | 'pending';
  config: {
    templateName: string;
    issuer: string;
    cert: string;
    packageName: string;
    scheme: string;
    channelSdk: string;
    channelId: string;
    hardening: boolean;
    hardeningMethod?: string;
    strategyId?: string;
    plugins: {
      policy: boolean;
      dataReport: boolean;
      adAttribution: boolean;
      share: boolean;
    };
    selectedChannels: string[];
  }
}

interface PackingTask {
  id: string;
  templateName: string;
  channelName: string;
  channelId: string;
  sdkVersion: string;
  status: 'pending' | 'processing' | 'success' | 'failed';
  startTime: string;
  finishTime: string;
  downloadUrl: string;
}

const LOGIN_METHODS = [
  { id: 'wechat', name: '微信' },
  { id: 'taptap', name: 'TapTap' },
  { id: 'tap', name: 'Tap' },
  { id: 'hykb', name: '好游快爆' },
  { id: 'sms', name: '短信验证码' },
  { id: 'account', name: '账号登录' },
  { id: 'oneclick', name: '手机号一键登录' },
];

const PAYMENT_METHODS = [
  { id: 'wx_app', name: '微信APP支付' },
  { id: 'wx_h5', name: '微信h5支付' },
  { id: 'wx_minigame_ios', name: '微信小游戏(IOS)' },
];

const GAMES = [
  { id: 'G-1001', name: '龙之魂：起源' },
  { id: 'G-1002', name: '梦幻庄园 3D' },
  { id: 'G-1003', name: '星际争霸：移动版' },
  { id: 'G-1004', name: '幻影传说' }
];

const PLUGIN_NAMES: Record<string, string> = {
  policy: '政策合规',
  dataReport: '数据上报',
  adAttribution: '广告归因',
  share: '分享功能'
};

const PLUGIN_VERSIONS: Record<string, string[]> = {
  policy: ['1.0.0', '1.0.1', '1.0.2'],
  dataReport: ['2.0.0', '2.1.0', '2.2.0'],
  adAttribution: ['1.5.0', '1.6.0'],
  share: ['1.0.0', '1.1.0']
};

const ChannelPacking: React.FC<ChannelPackingProps> = ({ activeSubId }) => {
  const [selectedGameId, setSelectedGameId] = useState(GAMES[0].id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newVersion, setNewVersion] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [packageDetailsModalOpen, setPackageDetailsModalOpen] = useState(false);
  const [viewingVersionId, setViewingVersionId] = useState<string | null>(null);
  const [aliasInput, setAliasInput] = useState('');
  const [parsedPackage, setParsedPackage] = useState<{
    versionName: string;
    versionCode: string;
    targetSdk: string;
    sdkVersion: string;
  } | null>(null);

  const [packingTemplateTab, setPackingTemplateTab] = useState<'basic-info' | 'channel-params' | 'plugin-params'>('basic-info');
  const [basicInfoForm, setBasicInfoForm] = useState({
    templateName: '',
    issuer: 'ids', // ids: 创梦天地, other: 其他
    cert: 'default',
    packageName: '',
    scheme: 'v1_v2_v3',
    channelSdk: 'ids_sdk',
    channelId: 'IDS_DEFAULT',
    hardening: false,
    hardeningMethod: 'mtp',
    strategyId: '36',
    plugins: {
      policy: true,
      dataReport: false,
      adAttribution: false,
      share: false
    }
  });
  const [channelSearch, setChannelSearch] = useState({ source: '', target: '' });
  const [sourceSelected, setSourceSelected] = useState<string[]>([]);
  const [targetSelected, setTargetSelected] = useState<string[]>([]);
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  
  // Channel Params State
  const [channelParamsForm, setChannelParamsForm] = useState({
    loginMethods: [] as string[],
    paymentMethods: [] as string[],
  });
  const [configModalState, setConfigModalState] = useState<{open: boolean, method: any | null}>({ open: false, method: null });
  const [effectModalState, setEffectModalState] = useState<{open: boolean, method: any | null}>({ open: false, method: null });

  const [packingTemplates, setPackingTemplates] = useState<PackingTemplate[]>([
    {
      id: 'T-001',
      name: '默认打包模板',
      channelCount: 5,
      issuer: 'ids',
      sdkConfigStatus: 'configured',
      pluginConfigStatus: 'configured',
      config: {
        templateName: '默认打包模板',
        issuer: 'ids',
        cert: 'default',
        packageName: 'com.example.game',
        scheme: 'v1_v2_v3',
        channelSdk: 'ids_sdk',
        channelId: 'IDS_DEFAULT',
        hardening: false,
        hardeningMethod: 'mtp',
        strategyId: '36',
        plugins: { policy: true, dataReport: true, adAttribution: false, share: false },
        selectedChannels: ['SJ0S0N50201 4399网游联运', 'MBGKS01000 快手01000']
      }
    },
    {
      id: 'T-002',
      name: '版署包模板',
      channelCount: 1,
      issuer: 'ids',
      sdkConfigStatus: 'pending',
      pluginConfigStatus: 'pending',
      config: {
        templateName: '版署包模板',
        issuer: 'ids',
        cert: 'default',
        packageName: '',
        scheme: 'v1_v2_v3',
        channelSdk: 'ids_sdk',
        channelId: 'IDS_DEFAULT',
        hardening: false,
        hardeningMethod: 'mtp',
        strategyId: '36',
        plugins: { policy: true, dataReport: false, adAttribution: false, share: false },
        selectedChannels: ['公版渠道1']
      }
    }
  ]);
  const [templateViewMode, setTemplateViewMode] = useState<'list' | 'form'>('list');
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);

  // Packing Task State
  const [packingModalOpen, setPackingModalOpen] = useState(false);
  const [packingForm, setPackingForm] = useState({
    masterVersionId: '',
    masterPackageId: '',
    templateId: '',
    resourceFile: null as File | null,
    pluginVersions: {
      policy: '1.0.0',
      dataReport: '1.0.0',
      adAttribution: '1.0.0',
      share: '1.0.0'
    } as Record<string, string>
  });

  const [packingTasks, setPackingTasks] = useState<PackingTask[]>([
    {
      id: '1001',
      templateName: '默认打包模板',
      channelName: '4399网游联运',
      channelId: 'SJ0S0N50201',
      sdkVersion: 'iDreamSky SDK v1.2.0',
      status: 'success',
      startTime: '2023-10-20 10:00:00',
      finishTime: '2023-10-20 10:05:23',
      downloadUrl: '#'
    },
    {
      id: '1002',
      templateName: '版署包模板',
      channelName: '快手01000',
      channelId: 'MBGKS01000',
      sdkVersion: 'iDreamSky SDK v1.2.0',
      status: 'processing',
      startTime: '2023-10-20 11:30:00',
      finishTime: '-',
      downloadUrl: ''
    }
  ]);
  const [isPackingModalOpen, setIsPackingModalOpen] = useState(false);
  
  const ALL_CHANNELS = [
    'SJ0S0N50201 4399网游联运',
    'SPH0S0N00101 微信视频...',
    'MBGKS01000 快手01000',
    'MBGKS01001 快手01001',
    'MBGKS01002 快手01002',
    'MBGKS01003 快手01003',
    'MBGKS01004 快手01004',
    'MBGKS01005 快手01005',
    'MBGKS01006 快手01006',
  ];

  // App Version State
  const [appVersions, setAppVersions] = useState<AppVersion[]>([
    { id: 'V-001', version: '1.0.0', addTime: '2023-10-01 10:00:00' },
    { id: 'V-002', version: '1.0.1', addTime: '2023-10-15 14:30:00' },
    { id: 'V-003', version: '1.1.0', addTime: '2023-11-01 09:15:00' },
  ]);

  // Master Package State
  const [masterVersions, setMasterVersions] = useState<MasterPackageVersion[]>([
    { 
      id: 'MV-001', 
      versionName: '1.0.0', 
      versionCode: '100', 
      packageCount: 1, 
      createTime: '2023-10-01 10:00:00',
      updateTime: '2023-10-01 10:00:00',
      packages: [
        {
          id: 'MP-001',
          fileName: 'game_v1.0.0_100.apk',
          alias: '初始版本',
          fileSize: '150MB',
          uploadTime: '2023-10-01 10:00:00',
          versionName: '1.0.0',
          versionCode: '100',
          targetSdkVersion: '33',
          sdkVersion: '1.0.0',
          uploader: 'Admin'
        }
      ]
    }
  ]);

  const subModuleTitles: Record<string, string> = {
    'packing-version': '应用版本管理',
    'packing-master': '母包管理',
    'packing-hardening': '加固参数配置',
    'packing-template': '打包模板',
    'packing-task': '打包任务',
  };

  const currentTitle = subModuleTitles[activeSubId] || '渠道打包';

  const handleAddVersion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVersion.trim()) return;

    const newVer: AppVersion = {
      id: `V-${Date.now()}`,
      version: newVersion,
      addTime: new Date().toLocaleString('zh-CN', { hour12: false }),
    };

    setAppVersions([newVer, ...appVersions]);
    setNewVersion('');
    setIsModalOpen(false);
  };

  const handleDeleteVersion = (id: string) => {
    if (window.confirm('确定要删除该版本吗？')) {
      setAppVersions(appVersions.filter(v => v.id !== id));
    }
  };

  const handleDeleteMasterVersion = (id: string) => {
    if (window.confirm('确定要删除该母包版本及其所有母包吗？')) {
      setMasterVersions(masterVersions.filter(v => v.id !== id));
    }
  };

  const handleUploadMasterPackage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    // Simulate file parsing delay
    setTimeout(() => {
      // Mock extracted data
      const mockData = {
        versionName: '1.2.0',
        versionCode: '120',
        targetSdk: '33',
        sdkVersion: '1.5.0'
      };
      setParsedPackage(mockData);
      setIsUploading(false);
      setUploadModalOpen(true);
      e.target.value = ''; // Reset input
    }, 2000);
  };

  const handleConfirmUpload = () => {
    if (!parsedPackage) return;

    const now = new Date().toLocaleString('zh-CN', { hour12: false });
    const { versionName, versionCode, targetSdk, sdkVersion } = parsedPackage;

    const newPackage: MasterPackageFile = {
      id: `MP-${Date.now()}`,
      fileName: `game_v${versionName}_${versionCode}.apk`,
      alias: aliasInput,
      fileSize: '150MB', // Mock size
      uploadTime: now,
      versionName,
      versionCode,
      targetSdkVersion: targetSdk,
      sdkVersion,
      uploader: 'Admin' // Mock uploader
    };

    const existingIndex = masterVersions.findIndex(v => v.versionName === versionName && v.versionCode === versionCode);

    if (existingIndex >= 0) {
      const updated = [...masterVersions];
      const existingVersion = updated[existingIndex];
      updated[existingIndex] = {
        ...existingVersion,
        packageCount: existingVersion.packageCount + 1,
        updateTime: now,
        packages: [newPackage, ...existingVersion.packages]
      };
      setMasterVersions(updated);
    } else {
      const newVer: MasterPackageVersion = {
        id: `MV-${Date.now()}`,
        versionName,
        versionCode,
        packageCount: 1,
        createTime: now,
        updateTime: now,
        packages: [newPackage]
      };
      setMasterVersions([newVer, ...masterVersions]);
    }

    setUploadModalOpen(false);
    setAliasInput('');
    setParsedPackage(null);
  };

  const handleDeletePackage = (versionId: string, packageId: string) => {
    if (window.confirm('确定要删除该母包文件吗？')) {
      const updatedVersions = masterVersions.map(v => {
        if (v.id === versionId) {
          const updatedPackages = v.packages.filter(p => p.id !== packageId);
          return {
            ...v,
            packageCount: updatedPackages.length,
            packages: updatedPackages
          };
        }
        return v;
      }).filter(v => v.packageCount > 0); // Remove version if no packages left
      
      setMasterVersions(updatedVersions);
      
      // Close modal if the currently viewed version is removed or empty
      const currentVersion = updatedVersions.find(v => v.id === versionId);
      if (!currentVersion) {
        setPackageDetailsModalOpen(false);
        setViewingVersionId(null);
      }
    }
  };

  const handleDownloadPackage = (pkg: MasterPackageFile) => {
    console.log('Downloading package:', pkg.fileName);
    alert(`开始下载: ${pkg.fileName}`);
  };

  const renderUploadModal = () => {
    if (!uploadModalOpen || !parsedPackage) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800">确认母包信息</h3>
            <button onClick={() => { setUploadModalOpen(false); setParsedPackage(null); }} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <div className="text-xs text-slate-400 uppercase font-bold">版本名称</div>
                  <div className="font-mono font-bold text-slate-700">{parsedPackage.versionName}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <div className="text-xs text-slate-400 uppercase font-bold">版本号</div>
                  <div className="font-mono font-bold text-slate-700">{parsedPackage.versionCode}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <div className="text-xs text-slate-400 uppercase font-bold">Target SDK</div>
                  <div className="font-mono font-bold text-slate-700">{parsedPackage.targetSdk}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                  <div className="text-xs text-slate-400 uppercase font-bold">SDK 版本</div>
                  <div className="font-mono font-bold text-slate-700">{parsedPackage.sdkVersion}</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600">母包别名 <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  placeholder="例如：正式包_v1.2"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={aliasInput}
                  onChange={e => setAliasInput(e.target.value)}
                />
                <p className="text-xs text-slate-400">请为该母包设置一个易于识别的别名</p>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <button onClick={() => { setUploadModalOpen(false); setParsedPackage(null); }} className="px-4 py-2 text-slate-500 font-medium text-sm">取消</button>
              <button 
                onClick={handleConfirmUpload}
                disabled={!aliasInput.trim()}
                className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md shadow-indigo-100 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                确认上传
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderModal = () => {
    if (!isModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800">新增应用版本</h3>
            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
          <div className="p-6">
            <form onSubmit={handleAddVersion} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">版本号</label>
                <input 
                  required
                  type="text" 
                  placeholder="例如：1.0.0"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={newVersion}
                  onChange={e => setNewVersion(e.target.value)}
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-500 font-medium text-sm">取消</button>
                <button type="submit" className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md shadow-indigo-100 text-sm">保存</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const renderPackageDetailsModal = () => {
    if (!packageDetailsModalOpen || !viewingVersionId) return null;

    const version = masterVersions.find(v => v.id === viewingVersionId);
    if (!version) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-4xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center space-x-3">
              <h3 className="font-bold text-slate-800">母包列表</h3>
              <div className="flex items-center space-x-2 text-xs bg-white px-2 py-1 rounded-lg border border-gray-100">
                <span className="text-slate-400">版本:</span>
                <span className="font-mono font-bold text-slate-700">{version.versionName} ({version.versionCode})</span>
              </div>
            </div>
            <button onClick={() => { setPackageDetailsModalOpen(false); setViewingVersionId(null); }} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
          <div className="p-0 overflow-y-auto flex-1">
            <table className="w-full text-left">
              <thead className="sticky top-0 bg-white z-10 shadow-sm">
                <tr className="bg-slate-50/50 border-b border-gray-100">
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase">别名</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase">Target SDK</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase">SDK 版本</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase">上传者</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase">更新时间</th>
                  <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {version.packages.map((pkg) => (
                  <tr key={pkg.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-medium text-slate-700">{pkg.alias}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-mono">{pkg.targetSdkVersion}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-mono">{pkg.sdkVersion}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{pkg.uploader}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{pkg.uploadTime}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          onClick={() => handleDownloadPackage(pkg)}
                          className="text-indigo-600 hover:text-indigo-800 p-1.5 hover:bg-indigo-50 rounded-lg transition-all"
                          title="下载"
                        >
                          <Upload size={16} className="rotate-180" />
                        </button>
                        <button 
                          onClick={() => handleDeletePackage(version.id, pkg.id)}
                          className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded-lg transition-all"
                          title="删除"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderAppVersionManagement = () => {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">版本号</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">添加时间</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {appVersions.map((ver) => (
                <tr key={ver.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                        <Tag size={16} />
                      </div>
                      <span className="font-bold text-slate-700">{ver.version}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2 text-slate-500 text-sm">
                      <Clock size={14} />
                      <span>{ver.addTime}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleDeleteVersion(ver.id)} 
                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all"
                      title="删除"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {appVersions.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-slate-400 italic">暂无版本数据</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderMasterPackageManagement = () => {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        {/* Upload Area */}
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 flex flex-col items-center justify-center space-y-4 hover:border-indigo-400 hover:bg-indigo-50/10 transition-all cursor-pointer relative">
          <input 
            type="file" 
            accept=".apk,.aab" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            onChange={handleUploadMasterPackage}
            disabled={isUploading}
          />
          <div className={`p-4 rounded-full ${isUploading ? 'bg-indigo-50 animate-pulse' : 'bg-indigo-50'}`}>
            {isUploading ? <Loader2 size={32} className="text-indigo-600 animate-spin" /> : <Upload size={32} className="text-indigo-600" />}
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-lg font-bold text-slate-700">{isUploading ? '正在解析母包...' : '点击或拖拽上传母包'}</h3>
            <p className="text-sm text-slate-400">支持 .apk 或 .aab 格式文件，上传后自动识别版本信息</p>
          </div>
        </div>

        {/* Version List */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">版本名称 (VersionName)</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">版本号 (VersionCode)</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">母包数量</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">创建时间</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">更新时间</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {masterVersions.map((ver) => (
                <tr key={ver.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                        <FileCode size={16} />
                      </div>
                      <span className="font-bold text-slate-700">{ver.versionName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">{ver.versionCode}</span>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => { setViewingVersionId(ver.id); setPackageDetailsModalOpen(true); }}
                      className="text-sm font-bold text-indigo-600 hover:text-indigo-800 hover:underline cursor-pointer"
                    >
                      {ver.packageCount}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{ver.createTime}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{ver.updateTime}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleDeleteMasterVersion(ver.id)} 
                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all"
                      title="删除"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {masterVersions.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">暂无母包版本数据</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPackingTemplate = () => {
    const handleSaveTemplate = () => {
      const newTemplate: PackingTemplate = {
        id: editingTemplateId || `T-${Date.now()}`,
        name: basicInfoForm.templateName,
        channelCount: selectedChannels.length,
        issuer: basicInfoForm.issuer,
        sdkConfigStatus: 'configured', // Mock status
        pluginConfigStatus: 'configured', // Mock status
        config: {
          ...basicInfoForm,
          selectedChannels
        }
      };

      if (editingTemplateId) {
        setPackingTemplates(packingTemplates.map(t => t.id === editingTemplateId ? newTemplate : t));
      } else {
        setPackingTemplates([newTemplate, ...packingTemplates]);
      }
      setTemplateViewMode('list');
      setEditingTemplateId(null);
    };

    const handleEditTemplate = (template: PackingTemplate) => {
      setBasicInfoForm(template.config);
      setSelectedChannels(template.config.selectedChannels);
      setEditingTemplateId(template.id);
      setTemplateViewMode('form');
    };

    const handleCopyTemplate = (template: PackingTemplate) => {
      const newTemplate = {
        ...template,
        id: `T-${Date.now()}`,
        name: `${template.name} (副本)`,
        config: {
          ...template.config,
          templateName: `${template.name} (副本)`
        }
      };
      setPackingTemplates([newTemplate, ...packingTemplates]);
    };

    const handleRemoveTemplate = (id: string) => {
      if (window.confirm('确定要移除该打包模板吗？')) {
        setPackingTemplates(packingTemplates.filter(t => t.id !== id));
      }
    };

    const handleAddTemplate = () => {
      setBasicInfoForm({
        templateName: '',
        issuer: 'ids',
        cert: 'default',
        packageName: '',
        scheme: 'v1_v2_v3',
        channelSdk: 'ids_sdk',
        channelId: 'IDS_DEFAULT',
        hardening: false,
        hardeningMethod: 'mtp',
        strategyId: '36',
        plugins: {
          policy: true,
          dataReport: false,
          adAttribution: false,
          share: false
        }
      });
      setSelectedChannels([]);
      setEditingTemplateId(null);
      setTemplateViewMode('form');
    };

    const renderTemplateList = () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">模版ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">打包模版名称</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">渠道名称(渠道号个数)</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">渠道SDK配置</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">插件配置</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {packingTemplates.map((template) => (
                <tr key={template.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-slate-500">{template.id}</td>
                  <td className="px-6 py-4 font-bold text-slate-700">{template.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-xs font-medium">
                      {template.channelCount === 1 && template.config.selectedChannels[0] 
                        ? template.config.selectedChannels[0] 
                        : `${template.channelCount} 个渠道`}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col space-y-1">
                      <span className="text-xs text-slate-500">{template.issuer === 'ids' ? '创梦天地' : '其他主体'}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded w-fit ${template.sdkConfigStatus === 'configured' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                        {template.sdkConfigStatus === 'configured' ? '已完成配置' : '待配置'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${template.pluginConfigStatus === 'configured' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                      {template.pluginConfigStatus === 'configured' ? '已完成配置' : '待配置'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => handleEditTemplate(template)}
                        className="text-indigo-600 hover:text-indigo-800 p-1.5 hover:bg-indigo-50 rounded-lg transition-all"
                        title="修改"
                      >
                        <FileCode size={16} />
                      </button>
                      <button 
                        onClick={() => handleCopyTemplate(template)}
                        className="text-blue-600 hover:text-blue-800 p-1.5 hover:bg-blue-50 rounded-lg transition-all"
                        title="复制"
                      >
                        <Save size={16} />
                      </button>
                      <button 
                        onClick={() => handleRemoveTemplate(template.id)}
                        className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded-lg transition-all"
                        title="移除"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {packingTemplates.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">暂无打包模板</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );

    const renderBasicInfo = () => {
      const availableChannels = ALL_CHANNELS.filter(c => !selectedChannels.includes(c));
      const filteredSource = availableChannels.filter(c => c.toLowerCase().includes(channelSearch.source.toLowerCase()));
      const filteredTarget = selectedChannels.filter(c => c.toLowerCase().includes(channelSearch.target.toLowerCase()));

      const handleAddChannels = () => {
        setSelectedChannels([...selectedChannels, ...sourceSelected]);
        setSourceSelected([]);
      };

      const handleRemoveChannels = () => {
        setSelectedChannels(selectedChannels.filter(c => !targetSelected.includes(c)));
        setTargetSelected([]);
      };

      const toggleSourceSelection = (channel: string) => {
        setSourceSelected(prev => prev.includes(channel) ? prev.filter(c => c !== channel) : [...prev, channel]);
      };

      const toggleTargetSelection = (channel: string) => {
        setTargetSelected(prev => prev.includes(channel) ? prev.filter(c => c !== channel) : [...prev, channel]);
      };

      return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {/* Task Template Name */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
            <h3 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
              <div className="w-1.5 h-4 bg-indigo-500 rounded-full"></div>
              <span>基本信息</span>
            </h3>
            <div className="max-w-2xl">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">任务模板名称</label>
              <input 
                type="text" 
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="请输入模板名称"
                value={basicInfoForm.templateName}
                onChange={e => setBasicInfoForm({...basicInfoForm, templateName: e.target.value})}
              />
            </div>
          </div>

          {/* Channel Selection */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
            <h3 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
              <div className="w-1.5 h-4 bg-indigo-500 rounded-full"></div>
              <span>渠道号选择</span>
            </h3>
            
            <div className="flex items-center space-x-4">
              <div className="flex-1 border border-gray-200 rounded-lg overflow-hidden h-[300px] flex flex-col">
                <div className="p-2 bg-slate-50 border-b border-gray-200 text-[10px] font-bold text-slate-400 uppercase">源渠道号</div>
                <div className="p-2 border-b border-gray-100">
                  <input type="text" placeholder="搜索" className="w-full px-2 py-1 text-xs border border-gray-100 rounded" value={channelSearch.source} onChange={e => setChannelSearch({...channelSearch, source: e.target.value})} />
                </div>
                <div className="flex-1 overflow-y-auto p-1">
                  {filteredSource.map(c => (
                    <label key={c} className={`flex items-center space-x-2 p-1 hover:bg-slate-50 rounded cursor-pointer ${sourceSelected.includes(c) ? 'bg-indigo-50/50' : ''}`}>
                      <input type="checkbox" className="w-3 h-3 rounded border-gray-300 text-indigo-600" checked={sourceSelected.includes(c)} onChange={() => toggleSourceSelection(c)} />
                      <span className="text-[11px] text-slate-600 truncate">{c}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <button onClick={handleAddChannels} disabled={sourceSelected.length === 0} className="p-2 border border-gray-200 rounded-lg hover:bg-slate-50 disabled:opacity-30 transition-all text-slate-500 hover:text-indigo-600 hover:border-indigo-200"><ChevronDown className="-rotate-90" size={20} /></button>
                <button onClick={handleRemoveChannels} disabled={targetSelected.length === 0} className="p-2 border border-gray-200 rounded-lg hover:bg-slate-50 disabled:opacity-30 transition-all text-slate-500 hover:text-indigo-600 hover:border-indigo-200"><ChevronDown className="rotate-90" size={20} /></button>
              </div>

              <div className="flex-1 border border-gray-200 rounded-lg overflow-hidden h-[300px] flex flex-col">
                <div className="p-2 bg-slate-50 border-b border-gray-200 text-[10px] font-bold text-slate-400 uppercase">目标渠道号</div>
                <div className="p-2 border-b border-gray-100">
                  <input type="text" placeholder="搜索" className="w-full px-2 py-1 text-xs border border-gray-100 rounded" value={channelSearch.target} onChange={e => setChannelSearch({...channelSearch, target: e.target.value})} />
                </div>
                <div className="flex-1 overflow-y-auto p-1">
                  {filteredTarget.map(c => (
                    <label key={c} className={`flex items-center space-x-2 p-1 hover:bg-slate-50 rounded cursor-pointer ${targetSelected.includes(c) ? 'bg-indigo-50/50' : ''}`}>
                      <input type="checkbox" className="w-3 h-3 rounded border-gray-300 text-indigo-600" checked={targetSelected.includes(c)} onChange={() => toggleTargetSelection(c)} />
                      <span className="text-[11px] text-slate-600 truncate">{c}</span>
                    </label>
                  ))}
                  {filteredTarget.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-slate-300 space-y-2">
                      <span className="text-[10px]">未选择渠道</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Distribution Channel */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
            <h3 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
              <div className="w-1.5 h-4 bg-indigo-500 rounded-full"></div>
              <span>发行渠道</span>
            </h3>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">发行主体</label>
                <select 
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                  value={basicInfoForm.issuer}
                  onChange={e => setBasicInfoForm({...basicInfoForm, issuer: e.target.value})}
                >
                  <option value="ids">创梦天地</option>
                  <option value="other">其他</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">包名</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={basicInfoForm.packageName}
                  onChange={e => setBasicInfoForm({...basicInfoForm, packageName: e.target.value})}
                  placeholder="com.example.game"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">签名证书</label>
                <input 
                  type="text" 
                  className={`w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none ${basicInfoForm.issuer === 'ids' ? 'bg-slate-50 text-slate-500' : 'focus:ring-2 focus:ring-indigo-500'}`}
                  value={basicInfoForm.issuer === 'ids' ? '默认 (Keystore)' : basicInfoForm.cert}
                  readOnly={basicInfoForm.issuer === 'ids'}
                  onChange={e => basicInfoForm.issuer !== 'ids' && setBasicInfoForm({...basicInfoForm, cert: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">签名方案</label>
                <input 
                  type="text" 
                  className={`w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none ${basicInfoForm.issuer === 'ids' ? 'bg-slate-50 text-slate-500' : 'focus:ring-2 focus:ring-indigo-500'}`}
                  value={basicInfoForm.issuer === 'ids' ? 'V1 + V2 + V3' : basicInfoForm.scheme}
                  readOnly={basicInfoForm.issuer === 'ids'}
                  onChange={e => basicInfoForm.issuer !== 'ids' && setBasicInfoForm({...basicInfoForm, scheme: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">渠道 SDK</label>
                <input 
                  type="text" 
                  className={`w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none ${basicInfoForm.issuer === 'ids' ? 'bg-slate-50 text-slate-500' : 'focus:ring-2 focus:ring-indigo-500'}`}
                  value={basicInfoForm.issuer === 'ids' ? 'iDreamSky SDK' : basicInfoForm.channelSdk}
                  readOnly={basicInfoForm.issuer === 'ids'}
                  onChange={e => basicInfoForm.issuer !== 'ids' && setBasicInfoForm({...basicInfoForm, channelSdk: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">渠道标识</label>
                <input 
                  type="text" 
                  className={`w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none ${basicInfoForm.issuer === 'ids' ? 'bg-slate-50 text-slate-500' : 'focus:ring-2 focus:ring-indigo-500'}`}
                  value={basicInfoForm.issuer === 'ids' ? 'IDS_DEFAULT' : basicInfoForm.channelId}
                  readOnly={basicInfoForm.issuer === 'ids'}
                  onChange={e => basicInfoForm.issuer !== 'ids' && setBasicInfoForm({...basicInfoForm, channelId: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Hardening & Plugins */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Hardening */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
              <h3 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                <div className="w-1.5 h-4 bg-indigo-500 rounded-full"></div>
                <span>加固</span>
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-600">启用应用加固</span>
                <button 
                  onClick={() => setBasicInfoForm({...basicInfoForm, hardening: !basicInfoForm.hardening})}
                  className={`w-12 h-6 rounded-full transition-colors relative ${basicInfoForm.hardening ? 'bg-indigo-600' : 'bg-slate-200'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${basicInfoForm.hardening ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>
              {basicInfoForm.hardening && (
                <div className="space-y-4 pt-4 border-t border-gray-100 animate-in fade-in slide-in-from-top-2">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">加固方式</label>
                      <select 
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                        value={basicInfoForm.hardeningMethod}
                        onChange={e => setBasicInfoForm({...basicInfoForm, hardeningMethod: e.target.value})}
                      >
                        <option value="mtp">MTP 加固</option>
                        <option value="bangbang">棒棒加固</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">策略号</label>
                      <select 
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                        value={basicInfoForm.strategyId}
                        onChange={e => setBasicInfoForm({...basicInfoForm, strategyId: e.target.value})}
                      >
                        <option value="36">36</option>
                        <option value="29">29</option>
                      </select>
                    </div>
                  </div>
                  <div className="p-3 bg-amber-50 rounded-lg border border-amber-100 text-xs text-amber-700 flex items-start space-x-2">
                    <span className="mt-0.5">⚠️</span>
                    <span>开启加固功能可能会产生额外费用，<a href="#" className="underline font-bold">点击查看费用详情</a></span>
                  </div>
                </div>
              )}
            </div>

            {/* Plugins */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
              <h3 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                <div className="w-1.5 h-4 bg-indigo-500 rounded-full"></div>
                <span>插件</span>
              </h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-not-allowed opacity-70">
                  <input type="checkbox" checked disabled className="w-4 h-4 rounded border-gray-300 text-indigo-600" />
                  <span className="text-sm font-medium text-slate-700">政策合规 (必选)</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-gray-300 text-indigo-600"
                    checked={basicInfoForm.plugins.dataReport}
                    onChange={e => setBasicInfoForm({...basicInfoForm, plugins: {...basicInfoForm.plugins, dataReport: e.target.checked}})}
                  />
                  <span className="text-sm font-medium text-slate-700">数据上报</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-gray-300 text-indigo-600"
                    checked={basicInfoForm.plugins.adAttribution}
                    onChange={e => setBasicInfoForm({...basicInfoForm, plugins: {...basicInfoForm.plugins, adAttribution: e.target.checked}})}
                  />
                  <span className="text-sm font-medium text-slate-700">广告归因</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-gray-300 text-indigo-600"
                    checked={basicInfoForm.plugins.share}
                    onChange={e => setBasicInfoForm({...basicInfoForm, plugins: {...basicInfoForm.plugins, share: e.target.checked}})}
                  />
                  <span className="text-sm font-medium text-slate-700">分享功能</span>
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 space-x-3">
            <button 
              onClick={() => { setTemplateViewMode('list'); setEditingTemplateId(null); }} 
              className="px-6 py-2.5 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-all"
            >
              取消
            </button>
            <button 
              onClick={handleSaveTemplate}
              className="px-8 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all flex items-center space-x-2"
            >
              <Save size={18} />
              <span>保存模板</span>
            </button>
          </div>
        </div>
      );
    };

    const renderChannelParams = () => {
      const toggleLoginMethod = (id: string) => {
        setChannelParamsForm(prev => ({
          ...prev,
          loginMethods: prev.loginMethods.includes(id) 
            ? prev.loginMethods.filter(m => m !== id)
            : [...prev.loginMethods, id]
        }));
      };

      const togglePaymentMethod = (id: string) => {
        setChannelParamsForm(prev => ({
          ...prev,
          paymentMethods: prev.paymentMethods.includes(id) 
            ? prev.paymentMethods.filter(m => m !== id)
            : [...prev.paymentMethods, id]
        }));
      };

      return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {/* Client Parameters */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-8">
            <h3 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
              <div className="w-1.5 h-4 bg-indigo-500 rounded-full"></div>
              <span>客户端参数</span>
            </h3>
            
            {/* Login Methods */}
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 uppercase">登录方式</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {LOGIN_METHODS.map(method => (
                  <div key={method.id} className={`flex items-center justify-between p-4 border rounded-xl transition-all ${channelParamsForm.loginMethods.includes(method.id) ? 'border-indigo-200 bg-indigo-50/30' : 'border-gray-100 hover:bg-slate-50'}`}>
                    <label className="flex items-center space-x-3 cursor-pointer flex-1">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        checked={channelParamsForm.loginMethods.includes(method.id)}
                        onChange={() => toggleLoginMethod(method.id)}
                      />
                      <span className="font-medium text-slate-700 text-sm">{method.name}</span>
                    </label>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => setEffectModalState({ open: true, method })}
                        className="flex items-center space-x-1 px-2 py-1 text-xs text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                        title="查看效果图"
                      >
                        <Eye size={14} />
                        <span>效果</span>
                      </button>
                      <button 
                        onClick={() => setConfigModalState({ open: true, method: { ...method, type: 'login' } })}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                        title="配置参数"
                      >
                        <Settings size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 uppercase">支付方式</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PAYMENT_METHODS.map(method => (
                  <div key={method.id} className={`flex items-center justify-between p-4 border rounded-xl transition-all ${channelParamsForm.paymentMethods.includes(method.id) ? 'border-indigo-200 bg-indigo-50/30' : 'border-gray-100 hover:bg-slate-50'}`}>
                    <label className="flex items-center space-x-3 cursor-pointer flex-1">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        checked={channelParamsForm.paymentMethods.includes(method.id)}
                        onChange={() => togglePaymentMethod(method.id)}
                      />
                      <span className="font-medium text-slate-700 text-sm">{method.name}</span>
                    </label>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => setEffectModalState({ open: true, method })}
                        className="flex items-center space-x-1 px-2 py-1 text-xs text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                        title="查看效果图"
                      >
                        <Eye size={14} />
                        <span>效果</span>
                      </button>
                      <button 
                        onClick={() => setConfigModalState({ open: true, method: { ...method, type: 'payment' } })}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                        title="配置参数"
                      >
                        <Settings size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Channel Customization Materials */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
            <h3 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
              <div className="w-1.5 h-4 bg-indigo-500 rounded-full"></div>
              <span>渠道定制资料</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">应用图标 (Icon)</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-500 hover:text-indigo-500 hover:bg-indigo-50/50 transition-all cursor-pointer h-40">
                  <Upload size={24} className="mb-2" />
                  <span className="text-xs">点击上传图标 (512x512)</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">闪屏页 (Splash)</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-500 hover:text-indigo-500 hover:bg-indigo-50/50 transition-all cursor-pointer h-40">
                  <Upload size={24} className="mb-2" />
                  <span className="text-xs">点击上传闪屏页 (1920x1080)</span>
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase">渠道描述文案</label>
                <textarea 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none h-24"
                  placeholder="请输入用于该渠道的特殊描述文案..."
                ></textarea>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 space-x-3">
            <button 
              onClick={() => { setTemplateViewMode('list'); setEditingTemplateId(null); }} 
              className="px-6 py-2.5 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-all"
            >
              取消
            </button>
            <button 
              className="px-8 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all flex items-center space-x-2"
            >
              <Save size={18} />
              <span>保存配置</span>
            </button>
          </div>
        </div>
      );
    };

    if (templateViewMode === 'list') {
      return (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button 
              onClick={handleAddTemplate}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-2.5 rounded-2xl flex items-center space-x-2 font-bold transition-all shadow-xl shadow-indigo-100 active:scale-95"
            >
              <Plus size={18} />
              <span>新增模板</span>
            </button>
          </div>
          {renderTemplateList()}
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="flex p-1 bg-slate-100 rounded-xl w-fit">
          <button 
            onClick={() => setPackingTemplateTab('basic-info')} 
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${packingTemplateTab === 'basic-info' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            基本信息
          </button>
          <button 
            onClick={() => setPackingTemplateTab('channel-params')} 
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${packingTemplateTab === 'channel-params' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            渠道参数配置
          </button>
          <button 
            onClick={() => setPackingTemplateTab('plugin-params')} 
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${packingTemplateTab === 'plugin-params' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            插件参数配置
          </button>
        </div>
        
        {packingTemplateTab === 'basic-info' && renderBasicInfo()}
        {packingTemplateTab === 'channel-params' && renderChannelParams()}
        {packingTemplateTab === 'plugin-params' && <div className="p-20 text-center text-slate-400">插件参数配置模块开发中...</div>}
      </div>
    );
  };

  const renderConfigParamModal = () => {
    if (!configModalState.open || !configModalState.method) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800">{configModalState.method.name} 配置</h3>
            <button onClick={() => setConfigModalState({ open: false, method: null })} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">App ID</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="请输入 App ID" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">App Secret</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="请输入 App Secret" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">其他参数 (JSON)</label>
              <textarea className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-24 resize-none" placeholder="{ ... }" />
            </div>
            <div className="flex justify-end pt-2">
              <button onClick={() => setConfigModalState({ open: false, method: null })} className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md shadow-indigo-100 text-sm">保存</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderEffectViewModal = () => {
    if (!effectModalState.open || !effectModalState.method) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800">{effectModalState.method.name} 效果预览</h3>
            <button onClick={() => setEffectModalState({ open: false, method: null })} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
          <div className="p-8 flex flex-col items-center justify-center space-y-4 bg-slate-50">
            <div className="w-64 h-96 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center text-slate-300">
              <ImageIcon size={48} className="mb-2 opacity-50" />
              <span className="text-xs">此处展示 {effectModalState.method.name} 的效果截图</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPackingTask = () => {
    const handleStartPacking = () => {
      // Logic to start packing
      setIsPackingModalOpen(false);
      // Add a mock task
      const newTask: PackingTask = {
        id: `${Date.now()}`,
        templateName: packingTemplates.find(t => t.id === packingForm.templateId)?.name || '未知模板',
        channelName: '新渠道',
        channelId: 'NEW_CHANNEL',
        sdkVersion: 'iDreamSky SDK v1.2.0',
        status: 'pending',
        startTime: new Date().toLocaleString('zh-CN', { hour12: false }),
        finishTime: '-',
        downloadUrl: ''
      };
      setPackingTasks([newTask, ...packingTasks]);
    };

    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">任务序号</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">打包模版</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">渠道(渠道号)</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">渠道SDK(版本)</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">打包状态</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">开始时间</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">完成时间</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">包体地址</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {packingTasks.map((task) => (
                <tr key={task.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-slate-500">{task.id}</td>
                  <td className="px-6 py-4 font-bold text-slate-700">{task.templateName}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-700">{task.channelName}</span>
                      <span className="text-xs text-slate-400 font-mono">{task.channelId}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{task.sdkVersion}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      task.status === 'success' ? 'bg-green-50 text-green-600' :
                      task.status === 'processing' ? 'bg-blue-50 text-blue-600' :
                      task.status === 'failed' ? 'bg-red-50 text-red-600' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {task.status === 'success' ? '成功' :
                       task.status === 'processing' ? '打包中' :
                       task.status === 'failed' ? '失败' : '等待中'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{task.startTime}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{task.finishTime}</td>
                  <td className="px-6 py-4">
                    {task.downloadUrl ? (
                      <a href={task.downloadUrl} className="text-indigo-600 hover:text-indigo-800 flex items-center space-x-1 text-sm font-medium">
                        <Download size={14} />
                        <span>下载</span>
                      </a>
                    ) : (
                      <span className="text-slate-300 text-xs">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-slate-400 hover:text-indigo-600 p-1.5 hover:bg-indigo-50 rounded-lg transition-all" title="上传">
                        <CloudUpload size={16} />
                      </button>
                      <button className="text-slate-400 hover:text-blue-600 p-1.5 hover:bg-blue-50 rounded-lg transition-all" title="重做">
                        <RotateCcw size={16} />
                      </button>
                      <button className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-lg transition-all" title="打包日志">
                        <FileTextIcon size={16} />
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm('确定要删除该任务吗？')) {
                            setPackingTasks(packingTasks.filter(t => t.id !== task.id));
                          }
                        }}
                        className="text-slate-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-all" 
                        title="删除"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {packingTasks.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center text-slate-400 italic">暂无打包任务</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPackingModal = () => {
    if (!isPackingModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800">新建打包任务</h3>
            <button onClick={() => setIsPackingModalOpen(false)} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
          <div className="p-8 space-y-8">
            {/* Master Package Selection */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><Box size={16} /></div>
                <span>选择母包</span>
              </h4>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white transition-all"
                value={packingForm.masterPackageId}
                onChange={e => setPackingForm({...packingForm, masterPackageId: e.target.value})}
              >
                <option value="">请选择母包版本</option>
                {masterVersions.map(v => (
                  <option key={v.id} value={v.id}>{v.versionName} ({v.versionCode}) - {v.packageCount}个包</option>
                ))}
              </select>
            </div>

            {/* Template Selection */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg"><Layers size={16} /></div>
                <span>选择模板</span>
              </h4>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white transition-all"
                value={packingForm.templateId}
                onChange={e => setPackingForm({...packingForm, templateId: e.target.value})}
              >
                <option value="">请选择打包模板</option>
                {packingTemplates.map(t => (
                  <option key={t.id} value={t.id}>{t.name} ({t.channelCount}个渠道)</option>
                ))}
              </select>
            </div>

            {/* Resources Upload */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                <div className="p-1.5 bg-green-50 text-green-600 rounded-lg"><FileCode size={16} /></div>
                <span>上传资源 (可选)</span>
              </h4>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-500 hover:text-indigo-500 hover:bg-indigo-50/50 transition-all cursor-pointer">
                <Upload size={24} className="mb-2" />
                <span className="text-xs">点击上传额外资源文件</span>
                <input type="file" className="hidden" onChange={e => setPackingForm({...packingForm, resources: e.target.files?.[0] || null})} />
              </div>
              {packingForm.resources && (
                <div className="text-xs text-slate-600 flex items-center space-x-2 bg-slate-50 px-3 py-2 rounded-lg">
                  <FileCode size={14} />
                  <span>{packingForm.resources.name}</span>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-50">
              <button 
                onClick={() => setIsPackingModalOpen(false)} 
                className="px-6 py-2.5 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-all mr-3"
              >
                取消
              </button>
              <button 
                onClick={() => {
                  // Handle start packing logic here
                  setIsPackingModalOpen(false);
                  // Add mock task
                  const newTask: PackingTask = {
                    id: `${Date.now()}`,
                    templateName: packingTemplates.find(t => t.id === packingForm.templateId)?.name || '未知模板',
                    channelName: '新渠道',
                    channelId: 'NEW_CHANNEL',
                    sdkVersion: 'iDreamSky SDK v1.2.0',
                    status: 'pending',
                    startTime: new Date().toLocaleString('zh-CN', { hour12: false }),
                    finishTime: '-',
                    downloadUrl: ''
                  };
                  setPackingTasks([newTask, ...packingTasks]);
                }}
                disabled={!packingForm.masterPackageId || !packingForm.templateId}
                className="px-8 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <Play size={18} />
                <span>开始打包</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeSubId) {
      case 'packing-version': return renderAppVersionManagement();
      case 'packing-master': return renderMasterPackageManagement();
      case 'packing-template': return renderPackingTemplate();
      case 'packing-task': return renderPackingTask();
      default: return <div className="p-20 text-center text-slate-400">该模块正在开发中...</div>;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 pb-32">
      {renderModal()}
      
      {/* Game Selector - Global for Channel Packing Module */}
      <div className="flex flex-col space-y-3 animate-in fade-in slide-in-from-left-2 duration-500">
        <div className="flex items-center space-x-2 text-slate-400">
          <Gamepad2 size={16} />
          <span className="text-[10px] font-bold uppercase tracking-widest">当前管理游戏</span>
        </div>
        <div className="relative w-72">
          <select 
            value={selectedGameId}
            onChange={(e) => setSelectedGameId(e.target.value)}
            className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-slate-700 shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer transition-all hover:border-indigo-200"
          >
            {GAMES.map(g => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
          <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        </div>
      </div>

      <div className="flex justify-between items-end border-b border-gray-100 pb-8 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">{currentTitle}</h1>
          <p className="text-slate-500 font-medium">管理游戏的应用版本、母包及打包配置</p>
        </div>
        <div className="flex items-center space-x-3">
          {activeSubId === 'packing-version' && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-2.5 rounded-2xl flex items-center space-x-2 font-bold transition-all shadow-xl shadow-indigo-100 active:scale-95"
            >
              <Plus size={18} />
              <span>新增版本</span>
            </button>
          )}
          {activeSubId === 'packing-task' && (
            <button 
              onClick={() => setIsPackingModalOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-2.5 rounded-2xl flex items-center space-x-2 font-bold transition-all shadow-xl shadow-indigo-100 active:scale-95"
            >
              <Play size={18} />
              <span>打包</span>
            </button>
          )}
        </div>
      </div>
      <div className="min-w-0">{renderContent()}</div>
      {renderUploadModal()}
      {renderPackageDetailsModal()}
      {renderConfigParamModal()}
      {renderEffectViewModal()}
      {renderPackingModal()}
    </div>
  );
};

export default ChannelPacking;
