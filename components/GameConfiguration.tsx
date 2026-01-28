import React, { useState } from 'react';
import { 
  ShieldCheck, 
  LogIn, 
  CreditCard, 
  PowerOff, 
  MessageSquareText,
  Save,
  Info,
  ChevronRight,
  Settings,
  Plus,
  Trash2,
  Lock,
  Smartphone,
  CheckCircle2,
  ExternalLink,
  FileText,
  ClipboardList,
  ShieldAlert,
  Share2,
  Server,
  UserCheck,
  ChevronDown,
  Search,
  Undo2,
  Redo2,
  Star,
  Type as TypeIcon,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Palette,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Image as ImageIcon,
  Link as LinkIcon,
  Table as TableIcon,
  History,
  Maximize2,
  TriangleAlert,
  Sparkles,
  ArrowLeft,
  Eye,
  Key,
  Shield,
  FileCode,
  Globe,
  Pencil,
  X,
  CreditCard as PaymentIcon,
  BellRing,
  Package,
  Tags,
  MessageSquare,
  PenTool,
  Database,
  Gamepad2
} from 'lucide-react';

interface GameConfigurationProps {
  activeSubId: string;
}

type PolicySubModule = 'realname' | 'privacy';
type PaymentSubModule = 'params' | 'callback' | 'items';
type SmsSubModule = 'signature' | 'provider';
type SmsProviderTab = 'verification' | 'marketing' | 'notification';
type PrivacyTab = 'age' | 'agreements' | 'collected' | 'permissions' | 'backend' | 'thirdparty';
type RealNameMethod = 'zxb' | 'none';

interface LoginConfig {
  id: string;
  type: '一键登录' | '微信登录' | '抖音小游戏';
  status: '待配置' | '已完成';
  appKey: string;
  appSecret: string;
  privateKey: string;
  platform: 'ios';
  appType: 'online';
  remarks: string;
}

interface PaymentConfig {
  id: string;
  type: string;
  callbackUrl: string;
  platform: string;
  identifier: string;
  status: '待配置' | '已完成';
  appId: string;
  mchId: string;
  apiKey: string;
  remarks: string;
}

interface ItemConfig {
  id: string;
  name: string;
  identifier: string;
  price: string;
  type: string;
  description: string;
}

interface ShutdownConfig {
  id: string;
  register: boolean;
  loginRegister: boolean;
  payment: boolean;
  selectedChannels: string[];
}

interface SmsSignature {
  id: string;
  subject: string;
  signature: string;
}

interface SmsProviderConfig {
  provider: string;
  params: string;
}

const GAMES = [
  { id: 'G-1001', name: '龙之魂：起源' },
  { id: 'G-1002', name: '梦幻庄园 3D' },
  { id: 'G-1003', name: '星际争霸：移动版' },
  { id: 'G-1004', name: '幻影传说' }
];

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

const GameConfiguration: React.FC<GameConfigurationProps> = ({ activeSubId }) => {
  const [selectedGameId, setSelectedGameId] = useState(GAMES[0].id);
  const [activePolicySub, setActivePolicySub] = useState<PolicySubModule>('privacy');
  const [activePaymentSub, setActivePaymentSub] = useState<PaymentSubModule>('params');
  const [activeSmsSub, setActiveSmsSub] = useState<SmsSubModule>('signature');
  const [activeSmsProviderTab, setActiveSmsProviderTab] = useState<SmsProviderTab>('verification');
  const [privacyTab, setPrivacyTab] = useState<PrivacyTab>('age');
  const [realNameMethod, setRealNameMethod] = useState<RealNameMethod>('zxb');

  // Common View State
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [configType, setConfigType] = useState<'login' | 'payment' | 'item' | 'sms-sig' | 'shutdown'>('login');

  // Login Parameters States
  const [loginConfigs, setLoginConfigs] = useState<LoginConfig[]>([
    {
      id: 'L-001',
      type: '微信登录',
      status: '已完成',
      appKey: 'wx_8822114455',
      appSecret: 'as_fedcba0987654321',
      privateKey: 'pk_zxcvbnm123',
      platform: 'ios',
      appType: 'online',
      remarks: '生产环境正式登录参数'
    },
    {
      id: 'L-002',
      type: '抖音小游戏',
      status: '待配置',
      appKey: '',
      appSecret: '',
      privateKey: '',
      platform: 'ios',
      appType: 'online',
      remarks: ''
    }
  ]);
  const [selectedLogin, setSelectedLogin] = useState<LoginConfig | null>(null);
  const [loginFormData, setLoginFormData] = useState<Partial<LoginConfig>>({
    type: '一键登录',
    status: '待配置',
    platform: 'ios',
    appType: 'online',
    appKey: '',
    appSecret: '',
    privateKey: '',
    remarks: ''
  });

  // Payment Parameters States
  const [paymentConfigs, setPaymentConfigs] = useState<PaymentConfig[]>([
    {
      id: 'P-001',
      type: '微信支付',
      callbackUrl: 'https://api.game.com/pay/wx/callback',
      platform: 'ios',
      identifier: 'WX_PAY',
      status: '已完成',
      appId: 'wx_pay_882211',
      mchId: 'mch_99001122',
      apiKey: 'key_abcdef123456',
      remarks: '正式环境支付参数'
    },
    {
      id: 'P-002',
      type: '支付宝支付',
      callbackUrl: 'https://api.game.com/pay/ali/callback',
      platform: 'ios',
      identifier: 'ALIPAY',
      status: '待配置',
      appId: 'ali_pay_556677',
      mchId: 'pid_44332211',
      apiKey: 'key_zyx987654',
      remarks: '沙箱环境测试'
    }
  ]);
  const [selectedPayment, setSelectedPayment] = useState<PaymentConfig | null>(null);
  const [paymentFormData, setPaymentFormData] = useState<Partial<PaymentConfig>>({
    type: '微信支付',
    callbackUrl: '',
    platform: 'ios',
    identifier: 'WX_PAY',
    status: '待配置',
    appId: '',
    mchId: '',
    apiKey: '',
    remarks: ''
  });

  // Item Management States
  const [itemConfigs, setItemConfigs] = useState<ItemConfig[]>([
    {
      id: 'I-001',
      name: '60 钻石',
      identifier: 'gem_60',
      price: '6.00',
      type: '可消耗',
      description: '游戏内基础货币，用于购买日常道具'
    },
    {
      id: 'I-002',
      name: '新手特惠礼包',
      identifier: 'bundle_newbie',
      price: '1.00',
      type: '限购一次',
      description: '内含大量资源，仅限新账号购买'
    }
  ]);
  const [selectedItem, setSelectedItem] = useState<ItemConfig | null>(null);
  const [itemFormData, setItemFormData] = useState<Partial<ItemConfig>>({
    name: '',
    identifier: '',
    price: '',
    type: '可消耗',
    description: ''
  });

  // SMS Module States
  const [smsSignatures, setSmsSignatures] = useState<SmsSignature[]>([
    { id: 'S-001', subject: '创梦天地科技', signature: '【创梦天地】' },
    { id: 'S-002', subject: '龙之魂项目组', signature: '【龙之魂】' }
  ]);
  const [selectedSmsSig, setSelectedSmsSig] = useState<SmsSignature | null>(null);
  const [smsSigFormData, setSmsSigFormData] = useState<Partial<SmsSignature>>({
    subject: '',
    signature: ''
  });

  const [smsProviders, setSmsProviders] = useState<Record<SmsProviderTab, SmsProviderConfig>>({
    verification: { provider: '阿里云', params: '{"accessKey": "AK...", "templateCode": "SMS_123"}' },
    marketing: { provider: '腾讯云', params: '{"secretId": "SID...", "signName": "Marketing"}' },
    notification: { provider: '网易云信', params: '{"appKey": "NK...", "nonce": "..."}' }
  });

  // Global Callback Address State
  const [arrivalNotifyUrl, setArrivalNotifyUrl] = useState('https://game-server.example.com/api/v1/payment/notify');

  // Shutdown Module States
  const [shutdownConfigs, setShutdownConfigs] = useState<ShutdownConfig[]>([
    {
      id: 'SD-001',
      register: true,
      loginRegister: false,
      payment: true,
      selectedChannels: ['SJ0S0N50201 4399网游联运', 'MBGKS01000 快手01000']
    }
  ]);

  const [selectedShutdown, setSelectedShutdown] = useState<ShutdownConfig | null>(null);
  const [shutdownFormData, setShutdownFormData] = useState<Partial<ShutdownConfig>>({
    register: false,
    loginRegister: false,
    payment: false,
    selectedChannels: []
  });

  const [channelSearch, setChannelSearch] = useState({ source: '', target: '' });
  const [sourceSelected, setSourceSelected] = useState<string[]>([]);
  const [targetSelected, setTargetSelected] = useState<string[]>([]);

  const privacyModules = [
    { id: 'age', label: '适龄提示', icon: <UserCheck size={18} /> },
    { id: 'agreements', label: '隐私政策 & 用户协议', icon: <FileText size={18} /> },
    { id: 'collected', label: '已收集个人信息清单', icon: <ClipboardList size={18} /> },
    { id: 'permissions', label: '权限清单', icon: <ShieldAlert size={18} /> },
    { id: 'backend', label: '隐私权限管理后台', icon: <Server size={18} /> },
    { id: 'thirdparty', label: '与第三方共享个人信息清单', icon: <Share2 size={18} /> },
  ];

  const subModuleTitles: Record<string, string> = {
    'config-policy': '政策配置',
    'config-login': '登录参数',
    'config-payment': '支付参数',
    'config-shutdown': '关停',
    'config-sms': '短信'
  };

  const currentTitle = subModuleTitles[activeSubId] || '配置中心';

  const getLoginIdentifier = (type: string) => {
    switch (type) {
      case '微信登录': return 'WX_UNION_APPLET';
      case '抖音小游戏': return 'DY_MINI_GAME';
      case '一键登录': return 'ONE_CLICK_LOGIN';
      default: return '-';
    }
  };

  const getPaymentIdentifier = (type: string) => {
    switch (type) {
      case '微信支付': return 'WX_PAY';
      case '支付宝支付': return 'ALIPAY';
      case 'Apple Pay': return 'APPLE_PAY';
      default: return 'OTHER_PAY';
    }
  };

  const handleSaveLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newConfig: LoginConfig = {
        ...(loginFormData as LoginConfig),
        status: '已完成',
        id: `L-${Math.floor(100 + Math.random() * 900)}`,
      };
      setLoginConfigs([newConfig, ...loginConfigs]);
    } else if (modalMode === 'edit' && selectedLogin) {
      const updated: LoginConfig[] = loginConfigs.map(cfg => 
        cfg.id === selectedLogin.id ? ({ ...cfg, ...loginFormData, status: '已完成' } as LoginConfig) : cfg
      );
      setLoginConfigs(updated);
    }
    setIsModalOpen(false);
  };

  const handleSavePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newConfig: PaymentConfig = {
        ...(paymentFormData as PaymentConfig),
        identifier: getPaymentIdentifier(paymentFormData.type || ''),
        status: '已完成',
        id: `P-${Math.floor(100 + Math.random() * 900)}`,
      };
      setPaymentConfigs([newConfig, ...paymentConfigs]);
    } else if (modalMode === 'edit' && selectedPayment) {
      const updated: PaymentConfig[] = paymentConfigs.map(cfg => 
        cfg.id === selectedPayment.id ? ({ ...cfg, ...paymentFormData, identifier: getPaymentIdentifier(paymentFormData.type || ''), status: '已完成' } as PaymentConfig) : cfg
      );
      setPaymentConfigs(updated);
    }
    setIsModalOpen(false);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newConfig: ItemConfig = {
        ...(itemFormData as ItemConfig),
        id: `I-${Math.floor(100 + Math.random() * 900)}`,
      };
      setItemConfigs([newConfig, ...itemConfigs]);
    } else if (modalMode === 'edit' && selectedItem) {
      const updated: ItemConfig[] = itemConfigs.map(cfg => 
        cfg.id === selectedItem.id ? ({ ...cfg, ...itemFormData } as ItemConfig) : cfg
      );
      setItemConfigs(updated);
    }
    setIsModalOpen(false);
  };

  const handleSaveSmsSig = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newSig: SmsSignature = {
        ...(smsSigFormData as SmsSignature),
        id: `S-${Math.floor(100 + Math.random() * 900)}`,
      };
      setSmsSignatures([newSig, ...smsSignatures]);
    } else if (modalMode === 'edit' && selectedSmsSig) {
      const updated = smsSignatures.map(s => s.id === selectedSmsSig.id ? ({ ...s, ...smsSigFormData } as SmsSignature) : s);
      setSmsSignatures(updated);
    }
    setIsModalOpen(false);
  };

  const handleSaveShutdown = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newConfig: ShutdownConfig = {
        ...(shutdownFormData as ShutdownConfig),
        id: `SD-${Math.floor(100 + Math.random() * 900)}`,
      };
      setShutdownConfigs([newConfig, ...shutdownConfigs]);
    } else if (modalMode === 'edit' && selectedShutdown) {
      const updated = shutdownConfigs.map(cfg => 
        cfg.id === selectedShutdown.id ? ({ ...cfg, ...shutdownFormData } as ShutdownConfig) : cfg
      );
      setShutdownConfigs(updated);
    }
    setIsModalOpen(false);
  };

  const handleDeleteLogin = (id: string, type: string) => {
    if (window.confirm(`确定要移除 ${type} 的配置参数吗？移除后将无法恢复。`)) {
      setLoginConfigs(loginConfigs.filter(item => item.id !== id));
    }
  };

  const handleDeletePayment = (id: string, type: string) => {
    if (window.confirm(`确定要移除 ${type} 的支付参数吗？移除后将无法恢复。`)) {
      setPaymentConfigs(paymentConfigs.filter(item => item.id !== id));
    }
  };

  const handleDeleteItem = (id: string, name: string) => {
    if (window.confirm(`确定要移除道具 "${name}" 吗？移除后将无法恢复。`)) {
      setItemConfigs(itemConfigs.filter(item => item.id !== id));
    }
  };

  const handleDeleteShutdown = (id: string) => {
    if (window.confirm(`确定要移除该关停策略吗？移除后将无法恢复。`)) {
      setShutdownConfigs(shutdownConfigs.filter(item => item.id !== id));
    }
  };

  const renderModal = () => {
    if (!isModalOpen) return null;

    const renderLoginForm = () => (
      <form onSubmit={handleSaveLogin} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">登录方式</label>
            <select 
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
              value={loginFormData.type}
              onChange={e => setLoginFormData({...loginFormData, type: e.target.value as any})}
            >
              <option value="微信登录">微信登录</option>
              <option value="抖音小游戏">抖音小游戏</option>
              <option value="一键登录">一键登录</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">平台</label>
            <select 
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
              value={loginFormData.platform}
              onChange={e => setLoginFormData({...loginFormData, platform: e.target.value as any})}
            >
              <option value="ios">iOS</option>
            </select>
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase">App Key</label>
          <input 
            type="text" 
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
            value={loginFormData.appKey}
            onChange={e => setLoginFormData({...loginFormData, appKey: e.target.value})}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase">App Secret</label>
          <input 
            type="text" 
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
            value={loginFormData.appSecret}
            onChange={e => setLoginFormData({...loginFormData, appSecret: e.target.value})}
          />
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-500 font-medium text-sm">取消</button>
          <button type="submit" className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md shadow-indigo-100 text-sm">保存</button>
        </div>
      </form>
    );

    const renderPaymentForm = () => (
      <form onSubmit={handleSavePayment} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">支付方式</label>
            <select 
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
              value={paymentFormData.type}
              onChange={e => setPaymentFormData({...paymentFormData, type: e.target.value})}
            >
              <option value="微信支付">微信支付</option>
              <option value="支付宝支付">支付宝支付</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">App ID</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
              value={paymentFormData.appId}
              onChange={e => setPaymentFormData({...paymentFormData, appId: e.target.value})}
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase">商户号 (MCH ID)</label>
          <input 
            type="text" 
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
            value={paymentFormData.mchId}
            onChange={e => setPaymentFormData({...paymentFormData, mchId: e.target.value})}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase">API Key</label>
          <input 
            type="text" 
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
            value={paymentFormData.apiKey}
            onChange={e => setPaymentFormData({...paymentFormData, apiKey: e.target.value})}
          />
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-500 font-medium text-sm">取消</button>
          <button type="submit" className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md shadow-indigo-100 text-sm">保存</button>
        </div>
      </form>
    );

    const renderItemForm = () => (
      <form onSubmit={handleSaveItem} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">道具名称</label>
            <input 
              required
              type="text" 
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
              value={itemFormData.name}
              onChange={e => setItemFormData({...itemFormData, name: e.target.value})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">道具标识</label>
            <input 
              required
              type="text" 
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
              value={itemFormData.identifier}
              onChange={e => setItemFormData({...itemFormData, identifier: e.target.value})}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">价格 (元)</label>
            <input 
              required
              type="text" 
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
              value={itemFormData.price}
              onChange={e => setItemFormData({...itemFormData, price: e.target.value})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase">道具类型</label>
            <select 
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
              value={itemFormData.type}
              onChange={e => setItemFormData({...itemFormData, type: e.target.value})}
            >
              <option value="可消耗">可消耗</option>
              <option value="限购一次">限购一次</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-500 font-medium text-sm">取消</button>
          <button type="submit" className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md shadow-indigo-100 text-sm">保存</button>
        </div>
      </form>
    );

    const renderSmsSigForm = () => (
      <form onSubmit={handleSaveSmsSig} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase">主体名称</label>
          <input 
            required
            type="text" 
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
            value={smsSigFormData.subject}
            onChange={e => setSmsSigFormData({...smsSigFormData, subject: e.target.value})}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase">短信签名</label>
          <input 
            required
            type="text" 
            placeholder="例如：【创梦天地】"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
            value={smsSigFormData.signature}
            onChange={e => setSmsSigFormData({...smsSigFormData, signature: e.target.value})}
          />
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-500 font-medium text-sm">取消</button>
          <button type="submit" className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md shadow-indigo-100 text-sm">保存</button>
        </div>
      </form>
    );

    const renderShutdownForm = () => {
      const availableChannels = ALL_CHANNELS.filter(c => !shutdownFormData.selectedChannels?.includes(c));
      const filteredSource = availableChannels.filter(c => c.toLowerCase().includes(channelSearch.source.toLowerCase()));
      const filteredTarget = (shutdownFormData.selectedChannels || []).filter(c => c.toLowerCase().includes(channelSearch.target.toLowerCase()));

      const handleAddChannels = () => {
        setShutdownFormData({
          ...shutdownFormData,
          selectedChannels: [...(shutdownFormData.selectedChannels || []), ...sourceSelected]
        });
        setSourceSelected([]);
      };

      const handleRemoveChannels = () => {
        setShutdownFormData({
          ...shutdownFormData,
          selectedChannels: (shutdownFormData.selectedChannels || []).filter(c => !targetSelected.includes(c))
        });
        setTargetSelected([]);
      };

      return (
        <form onSubmit={handleSaveShutdown} className="space-y-6">
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-500 uppercase">关停功能</label>
            <div className="flex flex-wrap gap-6 p-3 bg-slate-50 rounded-xl">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-500" checked={shutdownFormData.register} onChange={e => setShutdownFormData({...shutdownFormData, register: e.target.checked})} />
                <span className="text-sm text-slate-600">注册</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-500" checked={shutdownFormData.loginRegister} onChange={e => setShutdownFormData({...shutdownFormData, loginRegister: e.target.checked})} />
                <span className="text-sm text-slate-600">登录注册</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-500" checked={shutdownFormData.payment} onChange={e => setShutdownFormData({...shutdownFormData, payment: e.target.checked})} />
                <span className="text-sm text-slate-600">支付</span>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-500 uppercase">渠道号</label>
            <div className="flex items-center space-x-2">
              <div className="flex-1 border border-gray-200 rounded-lg overflow-hidden h-[300px] flex flex-col">
                <div className="p-2 bg-slate-50 border-b border-gray-200 text-[10px] font-bold text-slate-400 uppercase">源列表</div>
                <div className="p-2 border-b border-gray-100">
                  <input type="text" placeholder="搜索" className="w-full px-2 py-1 text-xs border border-gray-100 rounded" value={channelSearch.source} onChange={e => setChannelSearch({...channelSearch, source: e.target.value})} />
                </div>
                <div className="flex-1 overflow-y-auto p-1">
                  {filteredSource.map(c => (
                    <label key={c} className="flex items-center space-x-2 p-1 hover:bg-slate-50 rounded cursor-pointer">
                      <input type="checkbox" className="w-3 h-3" checked={sourceSelected.includes(c)} onChange={() => setSourceSelected(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])} />
                      <span className="text-[11px] text-slate-600 truncate">{c}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex flex-col space-y-2">
                <button type="button" onClick={handleAddChannels} disabled={sourceSelected.length === 0} className="p-1 border border-gray-200 rounded hover:bg-slate-50 disabled:opacity-30"><ChevronRight size={16} /></button>
                <button type="button" onClick={handleRemoveChannels} disabled={targetSelected.length === 0} className="p-1 border border-gray-200 rounded hover:bg-slate-50 disabled:opacity-30"><ChevronRight size={16} className="rotate-180" /></button>
              </div>
              <div className="flex-1 border border-gray-200 rounded-lg overflow-hidden h-[300px] flex flex-col">
                <div className="p-2 bg-slate-50 border-b border-gray-200 text-[10px] font-bold text-slate-400 uppercase">目标列表</div>
                <div className="p-2 border-b border-gray-100">
                  <input type="text" placeholder="搜索" className="w-full px-2 py-1 text-xs border border-gray-200 rounded" value={channelSearch.target} onChange={e => setChannelSearch({...channelSearch, target: e.target.value})} />
                </div>
                <div className="flex-1 overflow-y-auto p-1">
                  {filteredTarget.map(c => (
                    <label key={c} className="flex items-center space-x-2 p-1 hover:bg-slate-50 rounded cursor-pointer">
                      <input type="checkbox" className="w-3 h-3" checked={targetSelected.includes(c)} onChange={() => setTargetSelected(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])} />
                      <span className="text-[11px] text-slate-600 truncate">{c}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-50">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-500 font-medium text-sm">取消</button>
            <button type="submit" className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md shadow-indigo-100 text-sm">保存</button>
          </div>
        </form>
      );
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className={`bg-white rounded-2xl shadow-2xl border border-gray-100 w-full ${configType === 'shutdown' ? 'max-w-2xl' : 'max-w-lg'} overflow-hidden animate-in zoom-in-95 duration-200`}>
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800">
              {modalMode === 'add' ? '新增' : '编辑'}
              {configType === 'login' ? '登录配置' : configType === 'payment' ? '支付配置' : configType === 'item' ? '道具配置' : configType === 'sms-sig' ? '短信签名' : '关停策略'}
            </h3>
            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
          </div>
          <div className="p-6 max-h-[85vh] overflow-y-auto">
            {configType === 'login' && renderLoginForm()}
            {configType === 'payment' && renderPaymentForm()}
            {configType === 'item' && renderItemForm()}
            {configType === 'sms-sig' && renderSmsSigForm()}
            {configType === 'shutdown' && renderShutdownForm()}
          </div>
        </div>
      </div>
    );
  };

  const renderRealNameAuth = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center space-x-2">
          <div className="w-1.5 h-4 bg-indigo-500 rounded-full"></div>
          <span>实名认证方案</span>
        </h3>
        <div className="space-y-8">
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-600">验证方式</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRealNameMethod('zxb')}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  realNameMethod === 'zxb' ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200' : 'bg-white border-gray-100 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${realNameMethod === 'zxb' ? 'border-indigo-600' : 'border-gray-300'}`}>
                    {realNameMethod === 'zxb' && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div>}
                  </div>
                  <span className={`text-sm font-medium ${realNameMethod === 'zxb' ? 'text-indigo-900' : 'text-slate-600'}`}>中宣部实名认证系统</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 bg-indigo-100 text-indigo-600 rounded font-bold">推荐</span>
              </button>
              <button
                type="button"
                onClick={() => setRealNameMethod('none')}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  realNameMethod === 'none' ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200' : 'bg-white border-gray-100 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${realNameMethod === 'none' ? 'border-indigo-600' : 'border-gray-300'}`}>
                    {realNameMethod === 'none' && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div>}
                  </div>
                  <span className={`text-sm font-medium ${realNameMethod === 'none' ? 'text-indigo-900' : 'text-slate-600'}`}>不验证</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAgeRating = () => (
    <div className="flex flex-col h-full bg-[#f8faff] animate-in fade-in duration-500 overflow-y-auto">
      <div className="mx-6 mt-6 mb-8 px-6 py-4 bg-[#7685fb] text-white rounded-2xl flex items-center space-x-3 shadow-lg shadow-indigo-200/50">
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"><Info size={20} className="text-white" /></div>
        <p className="text-[13px] font-medium tracking-wide">根据公司政策要求，适龄提示内容，目前仅支持公司发行主体应用。</p>
      </div>
      <div className="flex-1 bg-white rounded-t-[40px] shadow-[0_-8px_30px_rgb(0,0,0,0.04)] px-10 py-8 space-y-10">
        <div className="flex items-center space-x-12 border-b border-gray-100">
          <button className="pb-3 text-[14px] font-bold text-[#5865f2] border-b-4 border-[#5865f2] px-1 relative">创梦天地</button>
          <button className="pb-3 text-[14px] font-medium text-slate-400 hover:text-slate-600 transition-colors px-1">第三方主体</button>
        </div>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2"><div className="w-1.5 h-4 bg-[#5865f2] rounded-full"></div><h4 className="text-[15px] font-bold text-slate-800">适龄提示 - 正文</h4></div>
          </div>
          <div className="border border-gray-200 rounded-2xl shadow-sm overflow-hidden bg-white p-12 min-h-[400px]">
            <h3 className="text-center font-bold text-[18px] text-slate-800 mb-12 tracking-[0.2em]">适龄提示</h3>
            <div className="space-y-8 text-[14px] text-slate-700 leading-relaxed font-medium">
              <p>本游戏建议年满16周岁及以上的用户使用。我们鼓励未成年人在家长 or 法定监护人的指导下进行健康游戏。</p>
              <p>本游戏专门为青少年玩家设计，强调竞技体育精神和公平竞争。游戏中包含少量幻想暴力元素，且均为卡通化呈现。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrivacyCompliance = () => (
    <div className="flex h-[800px] bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="w-[320px] bg-white flex-shrink-0 border-r border-indigo-50/50 flex flex-col">
        <div className="px-8 py-10">
          <h4 className="text-[16px] font-bold text-indigo-900 flex items-center space-x-3">
            <div className="p-2 bg-indigo-50 rounded-xl text-indigo-500"><ShieldCheck size={20} /></div>
            <span>隐私合规选项</span>
          </h4>
        </div>
        <nav className="flex-1 space-y-1 px-4">
          {privacyModules.map(item => (
            <button key={item.id} onClick={() => setPrivacyTab(item.id as PrivacyTab)} className={`w-full flex items-center space-x-4 px-6 py-5 text-left transition-all duration-300 rounded-2xl ${privacyTab === item.id ? 'bg-indigo-50/60 text-[#5865f2] font-bold shadow-sm' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}>
              <span className={`transition-colors ${privacyTab === item.id ? 'text-[#5865f2]' : 'text-slate-300'}`}>{item.icon}</span>
              <span className="text-[13px] tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="flex-1 bg-white overflow-hidden">
        {privacyTab === 'age' ? renderAgeRating() : <div className="p-20 text-center text-slate-400">模块正在更新...</div>}
      </div>
    </div>
  );

  const renderSmsSignature = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 border-b border-gray-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">主体名称</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">短信签名</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {smsSignatures.map((sig) => (
              <tr key={sig.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-700">{sig.subject}</td>
                <td className="px-6 py-4 text-sm text-slate-500">{sig.signature}</td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => {
                      setSelectedSmsSig(sig);
                      setSmsSigFormData({...sig});
                      setModalMode('edit');
                      setConfigType('sms-sig');
                      setIsModalOpen(true);
                    }}
                    className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-lg transition-all"
                  >
                    <Pencil size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSmsProvider = () => {
    const currentConfig = smsProviders[activeSmsProviderTab];
    const updateConfig = (key: keyof SmsProviderConfig, val: string) => {
      setSmsProviders({
        ...smsProviders,
        [activeSmsProviderTab]: { ...currentConfig, [key]: val }
      });
    };

    return (
      <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex space-x-8 border-b border-gray-100 mb-8">
            <button onClick={() => setActiveSmsProviderTab('verification')} className={`pb-4 text-sm font-bold transition-all relative ${activeSmsProviderTab === 'verification' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
              验证码短信
              {activeSmsProviderTab === 'verification' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"></div>}
            </button>
            <button onClick={() => setActiveSmsProviderTab('marketing')} className={`pb-4 text-sm font-bold transition-all relative ${activeSmsProviderTab === 'marketing' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
              营销短信
              {activeSmsProviderTab === 'marketing' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"></div>}
            </button>
            <button onClick={() => setActiveSmsProviderTab('notification')} className={`pb-4 text-sm font-bold transition-all relative ${activeSmsProviderTab === 'notification' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
              通知短信
              {activeSmsProviderTab === 'notification' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"></div>}
            </button>
          </div>

          <div className="max-w-3xl space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 flex items-center space-x-2">
                  <Database size={16} className="text-indigo-500" />
                  <span>短信供应商</span>
                </label>
                <select 
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 bg-white transition-all cursor-pointer"
                  value={currentConfig.provider}
                  onChange={(e) => updateConfig('provider', e.target.value)}
                >
                  <option value="阿里云">阿里云</option>
                  <option value="腾讯云">腾讯云</option>
                  <option value="网易云信">网易云信</option>
                  <option value="华为云">华为云</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 flex items-center space-x-2">
                <Server size={16} className="text-indigo-500" />
                <span>服务端参数 (JSON 格式)</span>
              </label>
              <textarea 
                rows={6} 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm transition-all bg-slate-50 focus:bg-white resize-none"
                placeholder='{"accessKey": "...", "secret": "..."}'
                value={currentConfig.params}
                onChange={(e) => updateConfig('params', e.target.value)}
              />
              <p className="text-[11px] text-slate-400">请输入对应供应商提供的 API 调用参数，确保格式为有效的 JSON。</p>
            </div>

            <div className="flex justify-end pt-4">
              <button className="px-8 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all flex items-center space-x-2">
                <Save size={18} />
                <span>保存配置</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSms = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex p-1 bg-slate-100 rounded-xl w-fit">
        <button 
          onClick={() => setActiveSmsSub('signature')} 
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center space-x-2 ${activeSmsSub === 'signature' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <PenTool size={16} />
          <span>短信签名</span>
        </button>
        <button 
          onClick={() => setActiveSmsSub('provider')} 
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center space-x-2 ${activeSmsSub === 'provider' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Database size={16} />
          <span>短信供应商</span>
        </button>
      </div>
      {activeSmsSub === 'signature' ? renderSmsSignature() : renderSmsProvider()}
    </div>
  );

  const renderLogin = () => {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">登录方式</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">标识</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">状态</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loginConfigs.map((cfg) => (
                <tr key={cfg.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-700">{cfg.type}</td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-400">{getLoginIdentifier(cfg.type)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${cfg.status === '已完成' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>{cfg.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button onClick={() => { setSelectedLogin(cfg); setLoginFormData({...cfg}); setModalMode('edit'); setConfigType('login'); setIsModalOpen(true); }} className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-lg transition-all"><Settings size={18} /></button>
                      <button onClick={() => handleDeleteLogin(cfg.id, cfg.type)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderItemsSub = () => {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">道具名称</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">道具标识</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {itemConfigs.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-700">{item.name}</td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-400">{item.identifier}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button onClick={() => { setSelectedItem(item); setItemFormData({...item}); setModalMode('edit'); setConfigType('item'); setIsModalOpen(true); }} className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-lg transition-all"><Settings size={18} /></button>
                      <button onClick={() => handleDeleteItem(item.id, item.name)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPaymentSub = () => {
    if (activePaymentSub === 'callback') {
      return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
            <div className="flex items-center space-x-3">
               <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><BellRing size={24} /></div>
               <div><h3 className="text-lg font-bold text-slate-800">到账通知配置</h3></div>
            </div>
            <div className="space-y-4 max-w-2xl">
              <label className="text-sm font-semibold text-slate-600">到账通知地址 (Notify URL) <span className="text-red-500">*</span></label>
              <div className="flex space-x-2">
                <input type="url" className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none" value={arrivalNotifyUrl} onChange={(e) => setArrivalNotifyUrl(e.target.value)} />
                <button className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-all">保存</button>
              </div>
            </div>
          </div>
        </div>
      );
    }
    if (activePaymentSub === 'items') return renderItemsSub();
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">支付方式</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">配置状态</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paymentConfigs.map((cfg) => (
                <tr key={cfg.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-700">{cfg.type}</td>
                  <td className="px-6 py-4"><span className={`px-2 py-0.5 rounded text-[10px] font-bold ${cfg.status === '已完成' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>{cfg.status}</span></td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button onClick={() => { setSelectedPayment(cfg); setPaymentFormData({...cfg}); setModalMode('edit'); setConfigType('payment'); setIsModalOpen(true); }} className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-lg transition-all"><Settings size={18} /></button>
                      <button onClick={() => handleDeletePayment(cfg.id, cfg.type)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPayment = () => {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex p-1 bg-slate-100 rounded-xl w-fit">
          <button onClick={() => setActivePaymentSub('params')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activePaymentSub === 'params' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>支付参数</button>
          <button onClick={() => setActivePaymentSub('callback')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activePaymentSub === 'callback' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>回调地址</button>
          <button onClick={() => setActivePaymentSub('items')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activePaymentSub === 'items' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>道具管理</button>
        </div>
        {renderPaymentSub()}
      </div>
    );
  };

  const renderPolicy = () => (
    <div className="space-y-8">
      <div className="flex p-1 bg-slate-100 rounded-xl w-fit">
        <button onClick={() => setActivePolicySub('privacy')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activePolicySub === 'privacy' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>隐私合规</button>
        <button onClick={() => setActivePolicySub('realname')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activePolicySub === 'realname' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>实名认证</button>
      </div>
      {activePolicySub === 'privacy' ? renderPrivacyCompliance() : renderRealNameAuth()}
    </div>
  );

  const renderShutdown = () => {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">渠道</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">关停功能</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {shutdownConfigs.map((cfg) => (
                <tr key={cfg.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1 max-w-md">
                      {cfg.selectedChannels.length > 0 ? (
                        cfg.selectedChannels.map(c => (
                          <span key={c} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] truncate max-w-[120px]">{c}</span>
                        ))
                      ) : (
                        <span className="text-slate-300 text-xs italic">未选择渠道</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      {cfg.register && <span className="px-2 py-0.5 bg-red-50 text-red-600 rounded text-[10px] font-bold">注册</span>}
                      {cfg.loginRegister && <span className="px-2 py-0.5 bg-red-50 text-red-600 rounded text-[10px] font-bold">登录注册</span>}
                      {cfg.payment && <span className="px-2 py-0.5 bg-red-50 text-red-600 rounded text-[10px] font-bold">支付</span>}
                      {!cfg.register && !cfg.loginRegister && !cfg.payment && <span className="text-slate-300 text-xs italic">无</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => { 
                          setSelectedShutdown(cfg); 
                          setShutdownFormData({...cfg}); 
                          setModalMode('edit'); 
                          setConfigType('shutdown'); 
                          setIsModalOpen(true); 
                        }} 
                        className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-lg transition-all"
                      >
                        <Pencil size={18} />
                      </button>
                      <button 
                        onClick={() => handleDeleteShutdown(cfg.id)} 
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {shutdownConfigs.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-slate-400 italic">暂无关停策略</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderActiveTab = () => {
    switch (activeSubId) {
      case 'config-policy': return renderPolicy();
      case 'config-login': return renderLogin();
      case 'config-payment': return renderPayment();
      case 'config-sms': return renderSms();
      case 'config-shutdown': return renderShutdown();
      default: return renderPolicy();
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 pb-32">
      {renderModal()}
      
      {/* Game Selector - Global for Configuration Module */}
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
          <p className="text-slate-500 font-medium">配置核心游戏功能参数、合规策略与渠道接口</p>
        </div>
        <div className="flex items-center space-x-3">
          {(activeSubId === 'config-login' || (activeSubId === 'config-payment' && activePaymentSub !== 'callback') || (activeSubId === 'config-sms' && activeSmsSub === 'signature') || activeSubId === 'config-shutdown') && (
            <button 
              onClick={() => { 
                if (activeSubId === 'config-login') { setConfigType('login'); } 
                else if (activeSubId === 'config-payment' && activePaymentSub === 'items') { setConfigType('item'); } 
                else if (activeSubId === 'config-sms' && activeSmsSub === 'signature') { setConfigType('sms-sig'); setSmsSigFormData({subject: '', signature: ''}); }
                else if (activeSubId === 'config-shutdown') { setConfigType('shutdown'); setShutdownFormData({register: false, loginRegister: false, payment: false, selectedChannels: []}); }
                else { setConfigType('payment'); }
                setModalMode('add'); setIsModalOpen(true); 
              }} 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-2.5 rounded-2xl flex items-center space-x-2 font-bold transition-all shadow-xl shadow-indigo-100 active:scale-95"
            >
              <Plus size={18} />
              <span>新增</span>
            </button>
          )}
        </div>
      </div>
      <div className="min-w-0">{renderActiveTab()}</div>
    </div>
  );
};

export default GameConfiguration;
