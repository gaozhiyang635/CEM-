import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Database, 
  Download, 
  Activity, 
  Scissors, 
  Tag, 
  Archive,
  ChevronLeft,
  Search,
  RefreshCw,
  Bell,
  Settings
} from 'lucide-react';
import { useDataCollectionStore } from '@/stores/dataCollectionStore';
import { useSurveyStore } from '@/stores/surveyStore';
import RecoveryOverview from '@/components/data-collection/RecoveryOverview';
import CleansingWorkflow from '@/components/data-collection/CleansingWorkflow';
import StatisticsDashboard from '@/components/data-collection/StatisticsDashboard';
import ExportManager from '@/components/data-collection/ExportManager';
import DataRecordTable from '@/components/data-collection/DataRecordTable';
import ProgressMonitor from '@/components/data-collection/ProgressMonitor';
import ArchiveManager from '@/components/data-collection/ArchiveManager';

type TabType = 'recovery' | 'cleansing' | 'statistics' | 'export' | 'records' | 'monitor' | 'archive';

const DataCollectionPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('recovery');
  
  const { fetchResponses, fetchStats, fetchRules, fetchQualityReport } = useDataCollectionStore();
  const { currentSurvey, fetchSurvey } = useSurveyStore();

  useEffect(() => {
    if (id) {
      fetchSurvey(id);
      fetchResponses(id);
      fetchStats(id);
      fetchRules(id);
      fetchQualityReport(id);
    }
  }, [id]);

  const tabs = [
    { id: 'recovery', label: '回收概览', icon: Database },
    { id: 'monitor', label: '进度监控', icon: Activity },
    { id: 'cleansing', label: '数据清洗', icon: Scissors },
    { id: 'statistics', label: '统计汇总', icon: BarChart3 },
    { id: 'records', label: '明细标记', icon: Tag },
    { id: 'export', label: '数据导出', icon: Download },
    { id: 'archive', label: '数据归档', icon: Archive },
  ];

  const renderContent = () => {
    if (!id) return null;
    
    switch (activeTab) {
      case 'recovery': return <RecoveryOverview surveyId={id} />;
      case 'cleansing': return <CleansingWorkflow surveyId={id} />;
      case 'statistics': return <StatisticsDashboard surveyId={id} />;
      case 'export': return <ExportManager surveyId={id} />;
      case 'records': return <DataRecordTable surveyId={id} />;
      case 'monitor': return <ProgressMonitor surveyId={id} />;
      case 'archive': return <ArchiveManager surveyId={id} />;
      default: return <RecoveryOverview surveyId={id} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 flex-col">
      {/* Header */}
      <header className="h-16 bg-[#2563EB] text-white flex items-center justify-between px-6 shrink-0 z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/surveys')}
            className="p-1 hover:bg-white/10 rounded-md transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="h-8 w-px bg-white/20 mx-1" />
          <h1 className="text-lg font-bold">
            数据收集与清洗: <span className="font-normal opacity-90">{currentSurvey?.title || '加载中...'}</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
            <input 
              type="text" 
              placeholder="搜索问卷、数据..." 
              className="bg-white/10 border-none rounded-full pl-10 pr-4 py-1.5 text-sm focus:ring-2 focus:ring-white/30 w-64 placeholder:text-white/50 outline-none"
            />
          </div>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#2563EB]" />
          </button>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold ring-2 ring-white/10">
            管理员
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-60 bg-white border-r border-gray-200 flex flex-col pt-4 shrink-0 overflow-y-auto">
          <div className="px-4 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            管理菜单
          </div>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`
                  flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all group
                  ${isActive 
                    ? 'text-[#2563EB] bg-blue-50 border-l-4 border-[#2563EB]' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#2563EB] border-l-4 border-transparent'}
                `}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#2563EB]' : 'text-gray-400 group-hover:text-[#2563EB]'}`} />
                {tab.label}
              </button>
            );
          })}
          
          <div className="mt-auto p-4 border-t border-gray-100">
            <button className="flex items-center gap-3 px-2 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 w-full transition-colors">
              <Settings className="w-5 h-5 text-gray-400" />
              同步配置
            </button>
            <button className="flex items-center gap-3 px-2 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 w-full transition-colors">
              <RefreshCw className="w-5 h-5 text-gray-400" />
              刷新数据
            </button>
          </div>
        </nav>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 relative">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default DataCollectionPage;
