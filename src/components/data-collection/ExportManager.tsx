import React, { useState, useEffect } from 'react';
import { 
  Download, 
  FileText, 
  Table, 
  FileCode, 
  FileJson, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  RotateCw, 
  ExternalLink,
  ShieldCheck,
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useDataCollectionStore } from '@/stores/dataCollectionStore';

interface Props {
  surveyId: string;
}

const ExportManager: React.FC<Props> = ({ surveyId }) => {
  const { exportTasks, fetchExportTasks, createExportTask } = useDataCollectionStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [config, setConfig] = useState({
    format: 'xlsx' as const,
    range: 'all',
    fields: ['all'],
  });

  useEffect(() => {
    fetchExportTasks(surveyId);
  }, [surveyId]);

  const handleExport = async () => {
    setIsSubmitting(true);
    await createExportTask(surveyId, config);
    setIsSubmitting(false);
  };

  const formats = [
    { id: 'xlsx', label: 'Excel (.xlsx)', icon: Table, color: 'green', desc: '包含原始数据与清洗记录' },
    { id: 'csv', label: 'CSV (.csv)', icon: FileText, color: 'blue', desc: '通用数据格式，适合导入BI' },
    { id: 'pdf', label: 'PDF (.pdf)', icon: FileText, color: 'red', desc: '包含统计图表汇总报告' },
    { id: 'json', label: 'JSON (.json)', icon: FileJson, color: 'purple', desc: '结构化数据，适合技术集成' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'READY': return 'bg-green-100 text-green-700';
      case 'FAILED': return 'bg-red-100 text-red-700';
      case 'GENERATING':
      case 'QUERYING':
      case 'RENDERING': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'READY': return '可下载';
      case 'FAILED': return '导出失败';
      case 'GENERATING': return '生成中...';
      case 'QUERYING': return '数据提取中...';
      case 'RENDERING': return '文件渲染中...';
      case 'QUEUED': return '队列中';
      default: return status;
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-top-4 duration-500">
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Export Configuration Form */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Download className="w-5 h-5 text-blue-600" />
              新建导出任务
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">选择导出格式</label>
                <div className="grid grid-cols-1 gap-3">
                  {formats.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setConfig({ ...config, format: f.id as any })}
                      className={`
                        flex items-center gap-4 p-3 rounded-xl border-2 transition-all text-left
                        ${config.format === f.id 
                          ? 'border-blue-600 bg-blue-50/50 ring-4 ring-blue-50' 
                          : 'border-gray-50 bg-gray-50 hover:border-gray-200'}
                      `}
                    >
                      <div className={`p-2 rounded-lg bg-white text-${f.color}-600 shadow-sm`}>
                        <f.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-gray-900">{f.label}</span>
                          {config.format === f.id && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                        </div>
                        <p className="text-[10px] text-gray-400 font-medium">{f.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">数据范围与安全</label>
                <div className="space-y-3">
                   <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                         <Calendar className="w-4 h-4" />
                         <span>导出范围</span>
                      </div>
                      <select className="bg-transparent font-bold text-sm text-gray-900 outline-none">
                         <option>全部采集数据</option>
                         <option>最近7天</option>
                         <option>最近30天</option>
                         <option>自定义范围</option>
                      </select>
                   </div>
                   <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                         <Layers className="w-4 h-4" />
                         <span>字段脱敏</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-green-600">
                         <ShieldCheck className="w-4 h-4" /> 自动开启
                      </div>
                   </div>
                </div>
              </div>

              <button 
                onClick={handleExport}
                disabled={isSubmitting}
                className="w-full mt-6 py-3 bg-[#2563EB] text-white rounded-xl font-black text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? <RotateCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                提交导出队列
              </button>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-3">
             <Clock className="w-5 h-5 text-amber-600 shrink-0" />
             <div>
                <p className="text-xs font-bold text-amber-900 mb-1">提示：导出大文件</p>
                <p className="text-[10px] text-amber-700 leading-normal">
                  超过 10万 条的数据导出可能需要 5-10 分钟。完成后您将在收到站内通知，并可在下载中心批量获取。
                </p>
             </div>
          </div>
        </div>

        {/* Export History Table */}
        <div className="xl:col-span-3">
           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                 <h3 className="font-bold text-gray-900 uppercase text-xs tracking-widest">历史导出记录</h3>
                 <button onClick={() => fetchExportTasks(surveyId)} className="text-gray-400 hover:text-blue-600 transition-colors">
                    <RotateCw className="w-4 h-4" />
                 </button>
              </div>
              <div className="flex-1 overflow-auto">
                 <table className="w-full text-sm text-left">
                    <thead className="sticky top-0 bg-gray-50 text-gray-500 uppercase text-[10px] font-bold z-10">
                       <tr>
                          <th className="px-6 py-4">文件名</th>
                          <th className="px-6 py-4">格式/状态</th>
                          <th className="px-6 py-4">进度</th>
                          <th className="px-6 py-4 text-right">时间/操作</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                       {exportTasks.map((task) => (
                          <tr key={task.id} className="hover:bg-gray-50/50 transition-colors group">
                             <td className="px-6 py-5">
                                <div className="flex items-center gap-3">
                                   <div className={`p-2 rounded-lg bg-gray-100 ${task.status === 'READY' ? 'text-blue-600' : 'text-gray-400'}`}>
                                      <FileText className="w-4 h-4" />
                                   </div>
                                   <div>
                                      <p className="font-bold text-gray-900">{task.name}</p>
                                      <p className="text-[10px] text-gray-400">ID: {task.id}</p>
                                   </div>
                                </div>
                             </td>
                             <td className="px-6 py-5">
                                <div className="space-y-2">
                                   <span className="text-xs font-bold text-gray-500 uppercase">{task.format}</span>
                                   <div className="flex">
                                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getStatusColor(task.status)}`}>
                                         {getStatusLabel(task.status)}
                                      </span>
                                   </div>
                                </div>
                             </td>
                             <td className="px-6 py-5">
                                {task.status === 'READY' ? (
                                   <div className="flex items-center gap-1 text-green-500 font-bold">
                                      <CheckCircle2 className="w-4 h-4" />
                                      <span className="text-xs">100%</span>
                                   </div>
                                ) : task.status === 'FAILED' ? (
                                   <div className="flex items-center gap-1 text-red-500 font-bold">
                                      <XCircle className="w-4 h-4" />
                                      <span className="text-xs">Error</span>
                                   </div>
                                ) : (
                                   <div className="w-24 space-y-1">
                                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                         <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${task.progress}%` }} />
                                      </div>
                                      <span className="text-[10px] text-gray-400 font-bold">{task.progress}%</span>
                                   </div>
                                )}
                             </td>
                             <td className="px-6 py-5 text-right">
                                <div className="flex flex-col items-end gap-2">
                                   <span className="text-[10px] text-gray-400">{new Date(task.createdAt).toLocaleString()}</span>
                                   {task.status === 'READY' ? (
                                      <button className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition group-hover:translate-x-1">
                                         立即下载 <ExternalLink className="w-3 h-3" />
                                      </button>
                                   ) : (
                                      <button className="text-[10px] font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1">
                                         查看进度 <ChevronRight className="w-3 h-3" />
                                      </button>
                                   )}
                                </div>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
                 {exportTasks.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                       <Download className="w-12 h-12 mb-4 opacity-10" />
                       <p className="text-sm">暂无导出历史</p>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ExportManager;
