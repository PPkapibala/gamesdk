
import React from 'react';
import { Construction } from 'lucide-react';

interface EmptyStateProps {
  title: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ title }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center p-20 text-center">
      <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-6">
        <Construction size={40} />
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
      <p className="text-slate-500 max-w-md">此模块正在开发中，请访问开发者中心(CP)模块查看已调整顺序的菜单项。</p>
      <div className="mt-8 flex space-x-3">
        <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
          查看文档
        </button>
        <button className="px-6 py-2 border border-gray-200 text-slate-600 rounded-lg font-medium hover:bg-gray-50 transition-colors">
          联系支持
        </button>
      </div>
    </div>
  );
};

export default EmptyState;
