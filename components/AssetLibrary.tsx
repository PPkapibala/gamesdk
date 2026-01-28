
import React from 'react';
import { Upload, Eye, Download, FileVideo, Image as ImageIcon, Archive } from 'lucide-react';

interface AssetCardProps {
  gameName: string;
  gameIcon: string;
  assets: {
    name: string;
    downloads: string;
    type: 'video' | 'image' | 'archive';
    preview: string;
  }[];
}

const AssetCard: React.FC<AssetCardProps> = ({ gameName, gameIcon, assets }) => (
  <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
    <div className="p-4 flex items-center space-x-3 border-b border-gray-50">
      <img src={gameIcon} alt={gameName} className="w-10 h-10 rounded-lg object-cover" />
      <span className="font-semibold text-slate-700 truncate">{gameName}</span>
    </div>
    <div className="p-4 space-y-4 flex-1">
      {assets.map((asset, i) => (
        <div key={i} className="flex items-center group">
          <div className="w-12 h-12 rounded bg-gray-100 flex items-center justify-center overflow-hidden mr-3">
             {asset.type === 'video' ? <FileVideo className="text-slate-400" size={20} /> : asset.type === 'archive' ? <Archive className="text-slate-400" size={20} /> : <ImageIcon className="text-slate-400" size={20} />}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-slate-700 truncate">{asset.name}</h4>
            <p className="text-[11px] text-slate-400">{asset.downloads} 次下载</p>
          </div>
          <div className="flex items-center space-x-1 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded">
              <Eye size={16} />
            </button>
            <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded">
              <Download size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const AssetLibrary: React.FC = () => {
  return (
    <div className="p-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">云端素材库</h1>
          <p className="text-slate-500">建立云端素材库，支持版本管理，供合伙人下载或二创</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg flex items-center space-x-2 font-medium transition-all shadow-md shadow-indigo-100">
          <Upload size={18} />
          <span>上传素材</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AssetCard 
          gameName="龙之魂：起源 (Dragon Soul)"
          gameIcon="https://picsum.photos/seed/dragonsoul/80/80"
          assets={[
            { name: "15秒燃爆CG.mp4", downloads: "1205", type: 'video', preview: '' },
            { name: "高清宣传海报_竖版.jpg", downloads: "3400", type: 'image', preview: '' },
            { name: "游戏实机截图.jpg", downloads: "890", type: 'image', preview: '' }
          ]}
        />
        <AssetCard 
          gameName="梦幻庄园 3D"
          gameIcon="https://picsum.photos/seed/manor/80/80"
          assets={[
            { name: "角色立绘合集.zip", downloads: "560", type: 'archive', preview: '' },
            { name: "玩法教学视频.mp4", downloads: "320", type: 'video', preview: '' }
          ]}
        />
      </div>
    </div>
  );
};

export default AssetLibrary;
