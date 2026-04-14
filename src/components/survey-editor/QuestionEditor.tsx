import React, { useState } from 'react';
import { useSurveyStore } from '@/stores/surveyStore';
import type { SurveyQuestion, QuestionType } from '@/types/survey';

const QuestionTypeSelector = ({ onSelect }: { onSelect: (type: QuestionType) => void }) => {
    return (
        <div className="flex gap-2 flex-wrap mb-8 bg-white dark:bg-slate-800 p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 justify-center">
            {[
                { type: 'single', label: '单选题', icon: 'radio_button_checked' },
                { type: 'multiple', label: '多选题', icon: 'check_box' },
                { type: 'text', label: '填空题', icon: 'short_text' },
                { type: 'nps', label: 'NPS题', icon: 'speed' }
            ].map(t => (
                <button 
                  key={t.type} 
                  onClick={() => onSelect(t.type as QuestionType)}
                  className="flex flex-col items-center gap-1 p-3 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg w-20 text-slate-600 dark:text-slate-300 transition-colors"
                >
                    <span className="material-symbols-outlined text-2xl text-blue-500">{t.icon}</span>
                    <span className="text-xs font-medium">{t.label}</span>
                </button>
            ))}
        </div>
    )
}

const QuestionItem = ({ question, index, isActive, onClick }: { question: SurveyQuestion, index: number, isActive: boolean, onClick: () => void }) => {
    const { updateQuestion, deleteQuestion, copyQuestion } = useSurveyStore();

    if (!isActive) {
        return (
            <div 
              onClick={onClick} 
              className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow hover:border-blue-300 dark:hover:border-blue-500 cursor-pointer transition-all mb-4"
            >
                <div className="flex items-start gap-3">
                    <span className="font-bold text-slate-800 dark:text-slate-100 text-lg">{index + 1}.</span>
                    <div>
                        <h3 className="text-lg font-medium text-slate-800 dark:text-slate-100 mb-1">
                            {question.title} {question.required && <span className="text-red-500">*</span>}
                        </h3>
                        {question.description && <p className="text-sm text-slate-500 mb-4">{question.description}</p>}
                        
                        <div className="space-y-2 mt-4 pointer-events-none opacity-80">
                            {question.options?.map(opt => (
                                <div key={opt.id} className="flex items-center gap-2">
                                     <span className="material-symbols-outlined text-slate-400">
                                         {question.type === 'single' ? 'radio_button_unchecked' : 'check_box_outline_blank'}
                                     </span>
                                     <span className="text-slate-600 dark:text-slate-300 text-sm">{opt.label}</span>
                                </div>
                            ))}
                            {question.type === 'text' && (
                                <div className="h-10 border border-slate-200 dark:border-slate-600 rounded bg-slate-50 dark:bg-slate-800/50 w-full md:w-1/2"></div>
                            )}
                            {question.type === 'nps' && (
                                <div className="flex gap-1 mt-4">
                                    {[0,1,2,3,4,5,6,7,8,9,10].map(n => (
                                        <div key={n} className="w-8 h-8 rounded border border-slate-200 flex items-center justify-center text-xs">{n}</div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border-2 border-blue-500 shadow-lg mb-4 relative">
             <div className="flex items-start gap-4 mb-4">
                <span className="font-bold text-blue-600 text-lg pt-2">{index + 1}.</span>
                <div className="flex-1 space-y-4">
                    <input 
                       className="w-full text-lg font-bold border-b border-dashed border-slate-300 dark:border-slate-600 bg-transparent py-2 focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                       value={question.title}
                       onChange={e => updateQuestion(question.id, { title: e.target.value })}
                       placeholder="题目标题"
                    />
                    <input 
                       className="w-full text-sm border-b border-dashed border-slate-300 dark:border-slate-600 bg-transparent py-1 focus:outline-none focus:border-blue-500 text-slate-500"
                       value={question.description || ''}
                       onChange={e => updateQuestion(question.id, { description: e.target.value })}
                       placeholder="题目备注说明（选填）"
                    />

                    {/* Options Editor */}
                    {question.options && (
                        <div className="space-y-3 mt-6">
                            {question.options.map((opt, oIdx) => (
                                <div key={opt.id} className="flex items-center gap-3">
                                   <span className="material-symbols-outlined text-slate-400">
                                       {question.type === 'single' ? 'radio_button_unchecked' : 'check_box_outline_blank'}
                                   </span>
                                   <input 
                                      className="flex-1 px-3 py-1.5 border border-slate-200 dark:border-slate-600 rounded bg-slate-50 dark:bg-slate-700/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                                      value={opt.label}
                                      onChange={e => {
                                          const newOptions = [...question.options!];
                                          newOptions[oIdx] = { ...opt, label: e.target.value };
                                          updateQuestion(question.id, { options: newOptions });
                                      }}
                                   />
                                   <button 
                                      onClick={() => {
                                        const newOptions = question.options!.filter((_, i) => i !== oIdx);
                                        updateQuestion(question.id, { options: newOptions });
                                      }}
                                      className="text-slate-400 hover:text-red-500"
                                   >
                                       <span className="material-symbols-outlined text-sm">close</span>
                                   </button>
                                </div>
                            ))}
                            <button 
                               onClick={() => {
                                   const newOptions = [...(question.options || []), { id: `opt-${Date.now()}`, label: `新选项`, value: `v-${Date.now()}` }];
                                   updateQuestion(question.id, { options: newOptions });
                               }}
                               className="text-blue-600 text-sm flex items-center gap-1 mt-2 hover:underline"
                            >
                                <span className="material-symbols-outlined text-[16px]">add</span> 添加选项
                            </button>
                        </div>
                    )}
                </div>
             </div>

             <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-100 dark:border-slate-700">
                 <div className="flex items-center gap-2">
                     <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                         <input 
                           type="checkbox" 
                           checked={question.required} 
                           onChange={e => updateQuestion(question.id, { required: e.target.checked })}
                           className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                         />
                         必填
                     </label>
                 </div>
                 <div className="flex gap-2">
                    <button onClick={() => copyQuestion(question.id)} className="p-1.5 text-slate-500 hover:text-blue-600 bg-slate-100 dark:bg-slate-700 hover:bg-blue-50 rounded" title="复制">
                        <span className="material-symbols-outlined text-sm">content_copy</span>
                    </button>
                    <button onClick={() => deleteQuestion(question.id)} className="p-1.5 text-slate-500 hover:text-red-600 bg-slate-100 dark:bg-slate-700 hover:bg-red-50 rounded" title="删除">
                        <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                 </div>
             </div>
        </div>
    )
}

const QuestionEditor: React.FC = () => {
    const { currentSurvey, activeQuestionId, setActiveQuestionId, addQuestion } = useSurveyStore();

    if (!currentSurvey) {
        return <div className="flex-1 flex items-center justify-center text-slate-400">请先选择或创建问卷</div>
    }

    return (
        <div className="flex-1 h-full overflow-y-auto bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 p-8">
            <div className="max-w-3xl mx-auto space-y-6">
                
                {/* Survey Header */}
                <div className="text-center mb-10 pb-10 border-b border-slate-200 dark:border-slate-700">
                     <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">{currentSurvey.title}</h1>
                     <p className="text-slate-500 text-sm whitespace-pre-wrap">{currentSurvey.description}</p>
                </div>

                {/* Question List */}
                <div>
                     {currentSurvey.questions.length === 0 && (
                         <div className="text-center py-12 text-slate-400">
                             <img src="https://illustrations.popsy.co/amber/student-going-to-school.svg" alt="Empty" className="h-48 mx-auto mb-4 opacity-50 grayscale" />
                             <p>点击下方选择题型，添加第一道问卷题目</p>
                         </div>
                     )}
                     
                     {currentSurvey.questions.map((q, idx) => (
                         <QuestionItem 
                           key={q.id} 
                           question={q} 
                           index={idx} 
                           isActive={activeQuestionId === q.id} 
                           onClick={() => setActiveQuestionId(q.id)}
                         />
                     ))}
                </div>

                {/* Add Question Area */}
                <div className="pt-8">
                     <QuestionTypeSelector onSelect={addQuestion} />
                </div>
            </div>
        </div>
    );
};

export default QuestionEditor;
