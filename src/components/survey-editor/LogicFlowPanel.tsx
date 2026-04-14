import React from 'react';
import { useSurveyStore } from '@/stores/surveyStore';

const LogicFlowPanel: React.FC = () => {
    const { currentSurvey, activeQuestionId } = useSurveyStore();

    const activeQuestion = currentSurvey?.questions.find(q => q.id === activeQuestionId);

    if (!activeQuestion) {
        return (
            <div className="w-72 bg-white dark:bg-slate-800 flex flex-col items-center justify-center text-slate-400 text-sm p-8 text-center border-l border-slate-200 dark:border-slate-700">
                <span className="material-symbols-outlined text-4xl mb-4 opacity-50">account_tree</span>
                <p>请点击左侧或中间的题目以配置高级属性与跳转逻辑</p>
            </div>
        )
    }

    return (
        <div className="w-72 bg-white flex flex-col h-full border-l border-slate-200 dark:border-slate-700 dark:bg-slate-800">
             <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                <h3 className="font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">tune</span> 
                    题目设置
                </h3>
             </div>
             
             <div className="p-6 flex-1 overflow-y-auto space-y-8">
                 
                 {/* Logic Jump Section */}
                 <section>
                     <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 mb-4">
                         <span className="material-symbols-outlined text-[16px] text-blue-500">route</span>
                         逻辑跳转
                     </h4>
                     
                     {['single', 'multiple'].includes(activeQuestion.type) ? (
                         <div className="space-y-4">
                             <p className="text-xs text-slate-500 mb-2">配置用户选择特定选项时的跳转路径。</p>
                             {activeQuestion.options?.map(opt => (
                                 <div key={opt.id} className="bg-slate-50 dark:bg-slate-700/30 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                                      <div className="text-sm truncate mb-2" title={opt.label}>{opt.label}</div>
                                      <div className="flex items-center gap-2">
                                          <span className="text-xs text-slate-400">跳至</span>
                                          <select className="flex-1 text-xs border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 py-1">
                                              <option value="next">下一题 (默认)</option>
                                              {currentSurvey?.questions.map((q, idx) => (
                                                  q.id !== activeQuestion.id && (
                                                      <option key={q.id} value={q.id}>第{idx+1}题 - {q.title.slice(0, 10)}..</option>
                                                  )
                                              ))}
                                              <option value="end">结束问卷</option>
                                          </select>
                                      </div>
                                 </div>
                             ))}
                         </div>
                     ) : (
                         <div className="text-xs text-slate-500 p-4 bg-slate-50 dark:bg-slate-800 rounded border border-dashed border-slate-200 dark:border-slate-700">
                             当前题型暂不支持选项级别的条件跳转。
                         </div>
                     )}
                 </section>

                 <section>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4">高级校验</h4>
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                            随机打乱选项顺序
                        </label>
                        {activeQuestion.type === 'multiple' && (
                             <div className="bg-slate-50 dark:bg-slate-700/30 p-3 rounded-lg border border-slate-100 dark:border-slate-700 space-y-2 mt-4">
                                 <div className="text-xs text-slate-500">选择数量限制</div>
                                 <div className="flex items-center gap-2">
                                     <span className="text-xs text-slate-600">最少选</span>
                                     <input type="number" min="1" className="w-16 h-6 px-1 border rounded text-xs" />
                                     <span className="text-xs text-slate-600">项</span>
                                 </div>
                                 <div className="flex items-center gap-2">
                                     <span className="text-xs text-slate-600">最多选</span>
                                     <input type="number" min="1" className="w-16 h-6 px-1 border rounded text-xs" />
                                     <span className="text-xs text-slate-600">项</span>
                                 </div>
                             </div>
                        )}
                    </div>
                 </section>
             </div>
        </div>
    );
};

export default LogicFlowPanel;
