import React, { useState } from 'react';
import { 
  Database, 
  FileText, 
  Globe, 
  Server, 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useDataProcessingStore } from '@/stores/dataProcessingStore';
import type { DataSource, DataSourceType } from '@/types/dataProcessing';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const SourceIntegration: React.FC = () => {
  const { dataSources, isLoading, deleteDataAccess, previewData } = useDataProcessingStore();
  const [searchQuery, setSearchQuery] = useState('');

  const sourceTypes: { type: DataSourceType; label: string; icon: any; color: string; desc: string }[] = [
    { type: 'platform', label: '内置问卷', icon: Database, color: 'blue', desc: '平台问卷回收库' },
    { type: 'file', label: '本地导入', icon: FileText, color: 'indigo', desc: 'Excel, CSV, JSON' },
    { type: 'api', label: 'API对接', icon: Globe, color: 'purple', desc: '实时数据流对接' },
    { type: 'database', label: '外部数据库', icon: Server, color: 'orange', desc: 'MySQL, ClickHouse' },
  ];

  const filteredSources = dataSources.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">数据源集成</h2>
          <p className="text-sm text-gray-500">管理多来源数据汇聚，支持自动化清洗与映射</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="搜索数据源..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none w-64"
            />
          </div>
          <Button className="bg-[#2563EB] hover:bg-blue-700 shadow-lg shadow-blue-200">
            <Plus className="w-4 h-4 mr-2" />
            新建接入
          </Button>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sourceTypes.map((st) => (
          <div key={st.type} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <div className={`w-10 h-10 rounded-lg bg-${st.color}-50 text-${st.color}-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <st.icon className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-gray-900 text-sm">{st.label}</h3>
            <p className="text-xs text-gray-400 mt-1">{st.desc}</p>
          </div>
        ))}
      </div>

      {/* Main Source List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
          <h3 className="font-bold text-gray-900 text-sm">已接入历史 ({filteredSources.length})</h3>
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50/50 text-gray-500 uppercase text-[10px] font-bold">
              <tr>
                <th className="px-6 py-4">数据源名称</th>
                <th className="px-6 py-4">来源类型</th>
                <th className="px-6 py-4 text-center">样本规模</th>
                <th className="px-6 py-4">状态</th>
                <th className="px-6 py-4">接入时间</th>
                <th className="px-6 py-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredSources.map((source) => (
                <tr key={source.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Database className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-gray-900">{source.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="capitalize text-gray-500 flex items-center gap-1.5">
                      {source.type === 'file' && <FileText className="w-4 h-4" />}
                      {source.type === 'api' && <Globe className="w-4 h-4" />}
                      {source.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-medium text-gray-700">
                    {source.recordCount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1.5 text-xs font-bold ${
                      source.status === 'confirmed' ? 'text-green-600' : 
                      source.status === 'abnormal' ? 'text-red-500' : 'text-blue-500'
                    }`}>
                      {source.status === 'confirmed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : 
                       source.status === 'abnormal' ? <AlertCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                      {source.status === 'confirmed' ? '正常运行' : 
                       source.status === 'abnormal' ? '接入异常' : '进行中'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-xs">
                    {new Date(source.accessTime).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md">
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-md">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* API Connection Feature Section (High-fidelity Mock) */}
      <div className="bg-[#1e293b] rounded-2xl p-6 shadow-xl text-white relative overflow-hidden group">
        <div className="absolute right-0 top-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-1000">
          <Globe className="w-40 h-40" />
        </div>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400">
            <UploadCloud className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">自动化实时同步</h3>
        </div>
        <p className="text-sm text-blue-100/70 max-w-xl leading-relaxed mb-6">
          开启自动接入引擎，支持通过 Webhook 或 API 实时拉取外部调研数据。
          企业级安全加密方案保证数据在传输过程中的完整性。
        </p>
        <div className="flex gap-4">
          <Button className="bg-blue-600 hover:bg-blue-500 font-bold border-none">
            开始对接
          </Button>
          <Button variant="ghost" className="text-white hover:bg-white/10 font-bold">
            查看API文档
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SourceIntegration;
