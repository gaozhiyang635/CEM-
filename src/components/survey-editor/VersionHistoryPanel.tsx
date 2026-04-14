import React from 'react';
import { useSurveyStore } from '@/stores/surveyStore';

const VersionHistoryPanel: React.FC = () => {
    const { versions, restoreVersion } = useSurveyStore();

    if (!versions) return null;

    return (
        <div className="w-72 bg-white flex flex-col h-full border-l border-slate-200 dark:border-slate-700 dark:bg-slate-800">
             <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                <h3 className="font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">history</span> 
                    版本回溯
                </h3>
             </div>
             
             <div className="p-4 flex-1 overflow-y-auto space-y-4">
                 
                 {versions.length === 0 ? (
                     <div className="text-center py-10 text-slate-400">
                         <span className="material-symbols-outlined text-4xl mb-2 opacity-50">data_array</span>
                         <p className="text-sm">暂无历史快照</p>
                     </div>
                 ) : (
                     <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-3 space-y-6 pb-4">
                         {versions.map((ver, idx) => (
                             <div key={ver.id} className="relative pl-6">
                                 <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white dark:border-slate-800 ${ver.type === 'published' ? 'bg-green-500' : 'bg-slate-400'}`}></div>
                                 <div className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-3 border border-slate-100 dark:border-slate-700">
                                     <div className="flex justify-between items-start mb-1">
                                         <span className="font-bold text-slate-800 dark:text-slate-200">{ver.versionNumber}</span>
                                         <span className={`text-[10px] px-1.5 py-0.5 rounded ${ver.type === 'published' ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600 dark:bg-slate-600 dark:text-slate-300'}`}>
                                             {ver.type === 'published' ? '发布版' : '草稿'}
                                         </span>
                                     </div>
                                     <div className="text-xs text-slate-500 mb-3">
                                         {new Date(ver.createdAt).toLocaleString()} <br/>
                                         由 {ver.createdBy} 保存
                                     </div>
                                     <div className="flex gap-2">
                                         <button 
                                            onClick={() => restoreVersion(ver.id)}
                                            className="flex-1 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 hover:border-blue-300 transition-colors"
                                         >
                                             回溯此版本
                                         </button>
                                     </div>
                                 </div>
                             </div>
                         ))}
                     </div>
                 )}

             </div>
             
             <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-blue-50/50 dark:bg-blue-900/10">
                 <p className="text-xs text-slate-500 flex items-start gap-2">
                     <span className="material-symbols-outlined text-[14px] text-blue-500 mt-0.5">info</span>
                     回溯版本后将覆盖当前编辑器内的所有内容，请谨慎操作或先保存草稿。
                 </p>
             </div>
        </div>
    );
};

export default VersionHistoryPanel;
