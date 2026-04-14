import React from 'react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Plus, 
  ChevronRight,
  TrendingUp,
  FileText,
  MessageSquare,
  Sparkles,
  Book,
  Grid,
  List,
  Library
} from 'lucide-react';
import TemplateLibrary from '@/components/insight-report/TemplateLibrary';
import { useInsightReportStore } from '@/stores/useInsightReportStore';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

const KnowledgeBasePage: React.FC = () => {
  const { templates } = useInsightReportStore();

  const handleUseTemplate = (template: any) => {
    console.log('Using template:', template.name);
    // In a real app, this would redirect to the editor with this template selected
    window.location.hash = '/insight-reports'; // Simple simulation
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-10 flex flex-col">
      <div className="max-w-7xl mx-auto w-full space-y-10 flex-1">
        {/* Secondary Navigation / Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-slate-200">
              <Library className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2 uppercase">
                知识管理
                <Badge className="bg-blue-100 text-blue-600 border-none px-2 py-0 text-[10px] uppercase font-black ml-2">Beta</Badge>
              </h1>
              <div className="flex items-center gap-2 mt-0.5 text-slate-400 text-xs font-bold uppercase tracking-widest">
                <Book className="w-3 h-3" />
                资源、模板与洞察沉淀
              </div>
            </div>
          </div>
          
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
            <button className="px-6 py-2.5 rounded-lg text-sm font-black bg-slate-900 text-white shadow-lg shadow-slate-200 transition-all">模板库</button>
            <button className="px-6 py-2.5 rounded-lg text-sm font-black text-slate-400 hover:text-slate-600 transition-all">最佳实践</button>
            <button className="px-6 py-2.5 rounded-lg text-sm font-black text-slate-400 hover:text-slate-600 transition-all">词库字典</button>
          </div>
        </div>

        {/* Dynamic Content */}
        <TemplateLibrary onUseTemplate={handleUseTemplate} />
      </div>

      {/* Footer Info */}
      <div className="max-w-7xl mx-auto w-full py-12 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-400">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-4 h-4 text-amber-500" />
          知识即财富
        </div>
        <div className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em]">
          <a href="#" className="hover:text-blue-600 transition-colors">使用指南</a>
          <a href="#" className="hover:text-blue-600 transition-colors">模板标准</a>
          <a href="#" className="hover:text-blue-600 transition-colors">贡献者名单</a>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBasePage;
