import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  BarChart2, 
  MessageSquare, 
  Download, 
  Share2, 
  Maximize2, 
  Layers,
  ChevronDown,
  Info,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { InsightReport, ReportSection, Annotation } from '@/types';
import { useInsightReportStore } from '@/stores/useInsightReportStore';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import AnnotationPanel from './AnnotationPanel';
import ExportModal from './ExportModal';

interface ReportViewerProps {
  report: InsightReport;
  editable?: boolean;
}

const ReportViewer: React.FC<ReportViewerProps> = ({ report, editable = false }) => {
  const { fetchAnnotations, annotations } = useInsightReportStore();
  const [showAnnotations, setShowAnnotations] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    fetchAnnotations(report.id);
  }, [report.id, fetchAnnotations]);

  const renderSection = (section: ReportSection) => {
    switch (section.type) {
      case 'summary':
        return (
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-600 leading-relaxed text-lg italic border-l-4 border-blue-500 pl-6 py-2 bg-blue-50/30 rounded-r-xl">
              {section.content}
            </p>
          </div>
        );
      case 'text':
        return (
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-600 leading-relaxed">
              {section.content}
            </p>
          </div>
        );
      case 'chart':
        return (
          <div className="space-y-4">
            <div className="h-[400px] w-full bg-slate-50 border border-slate-200 rounded-3xl flex items-center justify-center group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-center space-y-2 z-10 transition-transform group-hover:scale-110">
                <BarChart2 className="w-16 h-16 text-slate-300 mx-auto" />
                <p className="text-sm font-medium text-slate-400">图表 ID: {section.chartId}</p>
                <div className="flex gap-2 justify-center">
                  <Badge variant="outline" className="text-[10px] bg-white">销售额趋势</Badge>
                  <Badge variant="outline" className="text-[10px] bg-white">区域对比</Badge>
                </div>
              </div>
              <Button size="sm" variant="ghost" className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 backdrop-blur shadow-sm">
                <Maximize2 className="w-4 h-4" />
              </Button>
            </div>
            {section.content && (
              <p className="text-sm text-slate-500 italic text-center">
                图注：{section.content}
              </p>
            )}
          </div>
        );
      case 'conclusion':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {section.insights?.map((insight, idx) => (
              <div key={idx} className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex items-center gap-3 mb-3">
                  <div className={cn(
                    "p-1.5 rounded-lg",
                    insight.confidenceLevel === 'high' ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"
                  )}>
                    {insight.confidenceLevel === 'high' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors">{insight.title}</h4>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">{insight.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-2 text-[10px] font-medium text-slate-400">
                    <Info className="w-3 h-3" />
                    置信度: {insight.confidence}%
                  </div>
                  <Badge className="text-[9px] bg-slate-50 text-slate-500 border-none px-2 py-0 mt-0.5 uppercase tracking-wider">
                    {insight.evidence?.analysisMethod || '数据支撑'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-full bg-slate-100/50">
      {/* Sidebar Navigation for Report Sections */}
      <div className="w-64 bg-white border-r border-slate-200 p-6 hidden lg:flex flex-col gap-6 sticky top-0 h-full overflow-y-auto">
        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2 mb-3">报告目录</p>
          {report.sections.map((section, idx) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-3 group",
                activeSection === section.id || (idx === 0 && !activeSection)
                  ? "bg-blue-50 text-blue-700 shadow-sm"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              )}
            >
              <div className={cn(
                "w-1.5 h-1.5 rounded-full transition-all group-hover:scale-150",
                activeSection === section.id || (idx === 0 && !activeSection) ? "bg-blue-600" : "bg-slate-300"
              )} />
              {section.title}
            </button>
          ))}
        </div>

        <div className="mt-auto space-y-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-800 mb-1">报告信息</p>
            <div className="space-y-2 mt-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400 font-medium">版本</span>
                <span className="text-slate-600 font-bold">{report.version}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400 font-medium">作者</span>
                <span className="text-slate-600 font-bold">张明</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400 font-medium">更新时间</span>
                <span className="text-slate-600 font-bold">{new Date(report.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <Button size="sm" variant="outline" className="w-full gap-2 rounded-xl text-xs py-5 border-slate-200" onClick={() => setShowAnnotations(!showAnnotations)}>
              <MessageSquare className="w-3.5 h-3.5" />
              协同批注 ({annotations.length})
            </Button>
            <Button size="sm" variant="outline" className="w-full gap-2 rounded-xl text-xs py-5 border-slate-200" onClick={() => setShowExport(true)}>
              <Download className="w-3.5 h-3.5" />
              导出报告
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-12 lg:px-20 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Cover Header */}
          <div className="bg-white rounded-3xl p-12 shadow-sm border border-slate-200 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600" />
            <div className="absolute top-0 right-0 p-8 text-blue-50 group-hover:text-blue-100 transition-colors pointer-events-none">
              <FileText className="w-32 h-32 rotate-12 opacity-10" />
            </div>
            
            <Badge className="bg-blue-600 text-white border-none mb-6 px-3 py-1 font-bold tracking-wider">洞察报告</Badge>
            <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-tight">
              {report.title}
            </h1>
            <p className="text-xl text-slate-500 mt-4 leading-relaxed max-w-2xl font-medium">
              {report.description}
            </p>
            
            <div className="flex items-center gap-6 mt-12 pt-8 border-t border-slate-100">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600 shadow-sm">ZM</div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600 shadow-sm">LH</div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400 shadow-sm">+3人员</div>
              </div>
              <div className="h-6 w-[1px] bg-slate-200" />
              <div className="flex gap-2">
                {report.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="bg-slate-100 text-slate-500 text-[10px] uppercase font-bold tracking-widest">{tag}</Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Sections */}
          {report.sections.map((section) => (
            <section 
              key={section.id} 
              id={section.id} 
              className={cn(
                "space-y-6 scroll-mt-24 transition-all duration-500",
                activeSection === section.id ? "scale-[1.02]" : ""
              )}
            >
              <div className="flex items-center justify-between bg-white/40 backdrop-blur-sm p-4 rounded-2xl border border-slate-100/50 sticky top-4 z-[5] shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center">
                    <span className="text-blue-600 font-black text-xs">{(report.sections.indexOf(section) + 1).toString().padStart(2, '0')}</span>
                  </div>
                  <h2 className="text-xl font-black text-slate-800 uppercase tracking-wide">
                    {section.title}
                  </h2>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="w-8 h-8 p-0 rounded-lg hover:bg-white" onClick={() => setShowAnnotations(true)}>
                    <MessageSquare className="w-4 h-4 text-slate-400" />
                  </Button>
                  <Button variant="ghost" size="sm" className="w-8 h-8 p-0 rounded-lg hover:bg-white">
                    <Share2 className="w-4 h-4 text-slate-400" />
                  </Button>
                </div>
              </div>

              <Card className="p-8 border-slate-200 bg-white/80 backdrop-blur shadow-sm hover:shadow-md transition-all duration-500">
                {renderSection(section)}
              </Card>
            </section>
          ))}

          {/* Footer */}
          <div className="py-12 border-t border-slate-200 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-slate-400 text-xs font-bold tracking-[0.2em] uppercase">
              <Layers className="w-4 h-4" />
              CEM 客户洞察平台
            </div>
            <p className="text-[10px] text-slate-400">
              机密报告 · 仅供内部审阅 · 导出时间: {new Date().toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Floating Overlays */}
      {showAnnotations && (
        <AnnotationPanel 
          reportId={report.id} 
          annotations={annotations} 
          onClose={() => setShowAnnotations(false)} 
        />
      )}

      {showExport && (
        <ExportModal 
          report={report} 
          onClose={() => setShowExport(false)} 
        />
      )}
    </div>
  );
};

export default ReportViewer;
