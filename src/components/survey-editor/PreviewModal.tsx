import React from 'react';
import { useSurveyStore } from '@/stores/surveyStore';

export const PreviewModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    const { currentSurvey } = useSurveyStore();

    if (!isOpen || !currentSurvey) return null;

    const styles = currentSurvey.styles;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-[2rem] w-full max-w-[375px] h-[812px] shadow-2xl relative flex flex-col overflow-hidden border-[12px] border-slate-900">
                {/* 模拟顶栏 */}
                <div className="h-7 w-full bg-slate-900 absolute top-0 left-0 z-10 flex justify-center">
                     <div className="h-5 w-32 bg-black rounded-b-3xl"></div>
                </div>

                <div 
                   className="flex-1 overflow-y-auto w-full h-full relative"
                   style={{ backgroundColor: styles.backgroundColor, color: '#333' }}
                >
                     {/* 背景图片 */}
                     {styles.backgroundImage && (
                         <div className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url(${styles.backgroundImage})`}}></div>
                     )}

                     <div className="relative z-10 pt-16 px-6 pb-20 space-y-8">
                         <div className="text-center font-bold text-2xl" style={{ fontFamily: styles.titleFont, color: styles.primaryColor }}>
                             {currentSurvey.title}
                         </div>
                         <div className="text-sm opacity-70 whitespace-pre-wrap">
                             {currentSurvey.description}
                         </div>

                         <div className="mt-8 space-y-8">
                             {currentSurvey.questions.map((q, idx) => (
                                 <div key={q.id} className="bg-white/80 backdrop-blur rounded-2xl p-5 shadow-sm border border-slate-100">
                                     <div className="font-medium text-[15px] mb-4" style={{ fontFamily: styles.questionFont }}>
                                         {idx + 1}. {q.title} {q.required && <span className="text-red-500">*</span>}
                                     </div>

                                     <div className="space-y-3">
                                        {q.type === 'text' && (
                                            <input type="text" className="w-full border-b border-slate-300 bg-transparent py-2 focus:outline-none" style={{ borderColor: styles.primaryColor }} placeholder="请输入..." />
                                        )}
                                        {['single', 'multiple'].includes(q.type) && q.options?.map(opt => (
                                            <label key={opt.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 cursor-pointer active:bg-slate-50 transition-colors">
                                                <input type={q.type === 'single' ? 'radio' : 'checkbox'} name={`q_${q.id}`} className="w-4 h-4" />
                                                <span className="text-sm">{opt.label}</span>
                                            </label>
                                        ))}
                                        {q.type === 'nps' && (
                                            <div className="flex gap-1 justify-between mt-4">
                                                {[0,1,2,3,4,5,6,7,8,9,10].map(n => (
                                                    <div key={n} className="w-7 h-8 rounded border border-slate-200 flex items-center justify-center text-xs bg-slate-50">{n}</div>
                                                ))}
                                            </div>
                                        )}
                                     </div>
                                 </div>
                             ))}
                         </div>

                         <div className="pt-8">
                             <button className="w-full py-4 rounded-xl font-bold text-white shadow-md transition-transform active:scale-95" style={{ backgroundColor: styles.buttonColor }}>
                                 提交答卷
                             </button>
                         </div>
                     </div>
                </div>

                {/* 返回编辑区 */}
                <button 
                  onClick={onClose}
                  className="absolute -right-16 top-10 text-white hover:text-slate-200"
                >
                    <span className="material-symbols-outlined text-4xl">cancel</span>
                </button>
            </div>
            <div className="ml-8 text-white max-w-sm">
                 <h2 className="text-2xl font-bold mb-4">预览模式</h2>
                 <p className="opacity-80 leading-relaxed">这是受访者在移动端看到的真实效果。请仔细测试逻辑跳转与显示样式。点击设备外侧区域或退出按钮返回编辑器。</p>
            </div>
        </div>
    );
}

export default PreviewModal;
