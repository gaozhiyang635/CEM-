import React from 'react';
import { 
  FolderHeart, 
  Share2, 
  Download, 
  Trash2, 
  MoreHorizontal, 
  ExternalLink, 
  Copy, 
  Clock,
  LayoutGrid,
  FileBarChart,
  PieChart as PieChartIcon,
  MessageSquare,
  Lock,
  Search
} from 'lucide-react';
import { useDataProcessingStore } from '@/stores/dataProcessingStore';
import Button from '@/components/ui/Button';

const ResultsManagement: React.FC = () => {
  const { savedResources, deleteResource, generateShareLink } = useDataProcessingStore();

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'chart': return <FileBarChart className="w-5 h-5" />;
      case 'slice': return <LayoutGrid className="w-5 h-5" />;
      case 'conclusion': return <MessageSquare className="w-5 h-5" />;
      default: return <FolderHeart className="w-5 h-5" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published': return <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">已发布</span>;
      case 'draft': return <span className="text-[10px] font-bold text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full">草稿</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">成果与分享管理</h2>
          <p className="text-sm text-gray-500">集中管理已存分析报告、图表配置与智能洞察结论</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="搜索分析成果..."
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none w-64"
            />
          </div>
          <Button className="bg-[#2563EB] shadow-lg shadow-blue-200">
            批量导出
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {savedResources.map((resource) => (
          <div key={resource.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-xl ${
                  resource.type === 'chart' ? 'bg-blue-50 text-blue-600' : 
                  resource.type === 'slice' ? 'bg-indigo-50 text-indigo-600' : 'bg-purple-50 text-purple-600'
                }`}>
                  {getResourceIcon(resource.type)}
                </div>
                {getStatusBadge(resource.status)}
              </div>
              <h3 className="font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">{resource.name}</h3>
              <div className="flex items-center gap-2 mb-4">
                 <Clock className="w-3 h-3 text-gray-400" />
                 <span className="text-[10px] text-gray-400 font-medium">更新于: {new Date(resource.updatedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 min-h-[40px]">
                 {resource.tags.map((tag, i) => (
                   <span key={i} className="text-[9px] font-black text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded italic">#{tag}</span>
                 ))}
              </div>
            </div>

            <div className="px-5 py-3 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
               <div className="flex items-center gap-1">
                  <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="复制分享链接">
                     <Share2 className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="下载资源">
                     <Download className="w-4 h-4" />
                  </button>
               </div>
               <div className="flex items-center gap-1">
                  <button className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-white rounded-lg transition-all">
                     <ExternalLink className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => deleteResource(resource.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  >
                     <Trash2 className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </div>
        ))}

        {/* Create New Item Card */}
        <button className="bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center py-10 hover:bg-white hover:border-blue-300 transition-all group">
           <div className="p-3 bg-white rounded-2xl shadow-sm text-gray-300 group-hover:text-blue-600 transition-colors mb-2">
              <Plus className="w-8 h-8" />
           </div>
           <span className="text-xs font-bold text-gray-400 group-hover:text-blue-600 transition-colors uppercase tracking-widest">保存新成果</span>
        </button>
      </div>

      {/* Share Configuration Feature (Mock) */}
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-12 opacity-[0.03] rotate-12 -mr-12 -mt-12">
            <Share2 className="w-64 h-64" />
         </div>
         <div className="flex-1 space-y-4 relative z-10">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3 underline decoration-blue-500/30 underline-offset-4">
               <Lock className="w-5 h-5 text-blue-600" /> 企业级权限矩阵
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
              支持对已发布的分析报告进行多维度权限控制。您可以配置有效期、访问范围（仅项目成员/全平台可看）以及是否允许导出原始数据。
            </p>
            <div className="flex items-center gap-6 pt-2">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-lg shadow-green-200" />
                  <span className="text-xs font-bold text-gray-700">AES-256 同步加密</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 shadow-lg shadow-blue-200" />
                  <span className="text-xs font-bold text-gray-700">动态有效期</span>
               </div>
            </div>
         </div>
         <div className="shrink-0 relative z-10">
            <button className="px-8 py-3 bg-[#1e293b] text-white rounded-2xl font-bold hover:bg-slate-800 transition shadow-xl flex items-center gap-2">
               配置全局规则 <ArrowRight className="w-4 h-4" />
            </button>
         </div>
      </div>
    </div>
  );
};

export default ResultsManagement;
