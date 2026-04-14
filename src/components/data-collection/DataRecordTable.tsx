import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Tag as TagIcon, 
  MessageSquare, 
  Flag,
  ChevronLeft,
  ChevronRight,
  Download,
  Trash2,
  CheckSquare,
  Square,
  MessageCircle,
  Mail,
  Smartphone,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { useDataCollectionStore } from '@/stores/dataCollectionStore';

interface Props {
  surveyId: string;
}

const DataRecordTable: React.FC<Props> = ({ surveyId }) => {
  const { responses, updateResponseTag } = useDataCollectionStore();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeRemarkId, setActiveRemarkId] = useState<string | null>(null);

  const toggleSelectAll = () => {
    if (selectedIds.length === responses.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(responses.map(r => r.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'wechat': return <MessageCircle className="w-4 h-4 text-green-500" />;
      case 'email': return <Mail className="w-4 h-4 text-blue-500" />;
      case 'sms': return <Smartphone className="w-4 h-4 text-purple-500" />;
      default: return <MessageSquare className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-500 h-full flex flex-col">
      {/* Table Header / Toolbar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
            <input 
              type="text" 
              placeholder="搜索回收ID、用户ID..." 
              className="pl-10 pr-4 py-2 border border-gray-100 rounded-lg text-sm bg-gray-50 focus:ring-2 focus:ring-blue-500/20 outline-none w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 border border-blue-100 bg-blue-50 text-blue-600 rounded-lg text-sm font-bold hover:bg-blue-100 transition shadow-sm">
            <Filter className="w-4 h-4" /> 筛选
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2 mr-4 pr-4 border-r border-gray-100">
              <span className="text-xs font-bold text-blue-600 mr-2">已选 {selectedIds.length} 项</span>
              <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="批量打标">
                 <TagIcon className="w-4 h-4" />
              </button>
              <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="批量删除">
                 <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-bold hover:bg-gray-50 transition shadow-sm">
            <Download className="w-4 h-4" /> 导出
          </button>
        </div>
      </div>

      {/* Main Table */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <div className="overflow-auto flex-1">
          <table className="w-full text-sm text-left border-collapse min-w-[1000px]">
            <thead className="sticky top-0 bg-gray-50 text-gray-500 uppercase text-[10px] font-bold z-10">
              <tr>
                <th className="px-6 py-4 border-b w-10">
                  <button onClick={toggleSelectAll}>
                    {selectedIds.length === responses.length ? (
                      <CheckSquare className="w-4 h-4 text-blue-600" />
                    ) : (
                      <Square className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                </th>
                <th className="px-6 py-4 border-b">回收ID / 用户</th>
                <th className="px-6 py-4 border-b text-center">渠道</th>
                <th className="px-6 py-4 border-b text-center">质量</th>
                <th className="px-6 py-4 border-b">标记/状态</th>
                <th className="px-6 py-4 border-b">备注说明</th>
                <th className="px-6 py-4 border-b text-right">回收时间</th>
                <th className="px-6 py-4 border-b w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {responses.map((response) => {
                const isSelected = selectedIds.includes(response.id);
                return (
                  <tr key={response.id} className={`hover:bg-blue-50/30 transition-colors ${isSelected ? 'bg-blue-50/50' : ''}`}>
                    <td className="px-6 py-4">
                      <button onClick={() => toggleSelect(response.id)}>
                        {isSelected ? <CheckSquare className="w-4 h-4 text-blue-600" /> : <Square className="w-4 h-4 text-gray-300 hover:text-gray-400" />}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900">{response.id}</span>
                        <span className="text-[10px] text-gray-400">{response.responderName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 flex justify-center">
                      <div className="p-2 bg-gray-50 rounded-lg" title={response.channel}>
                        {getChannelIcon(response.channel)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex flex-col items-center gap-1">
                          <span className={`text-xs font-bold ${
                            (response.qualityScore || 0) > 80 ? 'text-green-600' : (response.qualityScore || 0) > 60 ? 'text-amber-600' : 'text-red-500'
                          }`}>
                            {response.qualityScore}%
                          </span>
                          <div className="w-12 h-1 bg-gray-100 rounded-full overflow-hidden">
                             <div className={`h-full ${
                               (response.qualityScore || 0) > 80 ? 'bg-green-500' : (response.qualityScore || 0) > 60 ? 'bg-amber-500' : 'bg-red-500'
                             }`} style={{ width: `${response.qualityScore}%` }} />
                          </div>
                       </div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex flex-wrap gap-1">
                          {response.tags?.map((tag, i) => (
                            <span key={i} className="bg-blue-100 text-[#2563EB] text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-200">
                              {tag}
                            </span>
                          ))}
                          <button 
                            className="p-1 text-gray-300 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                            onClick={() => updateResponseTag(response.id, [...(response.tags || []), '优质样本'])}
                          >
                            <TagIcon className="w-3 h-3" />
                          </button>
                       </div>
                    </td>
                    <td className="px-6 py-4 max-w-[200px]">
                       {activeRemarkId === response.id ? (
                          <input 
                            autoFocus
                            className="bg-white border border-blue-200 text-xs px-2 py-1 rounded w-full outline-none"
                            defaultValue={response.remarks || ''}
                            onBlur={() => setActiveRemarkId(null)}
                          />
                       ) : (
                          <div 
                            className="text-xs text-gray-500 truncate cursor-pointer hover:bg-gray-50 px-1 rounded transition-colors"
                            onClick={() => setActiveRemarkId(response.id)}
                          >
                            {response.remarks || <span className="text-gray-300 italic">点击添加备注...</span>}
                          </div>
                       )}
                    </td>
                    <td className="px-6 py-4 text-right">
                       <div className="flex flex-col items-end">
                          <span className="text-xs font-bold text-gray-700">{new Date(response.submitTime).toLocaleDateString()}</span>
                          <span className="text-[10px] text-gray-400">{new Date(response.submitTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex items-center gap-2">
                          <button className={`p-1.5 rounded-lg transition-colors ${response.isFlagged ? 'text-red-500 bg-red-50' : 'text-gray-300 hover:bg-gray-100'}`}>
                             <Flag className="w-4 h-4 fill-current" />
                          </button>
                          <button className="p-1.5 text-gray-300 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                             <MoreVertical className="w-4 h-4" />
                          </button>
                       </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
            <span>共 1,280 条记录</span>
            <div className="flex items-center gap-1">
              每页
              <select className="bg-transparent font-bold text-gray-900 outline-none">
                <option>20 条</option>
                <option>50 条</option>
                <option>100 条</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1 px-2 text-gray-400 hover:bg-white rounded-md transition-colors"><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-8 h-8 rounded-md bg-blue-600 text-white font-bold text-xs ring-4 ring-blue-50">1</button>
            <button className="w-8 h-8 rounded-md hover:bg-white text-gray-700 font-bold text-xs">2</button>
            <button className="w-8 h-8 rounded-md hover:bg-white text-gray-700 font-bold text-xs">3</button>
            <span className="mx-1 text-gray-300">...</span>
            <button className="w-8 h-8 rounded-md hover:bg-white text-gray-700 font-bold text-xs">25</button>
            <button className="p-1 px-2 text-gray-400 hover:bg-white rounded-md transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataRecordTable;
