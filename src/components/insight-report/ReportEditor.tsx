import React, { useState } from 'react';
import { 
  Wand2, 
  ChevronLeft, 
  Save, 
  Send, 
  Settings2, 
  Layout, 
  Plus, 
  X,
  FileText,
  BarChart2,
  ListTodo,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useInsightReportStore } from '@/stores/useInsightReportStore';
import { InsightReport, ReportTemplate } from '@/types';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import ReportViewer from './ReportViewer';

interface ReportEditorProps {
  onBack: () => void;
  analysisResults: any[]; // From Module 06
}

const ReportEditor: React.FC<ReportEditorProps> = ({ onBack, analysisResults }) => {
  const { templates, fetchTemplates, generateAIReport, isLoading } = useInsightReportStore();
  const [step, setStep] = useState<'config' | 'generating' | 'preview'>('config');
  const [config, setConfig] = useState({
    title: '',
    description: '',
    analysisId: '',
    templateId: '',
    sections: ['summary', 'charts', 'conclusions']
  });
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generatedReport, setGeneratedReport] = useState<InsightReport | null>(null);

  React.useEffect(() => {
    fetchTemplates();
  }, [fetchTemplates]);

  const handleStartGeneration = async () => {
    if (!config.title || !config.analysisId) return;
    
    setStep('generating');
    
    // Simulate progress
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + 5;
      });
    }, 150);

    try {
      const report = await generateAIReport(config.analysisId, config);
      setGeneratedReport(report);
      setGenerationProgress(100);
      setStep('preview');
    } catch (error) {
      console.error('Generation failed', error);
      setStep('config');
    } finally {
      clearInterval(interval);
    }
  };

  if (step === 'generating') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-50">
        <div className="max-w-md w-full space-y-8 text-center">
          <div className="relative inline-flex">
            <div className="absolute inset-0 bg-blue-400 blur-2xl opacity-20 animate-pulse rounded-full" />
            <div className="relative p-8 bg-white rounded-3xl shadow-xl border border-slate-100">
              <Wand2 className="w-16 h-16 text-blue-600 animate-bounce" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-800">AI 正在为您编写报告</h2>
            <p className="text-slate-500">解析数据特征，总结核心洞察并构建章节...</p>
          </div>

          <div className="space-y-4">
            <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
              <div 
                className="h-full bg-blue-600 transition-all duration-300 shadow-[0_0_10px_rgba(37,99,235,0.5)]" 
                style={{ width: `${generationProgress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs font-medium text-slate-400 px-1">
              <span>开始分析</span>
              <span>结构化处理</span>
              <span>精简语言</span>
              <span>100%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-left">
            {[
              { label: '数据质量分析', done: generationProgress > 20 },
              { label: '洞察提炼', done: generationProgress > 45 },
              { label: '图表关联', done: generationProgress > 70 },
              { label: '内容校优', done: generationProgress > 90 },
            ].map((item, i) => (
              <div key={i} className={cn(
                "flex items-center gap-2 p-3 rounded-xl border transition-all",
                item.done ? "bg-white border-green-100 text-green-700 shadow-sm" : "bg-slate-50 border-slate-200 text-slate-400 opacity-50"
              )}>
                {item.done ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4 animate-spin" />}
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="p-2">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg font-bold text-slate-800">
              {step === 'preview' ? '报告预览' : '新建洞察报告'}
            </h1>
            <p className="text-xs text-slate-500">
              {step === 'preview' ? generatedReport?.title : '配置报告参数并触发 AI 生成'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {step === 'preview' && (
            <>
              <Button variant="outline" size="sm" className="gap-2">
                <Save className="w-4 h-4" />
                保存草稿
              </Button>
              <Button size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">
                <Send className="w-4 h-4" />
                正式发布
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex">
        {step === 'config' ? (
          <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Form */}
              <div className="lg:col-span-2 space-y-8">
                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-800 font-semibold mb-2">
                    <Settings2 className="w-5 h-5 text-blue-600" />
                    <h3>基本配置</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">报告标题 <span className="text-red-500">*</span></label>
                      <Input 
                        placeholder="例如：2026年Q1交付中心体验洞察报告" 
                        value={config.title}
                        onChange={(e) => setConfig({...config, title: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">报告描述</label>
                      <textarea 
                        className="w-full min-h-[100px] p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none text-sm"
                        placeholder="简述报告的背景和目的..."
                        value={config.description}
                        onChange={(e) => setConfig({...config, description: e.target.value})}
                      />
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-800 font-semibold mb-2">
                    <BarChart2 className="w-5 h-5 text-indigo-600" />
                    <h3>关联分析结果 <span className="text-red-500">*</span></h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {analysisResults.map(result => (
                      <Card 
                        key={result.id}
                        className={cn(
                          "cursor-pointer transition-all p-4 border-2 box-border",
                          config.analysisId === result.id ? "border-blue-500 bg-blue-50/30" : "border-transparent bg-white hover:border-slate-200"
                        )}
                        onClick={() => setConfig({...config, analysisId: result.id})}
                      >
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            "p-2 rounded-lg",
                            config.analysisId === result.id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                          )}>
                            <BarChart2 className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-800 text-sm">{result.name}</h4>
                            <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">{result.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge className="bg-slate-100 text-slate-500 border-none px-1.5 py-0 text-[9px]">
                                {new Date(result.createdAt).toLocaleDateString()}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                  {config.analysisId && (
                    <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-indigo-600 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-indigo-900">数据特征分析完成</p>
                        <p className="text-[11px] text-indigo-700 mt-1">
                          识别到 2 个关键趋势、3 个异常点和 1 个关联核心指标。AI 将优先围绕这些特征生成洞察。
                        </p>
                      </div>
                    </div>
                  )}
                </section>
              </div>

              {/* Right Config */}
              <div className="space-y-8">
                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-800 font-semibold mb-2">
                    <Layout className="w-5 h-5 text-purple-600" />
                    <h3>选择模板</h3>
                  </div>
                  <div className="space-y-3">
                    {templates.map(tpl => (
                      <Card 
                        key={tpl.id}
                        className={cn(
                          "cursor-pointer transition-all overflow-hidden border-2",
                          config.templateId === tpl.id ? "border-purple-500" : "border-slate-100 hover:border-slate-200"
                        )}
                        onClick={() => setConfig({...config, templateId: tpl.id})}
                      >
                        <div className="h-24 bg-slate-200 relative">
                          <img src={tpl.coverImage} className="w-full h-full object-cover opacity-60" alt={tpl.name} />
                          {config.templateId === tpl.id && (
                            <div className="absolute top-2 right-2 bg-purple-500 text-white p-1 rounded-full">
                              <CheckCircle2 className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <div className="p-3">
                          <h4 className="font-bold text-slate-800 text-xs">{tpl.name}</h4>
                          <p className="text-[10px] text-slate-500 mt-1">{tpl.description}</p>
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-slate-800 font-semibold mb-2">
                    <ListTodo className="w-5 h-5 text-orange-600" />
                    <h3>包含模块</h3>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                    {[
                      { id: 'summary', name: '执行摘要', desc: '提炼核心结论' },
                      { id: 'charts', name: '数据看版', desc: '可视化趋势与对比' },
                      { id: 'conclusions', name: '深度洞察', desc: '原因分析与归因' },
                      { id: 'actions', name: '行动建议', desc: '基于结论的策略建议' }
                    ].map(mod => (
                      <div 
                        key={mod.id}
                        className={cn(
                          "flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors",
                          config.sections.includes(mod.id) ? "bg-orange-50/50" : "hover:bg-slate-50"
                        )}
                        onClick={() => {
                          const newSec = config.sections.includes(mod.id) 
                            ? config.sections.filter(s => s !== mod.id)
                            : [...config.sections, mod.id];
                          setConfig({...config, sections: newSec});
                        }}
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-700">{mod.name}</p>
                          <p className="text-[10px] text-slate-400">{mod.desc}</p>
                        </div>
                        <div className={cn(
                          "w-4 h-4 rounded border flex items-center justify-center transition-all",
                          config.sections.includes(mod.id) ? "bg-orange-500 border-orange-500 text-white" : "border-slate-300 bg-white"
                        )}>
                          {config.sections.includes(mod.id) && <CheckCircle2 className="w-3 h-3" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <Button 
                  className="w-full py-6 flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:grayscale"
                  disabled={!config.title || !config.analysisId || isLoading}
                  onClick={handleStartGeneration}
                >
                  <Wand2 className={cn("w-5 h-5", isLoading && "animate-spin")} />
                  AI 智能生成报告
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 bg-slate-100 overflow-y-auto">
            {generatedReport && <ReportViewer report={generatedReport} />}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportEditor;
