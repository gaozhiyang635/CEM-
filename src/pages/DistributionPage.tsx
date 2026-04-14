import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDistributionStore } from '@/stores/distributionStore';
import { useSurveyStore } from '@/stores/surveyStore';
import { mockApi } from '@/lib/mockApi';

// Components (To be implemented)
import AudienceSelector from '@/components/distribution/AudienceSelector';
import ChannelSelector from '@/components/distribution/ChannelSelector';
import MatchingAnalytics from '@/components/distribution/MatchingAnalytics';
import DistributionTasks from '@/components/distribution/DistributionTasks';
import PermissionControl from '@/components/distribution/PermissionControl';

const DistributionPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { initialize: initDistribution, activePackage } = useDistributionStore();
  const { currentSurvey, initializeSurvey } = useSurveyStore();
  
  const [activeTab, setActiveTab] = useState<'audience' | 'channels' | 'analytics' | 'history' | 'permissions'>('audience');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const [survey] = await Promise.all([
          mockApi.surveys.get(id),
          initDistribution(id)
        ]);
        if (survey) {
          initializeSurvey(survey);
        }
      } catch (error) {
        console.error("Failed to load distribution data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, initDistribution, initializeSurvey]);

  if (loading) {
    return (
      <div className="flex bg-slate-50 dark:bg-slate-900 absolute inset-0 z-50 items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-4xl text-blue-500">sync</span>
      </div>
    );
  }

  const tabs = [
    { id: 'audience', label: '人群包圈选', icon: 'groups' },
    { id: 'channels', label: '分发渠道', icon: 'send' },
    { id: 'analytics', label: '匹配与预估', icon: 'analytics' },
    { id: 'history', label: '分发记录', icon: 'history' },
    { id: 'permissions', label: '权限设置', icon: 'admin_panel_settings' },
  ];

  return (
    <div className="flex h-full flex-col bg-slate-50 dark:bg-slate-900 overflow-hidden">
      {/* Header */}
      <header className="flex-none px-8 py-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => navigate(`/surveys/${id}/edit`)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full text-slate-500 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">问卷分发与策略</h1>
              <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-xs font-medium">待分发</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">问卷：{currentSurvey?.title}</p>
          </div>
          
          <div className="ml-auto flex gap-3">
             <button className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
               存为草稿
             </button>
             <button 
               className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm transition-colors flex items-center gap-2"
               onClick={() => setActiveTab('channels')}
             >
               下一步：分发配置
             </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 px-1 text-sm font-medium relative flex items-center gap-2 transition-colors ${
                activeTab === tab.id 
                  ? 'text-blue-600 dark:text-blue-400' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <span className="material-symbols-outlined text-lg">{tab.icon}</span>
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Content Area */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-8">
          {activeTab === 'audience' && <AudienceSelector />}
          {activeTab === 'channels' && <ChannelSelector />}
          {activeTab === 'analytics' && <MatchingAnalytics />}
          {activeTab === 'history' && <DistributionTasks />}
          {activeTab === 'permissions' && <PermissionControl />}
        </div>
      </main>
    </div>
  );
};

export default DistributionPage;
