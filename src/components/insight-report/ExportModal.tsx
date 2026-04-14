import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Mail, 
  FileText, 
  FileCode, 
  Presentation, 
  FileJson,
  CheckCircle2,
  Loader2,
  Settings2,
  Lock,
  Printer
} from 'lucide-react';
import { InsightReport, ExportFormat, ExportConfig } from '@/types';
import { useInsightReportStore } from '@/stores/useInsightReportStore';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';

interface ExportModalProps {
  report: InsightReport;
  onClose: () => void;
}

const ExportModal: React.FC<ExportModalProps> = ({ report, onClose }) => {
  const { exportReport } = useInsightReportStore();
  const [format, setFormat] = useState<ExportFormat>('pdf');
  const [isExporting, setIsExporting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [config, setConfig] = useState<Partial<ExportConfig>>({
    includeAttachments: true,
    watermark: true,
    emailTo: ''
  });

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportReport({
        reportId: report.id,
        format,
        includeAttachments: config.includeAttachments || false,
        emailTo: config.emailTo,
        watermark: config.watermark
      });
      setIsSuccess(true);
    } catch (error) {
      console.error('Export failed', error);
    } finally {
      setIsExporting(false);
    }
  };

  const formats: { id: ExportFormat; icon: any; label: string; desc: string }[] = [
    { id: 'pdf', icon: FileText, label: 'PDF Document', desc: '最佳打印效果与离线阅读' },
    { id: 'word', icon: FileCode, label: 'Word (Docx)', desc: '可直接二次编辑报告文本' },
    { id: 'ppt', icon: Presentation, label: 'PowerPoint', desc: '用于高层汇报演示' },
    { id: 'html', icon: FileJson, label: 'Web Page', desc: '交互式页面导出' },
  ];

  if (isSuccess) {
    return (
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-[40px] w-full max-w-md p-10 text-center space-y-8 animate-in zoom-in-95 duration-300">
          <div className="relative inline-flex">
            <div className="absolute inset-0 bg-green-400 blur-2xl opacity-20 animate-pulse rounded-full" />
            <div className="relative w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl shadow-green-200">
              <CheckCircle2 className="w-10 h-10" />
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">导出排队中</h2>
            <p className="text-slate-500 font-medium">您的报告正在后台生成，完成后将通过邮件通知您，并已开始自动下载。</p>
          </div>
          <div className="flex flex-col gap-3">
            <Button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold" onClick={onClose}>
              我知道了
            </Button>
            <Button variant="ghost" className="w-full text-slate-400 text-xs font-bold uppercase tracking-widest">
              查看导出历史
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[40px] w-full max-w-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in-95 duration-300 border border-white/20">
        {/* Left Side: Preview/Info */}
        <div className="bg-slate-900 md:w-5/12 p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10 rotate-12 pointer-events-none">
            <Printer className="w-48 h-48" />
          </div>
          <div className="space-y-8 relative z-10">
            <div className="w-12 h-12 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center border border-white/10">
              <Download className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-black tracking-tight leading-tight">报告导出</h2>
              <p className="text-slate-400 text-sm font-medium">支持多种专业格式，满足不同业务汇报与存档场景。</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5">
                <Lock className="w-4 h-4 text-blue-400" />
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">包含数字指纹水印</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2 relative z-10">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">当前选择报告</p>
            <p className="text-sm font-bold truncate">{report.title}</p>
          </div>
        </div>

        {/* Right Side: Configuration */}
        <div className="flex-1 p-10 space-y-8 bg-white overflow-hidden flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800 font-bold">
              <Settings2 className="w-5 h-5 text-blue-600" />
              <h3>导出设置</h3>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="rounded-full w-8 h-8 p-0">
              <X className="w-5 h-5 text-slate-400" />
            </Button>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">选择导出格式</p>
            <div className="grid grid-cols-2 gap-3">
              {formats.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFormat(f.id)}
                  className={cn(
                    "p-4 rounded-2xl text-left transition-all border-2 flex flex-col gap-2 group",
                    format === f.id 
                      ? "bg-blue-50 border-blue-600 shadow-lg shadow-blue-50" 
                      : "bg-slate-50 border-slate-50 hover:border-slate-200"
                  )}
                >
                  <f.icon className={cn(
                    "w-5 h-5 transition-colors",
                    format === f.id ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
                  )} />
                  <div>
                    <p className={cn(
                      "text-xs font-black uppercase tracking-tight",
                      format === f.id ? "text-blue-700" : "text-slate-600"
                    )}>{f.label}</p>
                    <p className="text-[9px] text-slate-400 font-medium mt-0.5 line-clamp-1">{f.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 flex-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">其它选项</p>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-2">
                  <Mail className="w-3 h-3" />
                  发送至邮箱 (可选)
                </label>
                <Input 
                  placeholder="name@company.com" 
                  className="bg-slate-50 border-none px-4 py-3 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500/20"
                  value={config.emailTo}
                  onChange={(e) => setConfig({...config, emailTo: e.target.value})}
                />
              </div>
              
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-700">包含原始附件</p>
                  <p className="text-[10px] text-slate-400">将调研问卷及原始数据一同打包</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={config.includeAttachments}
                  onChange={(e) => setConfig({...config, includeAttachments: e.target.checked})}
                  className="w-10 h-6 bg-slate-200 rounded-full transition-all appearance-none checked:bg-blue-600 relative cursor-pointer before:content-[''] before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 checked:before:left-5 before:transition-all shadow-inner"
                />
              </div>
            </div>
          </div>

          <Button 
            className="w-full py-6 flex items-center justify-center gap-3 bg-blue-600 text-white font-black rounded-3xl shadow-2xl shadow-blue-200 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
            disabled={isExporting}
            onClick={handleExport}
          >
            {isExporting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                正在全力生成中...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                确认导出报告
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
