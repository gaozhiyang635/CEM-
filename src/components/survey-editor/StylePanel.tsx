import React from 'react';
import { useSurveyStore } from '@/stores/surveyStore';

const StylePanel: React.FC = () => {
    const { currentSurvey, updateStyles } = useSurveyStore();

    if (!currentSurvey) return null;

    const styles = currentSurvey.styles;

    return (
        <div className="w-72 bg-white flex flex-col h-full border-l border-slate-200 dark:border-slate-700 dark:bg-slate-800">
             <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                <h3 className="font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">palette</span> 
                    外观设置
                </h3>
             </div>
             
             <div className="p-6 flex-1 overflow-y-auto space-y-8">
                 
                 {/* Theme Preset */}
                 <section>
                     <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4">主题配色</h4>
                     <div className="grid grid-cols-2 gap-3">
                         {[
                             { name: '品牌蓝', bg: '#EFF6FF', primary: '#3B82F6' },
                             { name: '极简白', bg: '#FFFFFF', primary: '#111827' },
                             { name: '薄荷绿', bg: '#F0FDF4', primary: '#22C55E' },
                             { name: '深邃黑', bg: '#1E293B', primary: '#F8FAFC' },
                         ].map(t => (
                             <button
                               key={t.name}
                               onClick={() => updateStyles({ backgroundColor: t.bg, primaryColor: t.primary })}
                               className="border border-slate-200 dark:border-slate-600 rounded-lg overflow-hidden flex flex-col group"
                             >
                                 <div className="h-10 w-full flex items-center pl-2" style={{ backgroundColor: t.bg }}>
                                      <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: t.primary }}></div>
                                 </div>
                                 <div className="p-2 text-xs text-center text-slate-600 dark:text-slate-300 group-hover:bg-slate-50 dark:group-hover:bg-slate-700">
                                     {t.name}
                                 </div>
                             </button>
                         ))}
                     </div>
                 </section>

                 <section>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4">Logo及封面照</h4>
                    <div className="space-y-4">
                        <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors">
                            <span className="material-symbols-outlined text-3xl mb-2 text-slate-400">add_photo_alternate</span>
                            <span className="text-sm">点击上传 Logo</span>
                            <span className="text-xs text-slate-400 mt-1">支持 JPG/PNG，≤2MB</span>
                        </div>
                    </div>
                 </section>

                 <section>
                     <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4">字体设置</h4>
                     <div className="space-y-4 text-sm text-slate-700 dark:text-slate-200">
                         <div>
                             <div className="text-xs text-slate-500 mb-1">标题字体</div>
                             <select className="w-full border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 py-1.5 px-2">
                                 <option>系统默认 (System)</option>
                                 <option>Inter</option>
                                 <option>Roboto</option>
                                 <option>Noto Sans SC</option>
                             </select>
                         </div>
                         <div>
                             <div className="text-xs text-slate-500 mb-1">正文字体</div>
                             <select className="w-full border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 py-1.5 px-2">
                                 <option>系统默认 (System)</option>
                                 <option>Inter</option>
                                 <option>Roboto</option>
                                 <option>Noto Sans SC</option>
                             </select>
                         </div>
                     </div>
                 </section>

             </div>
        </div>
    );
};

export default StylePanel;
