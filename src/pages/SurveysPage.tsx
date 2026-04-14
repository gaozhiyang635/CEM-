import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockApi } from '@/lib/mockApi';
import type { Survey, SurveyTemplate, QuestionBankItem } from '@/types/survey';

const SurveysPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'my' | 'templates' | 'bank'>('my');
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [templates, setTemplates] = useState<SurveyTemplate[]>([]);
  const [questionBank, setQuestionBank] = useState<QuestionBankItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === 'my') {
          const res = await mockApi.surveys.list();
          setSurveys(res.data);
        } else if (activeTab === 'templates') {
          const res = await mockApi.surveys.listTemplates();
          setTemplates(res);
        } else if (activeTab === 'bank') {
          const res = await mockApi.surveys.listQuestionBank();
          setQuestionBank(res);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeTab]);

  const handleCreateEmpty = async () => {
    const newSurvey = await mockApi.surveys.create({ title: '无标题问卷', description: '请在此处添加描述...' });
    navigate(`/surveys/${newSurvey.id}/edit`);
  };

  const handleUseTemplate = async (template: SurveyTemplate) => {
    const newSurvey = await mockApi.surveys.create({
      title: `基于《${template.title}》的问卷`,
      description: '这是您刚刚通过模板生成的问卷，请进行编辑。',
      questions: template.questions,
      referenceTemplateId: template.id
    });
    navigate(`/surveys/${newSurvey.id}/edit`);
  };

  return (
    <div className="flex h-full flex-col bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <header className="flex-none px-8 py-6 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">问卷设计与管理</h1>
            <p className="text-sm text-slate-500 mt-1">创建、分发并分析您的调研问卷</p>
          </div>
          <button 
            onClick={handleCreateEmpty}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm font-medium transition-colors"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            新建空白问卷
          </button>
        </div>

        <div className="flex border-b border-slate-200 dark:border-slate-700 gap-8">
          {[
            { id: 'my', label: '我的问卷' },
            { id: 'templates', label: '模板市场' },
            { id: 'bank', label: '公共题库' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 px-1 text-sm font-medium relative ${
                activeTab === tab.id 
                  ? 'text-blue-600 dark:text-blue-400' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 overflow-auto p-8">
        {loading ? (
           <div className="flex justify-center items-center h-48">
              <span className="material-symbols-outlined animate-spin text-3xl text-blue-500">sync</span>
           </div>
        ) : (
          <div>
            {activeTab === 'my' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {surveys.map(survey => (
                  <div key={survey.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 hover:shadow-lg transition-shadow flex flex-col group cursor-pointer" onClick={() => navigate(`/surveys/${survey.id}/edit`)}>
                    <div className="flex justify-between items-start mb-3">
                      <div className={`px-2 py-0.5 rounded text-xs font-medium ${
                        survey.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                      }`}>
                        {survey.status === 'published' ? '已发布' : '草稿'}
                      </div>
                      <button className="text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-xl">more_horiz</span>
                      </button>
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 line-clamp-1">{survey.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 flex-1">{survey.description}</p>
                    <div className="flex justify-between items-center text-xs text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-3">
                      <div className="flex items-center gap-4">
                        <span>{survey.questions?.length || 0} 道题目</span>
                        <span>{new Date(survey.createdAt).toLocaleDateString()}</span>
                      </div>
                      {survey.status === 'published' && (
                        <div className="flex gap-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/surveys/${survey.id}/distribution`);
                            }}
                            className="px-3 py-1 bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-md font-bold transition-all flex items-center gap-1"
                            title="分发设置"
                          >
                            <span className="material-symbols-outlined text-[14px]">send</span>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/surveys/${survey.id}/data`);
                            }}
                            className="px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                          >
                            数据回收
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/surveys/${survey.id}/analysis`);
                            }}
                            className="px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors"
                          >
                            洞察分析
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'templates' && (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {templates.map(tpl => (
                  <div key={tpl.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all group flex flex-col">
                    <div className="h-40 w-full overflow-hidden relative">
                      <img src={tpl.coverImage} alt={tpl.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleUseTemplate(tpl); }}
                          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
                        >
                          使用此模板
                        </button>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">{tpl.title}</h3>
                      <div className="flex gap-2 flex-wrap mb-4 flex-1">
                        {tpl.industryTags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex justify-between items-center text-xs text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-3">
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">visibility</span> {tpl.usageCount} 次引用</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'bank' && (
              <div className="max-w-4xl">
                 <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    {questionBank.map((q, idx) => (
                      <div key={q.id} className={`p-5 flex items-start gap-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${idx !== questionBank.length -1 ? 'border-b border-slate-100 dark:border-slate-700' : ''}`}>
                        <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                           <span className="material-symbols-outlined">
                              {q.type === 'single' ? 'radio_button_checked' : q.type === 'nps' ? 'speed' : 'check_box'}
                           </span>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-base font-medium text-slate-800 dark:text-slate-100 mb-1">{q.title}</h4>
                            <div className="flex gap-2 mb-2">
                                {q.tags.map(tag => (
                                    <span key={tag} className="text-xs text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            {q.options && (
                                <p className="text-sm text-slate-400 line-clamp-1">{q.options.map(o => o.label).join(' | ')}</p>
                            )}
                        </div>
                        <div className="text-right">
                             <div className="text-xs text-slate-400 mb-2">{q.usageCount} 次引用</div>
                             <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">预览</button>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default SurveysPage;
