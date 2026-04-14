import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSurveyStore } from '@/stores/surveyStore';
import { mockApi } from '@/lib/mockApi';

import OutlineTree from '@/components/survey-editor/OutlineTree';
import QuestionEditor from '@/components/survey-editor/QuestionEditor';
import LogicFlowPanel from '@/components/survey-editor/LogicFlowPanel';
import StylePanel from '@/components/survey-editor/StylePanel';
import VersionHistoryPanel from '@/components/survey-editor/VersionHistoryPanel';
import PreviewModal from '@/components/survey-editor/PreviewModal';
import PublishFlowModal from '@/components/survey-editor/PublishFlowModal';

const SurveyEditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentSurvey, initializeSurvey, saveToBackend, saveSnapshot } = useSurveyStore();
  const [rightPanel, setRightPanel] = React.useState<'logic' | 'style' | 'history'>('logic');
  const [isPreviewOpen, setIsPreviewOpen] = React.useState(false);
  const [isPublishOpen, setIsPublishOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    let active = true;
    const fetchSurvey = async () => {
      setLoading(true);
      if (id) {
        try {
          const survey = await mockApi.surveys.get(id);
          if (survey && active) {
            initializeSurvey(JSON.parse(JSON.stringify(survey)));
          }
        } finally {
          if (active) setLoading(false);
        }
      }
    };
    fetchSurvey();
    return () => { active = false; };
  }, [id, initializeSurvey]);

  const handleSave = async () => {
     await saveToBackend();
     alert("问卷保存成功");
  }

  if (loading) {
    return (
      <div className="flex bg-slate-100 dark:bg-slate-900 absolute inset-0 z-50 items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-4xl text-blue-500">sync</span>
      </div>
    );
  }

  return (
    <div className="flex bg-slate-100 dark:bg-slate-900 absolute inset-0 z-50">
      {/* 侧边返回栏 / 工具条 */}
      <div className="w-16 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col items-center py-4 gap-4 flex-shrink-0">
          <button onClick={() => navigate('/surveys')} className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 transition-colors" title="返回列表">
             <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          
          <div className="w-8 h-px bg-slate-200 dark:bg-slate-700 my-2"></div>
          
          <button onClick={handleSave} className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 flex flex-col items-center justify-center transition-colors" title="保存">
             <span className="material-symbols-outlined text-xl">save</span>
          </button>
          
          <button onClick={() => setRightPanel('logic')} className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center transition-colors ${rightPanel === 'logic' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500'}`} title="题目与逻辑">
             <span className="material-symbols-outlined text-xl">tune</span>
          </button>
          
          <button onClick={() => setIsPreviewOpen(true)} className="w-10 h-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 flex flex-col items-center justify-center text-slate-500 transition-colors" title="预览">
             <span className="material-symbols-outlined text-xl">visibility</span>
          </button>
          <button onClick={() => setRightPanel('style')} className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center transition-colors ${rightPanel === 'style' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500'}`} title="外观设置">
             <span className="material-symbols-outlined text-xl">palette</span>
          </button>

          <div className="mt-auto flex flex-col gap-3">
             <button onClick={() => saveSnapshot('draft')} className="w-10 h-10 rounded-xl hover:bg-slate-100 flex flex-col items-center justify-center text-slate-500 dark:hover:bg-slate-700 transition-colors" title="生成草稿历史快照">
               <span className="material-symbols-outlined text-xl">camera</span>
             </button>
             <button onClick={() => setRightPanel('history')} className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center transition-colors ${rightPanel === 'history' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500'}`} title="草稿历史">
               <span className="material-symbols-outlined text-xl">history</span>
             </button>
             <div className="w-6 h-px bg-slate-200 dark:bg-slate-700 my-1 mx-auto"></div>
             
             {currentSurvey?.status === 'published' && (
                <button 
                  onClick={() => navigate(`/surveys/${id}/distribution`)} 
                  className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 flex flex-col items-center justify-center transition-colors" 
                  title="分发策略"
                >
                  <span className="material-symbols-outlined text-xl">share</span>
                </button>
             )}

             <button onClick={() => setIsPublishOpen(true)} className="w-10 h-10 rounded-xl hover:bg-slate-100 flex flex-col items-center justify-center text-slate-500 dark:hover:bg-slate-700 transition-colors" title="发布回收">
               <span className="material-symbols-outlined text-xl text-green-600 dark:text-green-400">send</span>
             </button>
          </div>
      </div>

      <OutlineTree />
      <div className="flex-1 overflow-hidden relative">
          <QuestionEditor />
      </div>
      
      {rightPanel === 'logic' && <LogicFlowPanel />}
      {rightPanel === 'style' && <StylePanel />}
      {rightPanel === 'history' && <VersionHistoryPanel />}

      <PreviewModal isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
      <PublishFlowModal isOpen={isPublishOpen} onClose={() => setIsPublishOpen(false)} />
    </div>
  );
};

export default SurveyEditorPage;
