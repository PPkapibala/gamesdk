
import React, { useState } from 'react';
import { 
  Upload, 
  CheckCircle2, 
  FileText, 
  Info, 
  Globe, 
  Monitor, 
  Calendar, 
  ChevronDown, 
  Plus, 
  Clock,
  XCircle,
  Eye,
  ArrowLeft,
  Building2,
  FileCheck,
  MessageSquare,
  RotateCcw
} from 'lucide-react';

type ApplicationStatus = 'pending' | 'approved' | 'rejected';

interface ApplicationRecord {
  id: string;
  companyName: string;
  gameName: string;
  submitDate: string;
  status: ApplicationStatus;
  signingEntity: string;
  isSigned: string;
  contractNumber?: string;
  regions: string[];
  platforms: string[];
  expiryDate: string;
  approvalOpinion?: string;
  approvalDate?: string;
}

const AccountApplication: React.FC = () => {
  const [view, setView] = useState<'list' | 'form' | 'detail'>('list');
  const [selectedRecord, setSelectedRecord] = useState<ApplicationRecord | null>(null);
  const [submissions, setSubmissions] = useState<ApplicationRecord[]>([
    {
      id: 'APP-20240320-001',
      companyName: '示例科技有限公司',
      gameName: '幻影传说',
      submitDate: '2024-03-20 14:30',
      status: 'approved',
      signingEntity: '创梦天地',
      isSigned: 'yes',
      contractNumber: 'CT-99201-X',
      regions: ['国内', '大中华地区'],
      platforms: ['ios', '安卓'],
      expiryDate: '2026-12-31',
      approvalOpinion: '资质齐全，符合合作标准。合同编号已校验，准予接入。',
      approvalDate: '2024-03-21 10:00'
    },
    {
      id: 'APP-20240321-002',
      companyName: '互动娱乐工作室',
      gameName: '星际争霸：移动版',
      submitDate: '2024-03-21 09:15',
      status: 'pending',
      signingEntity: '创梦天地',
      isSigned: 'no',
      regions: ['海外'],
      platforms: ['网', '桌面客户端'],
      expiryDate: '2025-06-01'
    }
  ]);

  const [formData, setFormData] = useState({
    companyName: '',
    gameName: '',
    isSigned: 'no',
    contractNumber: '',
    signingEntity: '创梦天地',
    regions: [] as string[],
    platforms: [] as string[],
    expiryDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: ApplicationRecord = {
      id: `APP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      companyName: formData.companyName,
      gameName: formData.gameName,
      submitDate: new Date().toLocaleString(),
      status: 'pending',
      signingEntity: formData.signingEntity,
      isSigned: formData.isSigned,
      contractNumber: formData.contractNumber,
      regions: formData.regions,
      platforms: formData.platforms,
      expiryDate: formData.expiryDate
    };
    setSubmissions([newRecord, ...submissions]);
    setView('list');
    setFormData({
      companyName: '',
      gameName: '',
      isSigned: 'no',
      contractNumber: '',
      signingEntity: '创梦天地',
      regions: [],
      platforms: [],
      expiryDate: ''
    });
  };

  const handleWithdraw = (id: string) => {
    if (window.confirm('确定要撤回此项申请吗？')) {
      setSubmissions(submissions.filter(s => s.id !== id));
    }
  };

  const toggleItem = (list: string[], item: string) => {
    return list.includes(item) ? list.filter(i => i !== item) : [...list, item];
  };

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-100">
            <CheckCircle2 size={12} className="mr-1" /> 已通过
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-100">
            <XCircle size={12} className="mr-1" /> 已驳回
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
            <Clock size={12} className="mr-1" /> 审核中
          </span>
        );
    }
  };

  const handleViewDetail = (record: ApplicationRecord) => {
    setSelectedRecord(record);
    setView('detail');
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {view === 'list' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 mb-2">账号申请管理</h1>
              <p className="text-slate-500">查看及管理您提交的游戏资质与账号申请记录</p>
            </div>
            <button 
              onClick={() => setView('form')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg flex items-center space-x-2 font-medium transition-all shadow-md shadow-indigo-100"
            >
              <Plus size={18} />
              <span>新建申请</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-gray-100">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">申请编号</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">公司名称</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">游戏名称</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">签约主体</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">提交时间</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">状态</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {submissions.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-slate-600">{item.id}</td>
                      <td className="px-6 py-4 text-sm text-slate-700 font-semibold">{item.companyName}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.gameName}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{item.signingEntity}</td>
                      <td className="px-6 py-4 text-sm text-slate-400">{item.submitDate}</td>
                      <td className="px-6 py-4">{getStatusBadge(item.status)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          {item.status === 'pending' && (
                            <button 
                              onClick={() => handleWithdraw(item.id)}
                              className="text-amber-600 hover:text-amber-800 p-2 hover:bg-amber-50 rounded-lg transition-all"
                              title="撤回申请"
                            >
                              <RotateCcw size={18} />
                            </button>
                          )}
                          <button 
                            onClick={() => handleViewDetail(item)}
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
            </div>
          </div>
        </div>
      )}

      {view === 'detail' && selectedRecord && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500 max-w-4xl">
          <div className="mb-8 flex items-center space-x-4">
            <button 
              onClick={() => setView('list')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <div className="flex items-center space-x-3 mb-1">
                 <h1 className="text-2xl font-bold text-slate-800">申请详情</h1>
                 <span className="text-sm text-slate-400 font-mono">{selectedRecord.id}</span>
              </div>
              <p className="text-slate-500">提交于 {selectedRecord.submitDate}</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Approval Result Section */}
            <div className={`p-6 rounded-2xl border flex items-start space-x-4 ${
              selectedRecord.status === 'approved' ? 'bg-green-50/50 border-green-100' : 
              selectedRecord.status === 'rejected' ? 'bg-red-50/50 border-red-100' : 
              'bg-amber-50/50 border-amber-100'
            }`}>
              <div className={`p-3 rounded-xl ${
                selectedRecord.status === 'approved' ? 'bg-green-100 text-green-600' : 
                selectedRecord.status === 'rejected' ? 'bg-red-100 text-red-600' : 
                'bg-amber-100 text-amber-600'
              }`}>
                {selectedRecord.status === 'approved' ? <FileCheck size={24} /> : 
                 selectedRecord.status === 'rejected' ? <XCircle size={24} /> : 
                 <Clock size={24} />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`font-bold ${
                    selectedRecord.status === 'approved' ? 'text-green-800' : 
                    selectedRecord.status === 'rejected' ? 'text-red-800' : 
                    'text-amber-800'
                  }`}>审批结果：{
                    selectedRecord.status === 'approved' ? '申请通过' : 
                    selectedRecord.status === 'rejected' ? '申请驳回' : 
                    '审核中'
                  }</h3>
                  {selectedRecord.approvalDate && (
                    <span className="text-xs text-slate-400">处理时间: {selectedRecord.approvalDate}</span>
                  )}
                </div>
                <div className="flex items-start space-x-2">
                  <MessageSquare size={16} className="mt-1 flex-shrink-0 opacity-50" />
                  <p className="text-sm text-slate-600 leading-relaxed">
                    <span className="font-semibold mr-1">审批意见:</span>
                    {selectedRecord.approvalOpinion || '当前申请正在排队审核，请耐心等待管理员处理。'}
                  </p>
                </div>
              </div>
            </div>

            {/* Content Detail Grid */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex items-center space-x-2">
                <Building2 size={18} className="text-indigo-500" />
                <h3 className="font-bold text-slate-700">企业与主体信息</h3>
              </div>
              <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-12">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">申请公司名称</p>
                  <p className="text-sm font-semibold text-slate-700">{selectedRecord.companyName}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">签约主体</p>
                  <p className="text-sm font-semibold text-slate-700">{selectedRecord.signingEntity}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">是否已签约</p>
                  <p className="text-sm font-semibold text-slate-700">{selectedRecord.isSigned === 'yes' ? '已完成正式签约' : '尚未签约'}</p>
                </div>
                {selectedRecord.isSigned === 'yes' && (
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">签约合同号</p>
                    <p className="text-sm font-mono font-semibold text-slate-700">{selectedRecord.contractNumber || '-'}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex items-center space-x-2">
                <Gamepad2 size={18} className="text-indigo-500" />
                <h3 className="font-bold text-slate-700">游戏与授权详情</h3>
              </div>
              <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-12">
                <div className="col-span-2 flex items-center space-x-4 p-3 bg-gray-50 rounded-xl">
                  <div className="w-12 h-12 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-slate-400">
                    <ImageIcon size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">游戏名称</p>
                    <p className="text-base font-bold text-slate-700">{selectedRecord.gameName}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">授权区域</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedRecord.regions.map(r => (
                      <span key={r} className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded uppercase">{r}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">授权平台</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedRecord.platforms.map(p => (
                      <span key={p} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">{p}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">授权期限至</p>
                  <div className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                    <Calendar size={14} className="text-slate-400" />
                    <span>{selectedRecord.expiryDate}</span>
                  </div>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">附件资料</p>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: '营业执照', icon: <Building2 size={16} /> },
                      { label: '软著证书', icon: <FileText size={16} /> },
                      { label: 'ISBN 批文', icon: <CheckCircle2 size={16} /> }
                    ].map((doc, idx) => (
                      <div key={idx} className="flex items-center space-x-3 p-3 border border-gray-100 rounded-lg hover:border-indigo-200 cursor-pointer transition-colors bg-gray-50/30">
                        <div className="text-indigo-400">{doc.icon}</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-slate-600 truncate">{doc.label}</p>
                          <p className="text-[10px] text-slate-400">点击预览附件</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {view === 'form' && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="mb-8 flex items-center space-x-4">
            <button 
              onClick={() => setView('list')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 mb-1">提交新申请</h1>
              <p className="text-slate-500">请如实填写公司及游戏资质信息</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm max-w-4xl">
            {/* Section: Company Info */}
            <section className="space-y-6">
              <div className="flex items-center space-x-2 pb-2 border-b border-gray-50">
                <Info size={18} className="text-indigo-500" />
                <h3 className="font-bold text-slate-700">主体资质信息</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">申请公司名称 <span className="text-red-500">*</span></label>
                  <input 
                    required
                    type="text" 
                    placeholder="请输入营业执照上的公司全称"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={formData.companyName}
                    onChange={e => setFormData({...formData, companyName: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">申请公司资质 <span className="text-red-500">*</span></label>
                  <div className="relative group">
                    <div className="border-2 border-dashed border-gray-200 group-hover:border-indigo-300 rounded-lg p-4 transition-colors flex flex-col items-center justify-center cursor-pointer bg-gray-50">
                      <Upload size={20} className="text-gray-400 mb-2" />
                      <span className="text-xs text-gray-500">点击上传营业执照扫描件</span>
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section: Game Info */}
            <section className="space-y-6">
              <div className="flex items-center space-x-2 pb-2 border-b border-gray-50">
                <FileText size={18} className="text-indigo-500" />
                <h3 className="font-bold text-slate-700">游戏资质资料</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">游戏名称 <span className="text-red-500">*</span></label>
                  <input 
                    required
                    type="text" 
                    placeholder="请输入游戏完整名称"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={formData.gameName}
                    onChange={e => setFormData({...formData, gameName: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">应用图标 <span className="text-red-500">*</span></label>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 bg-gray-50 cursor-pointer hover:border-indigo-300">
                      <Upload size={20} />
                    </div>
                    <div className="text-xs text-slate-400">建议尺寸 512x512px，PNG 格式</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">游戏软著证书 <span className="text-red-500">*</span></label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center bg-gray-50 hover:border-indigo-300 transition-colors cursor-pointer">
                    <Upload size={20} className="text-gray-400 mb-1" />
                    <span className="text-[11px] text-gray-500 text-center">上传软著证书扫描件</span>
                    <input type="file" className="hidden" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">ISBN 版号文件 <span className="text-red-500">*</span></label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center bg-gray-50 hover:border-indigo-300 transition-colors cursor-pointer">
                    <Upload size={20} className="text-gray-400 mb-1" />
                    <span className="text-[11px] text-gray-500 text-center">上传版号批文/证书</span>
                    <input type="file" className="hidden" />
                  </div>
                </div>
              </div>
            </section>

            {/* Section: Contract & Rights */}
            <section className="space-y-6">
              <div className="flex items-center space-x-2 pb-2 border-b border-gray-50">
                <CheckCircle2 size={18} className="text-indigo-500" />
                <h3 className="font-bold text-slate-700">签约与授权</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">是否已签约 <span className="text-red-500">*</span></label>
                  <div className="flex space-x-4">
                    {['yes', 'no'].map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFormData({...formData, isSigned: opt})}
                        className={`flex-1 py-2 px-4 rounded-lg border text-sm font-medium transition-all ${
                          formData.isSigned === opt 
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-600' 
                            : 'border-gray-200 text-slate-500 hover:bg-gray-50'
                        }`}
                      >
                        {opt === 'yes' ? '已签约' : '未签约'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">签约主体 <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <select 
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none bg-white cursor-pointer transition-all pr-10"
                      value={formData.signingEntity}
                      onChange={e => setFormData({...formData, signingEntity: e.target.value})}
                    >
                      <option value="创梦天地">创梦天地</option>
                      <option value="腾讯科技">腾讯科技</option>
                      <option value="网易游戏">网易游戏</option>
                      <option value="字节跳动">字节跳动</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <ChevronDown size={18} />
                    </div>
                  </div>
                </div>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-opacity duration-300 ${formData.isSigned === 'no' ? 'opacity-30 pointer-events-none' : ''}`}>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">签约合同号</label>
                  <input 
                    type="text" 
                    placeholder="请输入签约合同编号"
                    disabled={formData.isSigned === 'no'}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={formData.contractNumber}
                    onChange={e => setFormData({...formData, contractNumber: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-600 flex items-center space-x-1">
                  <Globe size={14} className="text-slate-400" />
                  <span>授权区域 <span className="text-red-500">*</span></span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {['国内', '海外', '大中华地区'].map(region => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setFormData({...formData, regions: toggleItem(formData.regions, region)})}
                      className={`px-4 py-1.5 rounded-full border text-xs font-medium transition-all ${
                        formData.regions.includes(region)
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                          : 'border-gray-200 text-slate-500 hover:border-indigo-300'
                      }`}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-600 flex items-center space-x-1">
                  <Monitor size={14} className="text-slate-400" />
                  <span>授权平台 <span className="text-red-500">*</span></span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {['ios', '网', '安卓', '小程序', '桌面客户端'].map(platform => (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => setFormData({...formData, platforms: toggleItem(formData.platforms, platform)})}
                      className={`px-4 py-1.5 rounded-full border text-xs font-medium transition-all ${
                        formData.platforms.includes(platform)
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                          : 'border-gray-200 text-slate-500 hover:border-indigo-300'
                      }`}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 flex items-center space-x-1">
                  <Calendar size={14} className="text-slate-400" />
                  <span>授权期限 <span className="text-red-500">*</span></span>
                </label>
                <input 
                  required
                  type="date" 
                  className="w-full md:w-64 px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={formData.expiryDate}
                  onChange={e => setFormData({...formData, expiryDate: e.target.value})}
                />
              </div>
            </section>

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
                提交申请
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// Icons not imported from lucide
const Gamepad2 = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>
);
const ImageIcon = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
);

export default AccountApplication;
