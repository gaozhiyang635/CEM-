import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSurveyStore } from '@/stores/surveyStore';
import { mockApi } from '@/lib/mockApi';

export const PublishFlowModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    const navigate = useNavigate();
    const { currentSurvey, saveSnapshot } = useSurveyStore();
    const [step, setStep] = useState<'compliance' | 'settings' | 'success'>('compliance');
    const [isChecking, setIsChecking] = useState(false);
    const [violations, setViolations] = useState<any[]>([]);

    if (!isOpen || !currentSurvey) return null;

    const handleStartCheck = async () => {
        setIsChecking(true);
        try {
            const res = await mockApi.surveys.checkCompliance(currentSurvey);
            if (res.passed) {
                setStep('settings');
            } else {
                setViolations(res.violations);
            }
        } finally {
            setIsChecking(false);
        }
    };

    const handlePublish = async () => {
        // Mock publishing logic
        saveSnapshot('published');
        setStep('success');
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl relative overflow-hidden flex flex-col">
                 <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                    <span className="material-symbols-outlined">close</span>
                 </button>

                 {/* Step: Compliance Check */}
                 {step === 'compliance' && (
                     <div className="p-8 pb-10">
                         <div className="text-center mb-8">
                             <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 mx-auto flex items-center justify-center mb-4">
                                 <span className="material-symbols-outlined text-3xl">verified_user</span>
                             </div>
                             <h2 className="text-2xl font-bold dark:text-white">发布前合规检测</h2>
                             <p className="text-slate-500 mt-2">将对题目文本和逻辑进行拦截审查以保障无敏感违规信息。</p>
                         </div>

                         {isChecking ? (
                             <div className="flex flex-col items-center justify-center h-32 space-y-4">
                                 <span className="material-symbols-outlined animate-spin text-4xl text-blue-500">sync</span>
                                 <span className="text-sm text-slate-500">正在检查规则项...</span>
                             </div>
                         ) : violations.length > 0 ? (
                             <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border border-red-100 dark:border-red-800/30">
                                  <h3 className="text-red-700 dark:text-red-400 font-bold flex items-center gap-2 mb-4">
                                      <span className="material-symbols-outlined">error</span>
                                      检测未通过 ({violations.length} 项风险)
                                  </h3>
                                  <ul className="space-y-3">
                                      {violations.map((v, idx) => (
                                          <li key={idx} className="text-sm text-red-600 dark:text-red-300 flex items-start gap-2">
                                              <span className="material-symbols-outlined text-[16px] mt-0.5">adjust</span>
                                              <div>
                                                  <strong>{v.rule}：</strong>{v.details}
                                              </div>
                                          </li>
                                      ))}
                                  </ul>
                                  <div className="mt-6 flex justify-end gap-3">
                                      <button onClick={onClose} className="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-lg">稍后修改</button>
                                      <button onClick={handleStartCheck} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md">再次检测</button>
                                  </div>
                             </div>
                         ) : (
                             <div className="text-center mt-8">
                                 <button onClick={handleStartCheck} className="px-8 py-3 bg-blue-600 text-white rounded-xl shadow font-medium text-lg hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95">
                                     开始检测
                                 </button>
                             </div>
                         )}
                     </div>
                 )}

                 {/* Step: Publish Settings */}
                 {step === 'settings' && (
                     <div className="p-8 pb-10">
                         <h2 className="text-2xl font-bold dark:text-white mb-6 flex items-center gap-2">
                             <span className="material-symbols-outlined text-green-500">check_circle</span>
                             检测通过，发布设置
                         </h2>
                         <div className="space-y-6">
                             <div>
                                 <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">问卷名称提取</label>
                                 <input type="text" defaultValue={currentSurvey.title} className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900/50" />
                             </div>
                             <div className="grid grid-cols-2 gap-6">
                                 <div>
                                     <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">目标回收数量限制</label>
                                     <input type="number" defaultValue="0" className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900/50" />
                                     <span className="text-xs text-slate-400 mt-1 inline-block">0 表示不限制</span>
                                 </div>
                                 <div>
                                     <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">答题时间限制(分钟)</label>
                                     <input type="number" defaultValue="0" className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900/50" />
                                     <span className="text-xs text-slate-400 mt-1 inline-block">0 表示不限制</span>
                                 </div>
                             </div>
                             <div>
                                  <label className="flex items-center gap-3">
                                      <div className="w-12 h-6 bg-blue-600 rounded-full cursor-pointer relative">
                                          <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow"></div>
                                      </div>
                                      <span className="text-sm text-slate-700 dark:text-slate-300">允许匿名作答</span>
                                  </label>
                             </div>
                         </div>
                         <div className="mt-8 flex justify-end gap-3">
                              <button onClick={onClose} className="px-5 py-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-medium">取消</button>
                              <button onClick={handlePublish} className="px-8 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md font-bold transition-transform active:scale-95">验证并发布</button>
                         </div>
                     </div>
                 )}

                 {/* Step: Success */}
                 {step === 'success' && (
                     <div className="p-8 pb-12 text-center">
                         <div className="w-20 h-20 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mx-auto mb-6">
                             <span className="material-symbols-outlined text-4xl text-green-600 dark:text-green-400">task_alt</span>
                         </div>
                         <h2 className="text-2xl font-bold dark:text-white mb-2">发布成功！</h2>
                         <p className="text-slate-500 mb-8">您的调研问卷已生成链接，随时可以投放给用户群体。</p>
                         
                         <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex items-center gap-4 max-w-md mx-auto">
                             <code className="text-sm text-blue-600 truncate flex-1 text-left">https://cem.app/s/{currentSurvey.id.slice(4)}</code>
                             <button className="px-4 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-md font-medium text-sm flex items-center gap-1 hover:bg-slate-100 hover:text-blue-600 transition-colors">
                                 <span className="material-symbols-outlined text-[16px]">content_copy</span>
                                 复制
                             </button>
                         </div>

                         <div className="flex flex-col gap-3 max-w-md mx-auto mt-8">
                             <button 
                                onClick={() => navigate(`/surveys/${currentSurvey.id}/distribution`)}
                                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-transform active:scale-95"
                              >
                                前往执行问卷分发
                                <span className="material-symbols-outlined">arrow_forward</span>
                              </button>
                              <button onClick={onClose} className="text-slate-500 font-medium hover:underline text-sm">关闭窗口并返回</button>
                         </div>
                     </div>
                 )}
            </div>
        </div>
    )
}

export default PublishFlowModal;
