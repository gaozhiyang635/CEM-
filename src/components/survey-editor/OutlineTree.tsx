import React from 'react';
import { useSurveyStore } from '@/stores/surveyStore';

const OutlineTree: React.FC = () => {
  const currentSurvey = useSurveyStore(state => state.currentSurvey);
  const activeQuestionId = useSurveyStore(state => state.activeQuestionId);
  const setActiveQuestionId = useSurveyStore(state => state.setActiveQuestionId);

  if (!currentSurvey) return null;

  return (
    <div className="w-64 border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <h2 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span className="material-symbols-outlined text-lg">format_list_bulleted</span>
          问卷大纲
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {currentSurvey.questions.length === 0 ? (
          <div className="p-4 text-sm text-slate-500 text-center">暂无题目</div>
        ) : (
          currentSurvey.questions.map((q, index) => {
            const isActive = activeQuestionId === q.id;
            return (
              <div
                key={q.id}
                onClick={() => setActiveQuestionId(q.id)}
                className={`p-2 rounded cursor-pointer text-sm flex items-center gap-2 transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 font-medium' 
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                }`}
              >
                <div className="w-5 text-slate-400 font-mono text-xs text-right shrink-0">{index + 1}.</div>
                <span className="material-symbols-outlined text-[16px] text-slate-400 shrink-0">
                  {q.type === 'single' ? 'radio_button_checked' :
                   q.type === 'multiple' ? 'check_box' :
                   q.type === 'nps' ? 'speed' :
                   q.type === 'text' ? 'short_text' : 'help_outline'}
                </span>
                <span className="truncate">{q.title || '无标题'}</span>
              </div>
            );
          })
        )}
      </div>
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
         <div className="text-xs text-slate-500 flex items-center gap-1">
             <span className="material-symbols-outlined text-[14px]">info</span>
             支持拖拽排序 (待完善)
         </div>
      </div>
    </div>
  );
};

export default OutlineTree;
