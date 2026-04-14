import React from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  Archive, 
  Settings, 
  Cloud, 
  History, 
  RotateCcw, 
  Trash2, 
  HardDrive,
  FileBox,
  ShieldCheck,
  Lock,
  AlertTriangle
} from 'lucide-react';
import { useDataCollectionStore } from '@/stores/dataCollectionStore';

interface Props {
  surveyId: string;
}

const ArchiveManager: React.FC<Props> = ({ surveyId }) => {
  const { archives } = useDataCollectionStore();

  const pieOption = {
    tooltip: { trigger: 'item' },
    series: [
      {
        name: '存储占用',
        type: 'pie',
        radius: ['60%', '80%'],
        avoidLabelOverlap: false,
        label: { show: false },
        emphasis: { label: { show: false } },
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        data: [
          { value: 850, name: '已使用', itemStyle: { color: '#2563EB' } },
          { value: 150, name: '剩余', itemStyle: { color: '#F1F5F9' } }
        ]
      }
    ]
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Storage Stats & Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center">
            <h3 className="text-sm font-bold text-gray-900 self-start mb-6 flex items-center gap-2">
               <HardDrive className="w-4 h-4 text-blue-600" />
               存储使用情况
            </h3>
            <div className="h-[180px] w-full relative">
               <ReactECharts option={pieOption} style={{ height: '100%', width: '100%' }} />
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-black text-gray-900">85%</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase">已用空间</span>
               </div>
            </div>
            {850 > 800 && (
               <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
                  <AlertTriangle className="w-3 h-3" /> 存储空间警告: 超过80%已使用
               </div>
            )}
            <div className="mt-6 w-full space-y-3">
               <div className="flex justify-between text-xs">
                  <span className="text-gray-500">热数据存储</span>
                  <span className="font-bold text-gray-900">12.5 GB</span>
               </div>
               <div className="flex justify-between text-xs">
                  <span className="text-gray-500">归档数据存储</span>
                  <span className="font-bold text-gray-900">85.2 GB</span>
               </div>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-2xl shadow-xl p-6 text-white overflow-hidden relative group">
             <div className="absolute -right-6 -top-6 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Cloud className="w-32 h-32" />
             </div>
             <h3 className="font-bold text-sm mb-4">云存储快速配置</h3>
             <p className="text-xs text-blue-100/70 leading-relaxed mb-6">
               目前已启用全量 AES-256 加密归档。所有归档任务均存储于多级副本中。
             </p>
             <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4" /> 验证存储完整性
             </button>
          </div>
        </div>

        {/* Policy & History */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                 <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-[#2563EB]" />
                    归档策略配置
                 </h3>
                 <span className="text-[10px] text-gray-400 font-bold bg-gray-50 px-2 py-1 rounded">最后更新: {new Date().toLocaleDateString()}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <div>
                          <p className="text-sm font-bold text-gray-900">自动归档</p>
                          <p className="text-xs text-gray-500">问卷结束后自动归档数据</p>
                       </div>
                       <div className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" checked={true} className="sr-only peer" readOnly />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                       </div>
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-gray-400 uppercase mb-2">天数阈值 (天)</label>
                       <input type="number" defaultValue={30} className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                 </div>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <div>
                          <p className="text-sm font-bold text-gray-900">AES-256 加密</p>
                          <p className="text-xs text-gray-500">归档包强制高标准加密</p>
                       </div>
                       <Lock className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-gray-400 uppercase mb-2">保留期限 (年)</label>
                       <input type="number" defaultValue={3} className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                 </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-50 flex justify-end gap-3">
                 <button className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition">重置</button>
                 <button className="px-6 py-2 bg-[#2563EB] text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                    保存策略
                 </button>
              </div>
           </div>

           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
                 <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <History className="w-5 h-5 text-gray-400" />
                    历史归档详情
                 </h3>
                 <button className="text-xs font-bold text-blue-600 hover:underline">下载审计日志</button>
              </div>
              <div className="overflow-auto">
                 <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold">
                       <tr>
                          <th className="px-6 py-4">归档包</th>
                          <th className="px-6 py-4">样本量 / 大小</th>
                          <th className="px-6 py-4">状态</th>
                          <th className="px-6 py-4 text-right">时间 / 操作</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                       {archives.map((archive) => (
                          <tr key={archive.id} className="hover:bg-gray-50 transition-colors">
                             <td className="px-6 py-5">
                                <div className="flex items-center gap-3">
                                   <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                      <FileBox className="w-4 h-4" />
                                   </div>
                                   <div>
                                      <p className="font-bold text-gray-900">{archive.surveyTitle}</p>
                                      <p className="text-[10px] text-gray-400">ID: {archive.id}</p>
                                   </div>
                                </div>
                             </td>
                             <td className="px-6 py-5">
                                <div className="flex flex-col">
                                   <span className="font-bold text-gray-700">{archive.recordCount} 样本</span>
                                   <span className="text-[10px] text-gray-400">{archive.fileSize}</span>
                                </div>
                             </td>
                             <td className="px-6 py-5">
                                <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-[10px] font-bold flex items-center gap-1 w-fit">
                                   <Lock className="w-3 h-3" /> 已归档
                                </span>
                             </td>
                             <td className="px-6 py-5 text-right">
                                <div className="flex flex-col items-end gap-2 text-[10px] text-gray-400 font-medium">
                                   <span>归档于: {archive.archiveDate}</span>
                                   <div className="flex items-center gap-3">
                                      <button className="text-blue-600 font-bold hover:underline flex items-center gap-1">
                                         <RotateCcw className="w-3 h-3" /> 立即恢复
                                      </button>
                                      <button className="text-red-500 font-bold hover:underline flex items-center gap-1">
                                         <Trash2 className="w-3 h-3" /> 删除
                                      </button>
                                   </div>
                                </div>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ArchiveManager;
