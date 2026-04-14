import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  BarChart2, 
  Plus, 
  Search, 
  Filter, 
  Layout, 
  Zap,
  ChevronRight,
  TrendingUp,
  FileCheck,
  History
} from 'lucide-react';
import ReportList from '@/components/insight-report/ReportList';
import ReportEditor from '@/components/insight-report/ReportEditor';
import ReportViewer from '@/components/insight-report/ReportViewer';
import { InsightReport } from '@/types';
import { useInsightReportStore } from '@/stores/useInsightReportStore';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

const InsightReportPage: React.FC = () => {
  const [view, setView] = useState<'list' | 'editor' | 'viewer'>('list');
  const [selectedReport, setSelectedReport] = useState<InsightReport | null>(null);
  const { reports, fetchReports, isLoading } = useInsightReportStore();

  // Mock analysis results from Module 06 to pass to editor
  const mockAnalysisResults = [
    { id: 'RES-001', name: '2026交付体验全量数据分析', description: '覆盖全国 50+ 交付中心，包含 NPS、等待时长等核心指标。', createdAt: '2026-04-10T09:00:00Z' },
    { id: 'RES-002', name: '车机系统 OTA 升级满意度调研', description: '针对 v2.5.0 版本升级后的用户情绪及功能反馈。', createdAt: '2026-04-12T10:00:00Z' },
  ];

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleCreateNew = () => {
    setView('editor');
  };

  const handleSelectReport = (report: InsightReport) => {
    setSelectedReport(report);
    setView('viewer');
  };

  const handleBackToList = () => {
    setView('list');
    setSelectedReport(null);
  };

  if (view === 'editor') {
    return (
      <div className="h-screen bg-white">
        <ReportEditor onBack={handleBackToList} analysisResults={mockAnalysisResults} />
      </div>
    );
  }

  if (view === 'viewer' && selectedReport) {
    return (
      <div className="h-screen bg-white flex flex-col">
        {/* Simple Top Bar for Viewer */}
        <div className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleBackToList} className="text-slate-500 hover:text-slate-800">
              <ChevronRight className="w-5 h-5 rotate-180" />
              返回
            </Button>
            <div className="h-6 w-[1px] bg-slate-200" />
            <h1 className="font-bold text-slate-800">{selectedReport.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">分享</Button>
            <Button size="sm">导出</Button>
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          <ReportViewer report={selectedReport} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-600 font-black uppercase tracking-widest text-[10px]">
              <Zap className="w-3 h-3 fill-current" />
              Insight & Knowledge
            </div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tight">洞察报告</h1>
            <p className="text-slate-400 font-medium max-w-lg">
              自动提炼分析数据，生成专业洞察报告，助力团队高效协同与决策。
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="rounded-2xl text-slate-600 font-bold px-6 py-4 flex items-center gap-2">
              <History className="w-4 h-4" />
              生成记录
            </Button>
            <Button onClick={handleCreateNew} className="rounded-2xl bg-slate-900 text-white font-bold px-8 py-4 shadow-2xl shadow-slate-200 flex items-center gap-2 hover:scale-105 transition-all">
              <Plus className="w-5 h-5" />
              新建洞察报告
            </Button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: '报告总数', value: reports.length, icon: FileText, color: 'blue' },
            { label: '本月新增', value: 3, icon: TrendingUp, color: 'green' },
            { label: '已发布', value: reports.filter(r => r.status === 'published').length, icon: FileCheck, color: 'indigo' },
            { label: '待评审', value: 2, icon: History, color: 'orange' },
          ].map((stat, i) => (
            <Card key={i} className="p-6 border-slate-100 bg-white/60 backdrop-blur shadow-sm hover:shadow-md transition-all flex items-center gap-4 group">
              <div className={cn(
                "p-3 rounded-2xl transition-all group-hover:scale-110 shadow-sm",
                stat.color === 'blue' ? "bg-blue-50 text-blue-600" :
                stat.color === 'green' ? "bg-green-50 text-green-600" :
                stat.color === 'indigo' ? "bg-indigo-50 text-indigo-600" : "bg-orange-50 text-orange-600"
              )}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-800">{stat.value}</span>
                  <span className="text-[10px] text-slate-400 font-bold mb-0.5">份</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <ReportList onSelect={handleSelectReport} onCreate={handleCreateNew} />
      </div>
    </div>
  );
};

export default InsightReportPage;
