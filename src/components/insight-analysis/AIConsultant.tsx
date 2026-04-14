import React, { useState } from 'react';
import { 
  Lightbulb, 
  Sparkles, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Send,
  BarChart3,
  Search,
  PenLine
} from 'lucide-react';
import { useDataProcessingStore } from '@/stores/dataProcessingStore';
import type { InsightConclusion } from '@/types/dataProcessing';
import Button from '@/components/ui/Button';

const AIConsultant: React.FC = () => {
  const { conclusions, confirmConclusion, analyzeInsights, isLoading } = useDataProcessingStore();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    await analyzeInsights({
      dataSourceId: 'mock',
      startDate: '2026-03-01',
      endDate: '2026-04-10',
      totalCount: 1234,
      validCount: 1189
    });
    setIsAnalyzing(false);
  };

  const getConfidenceColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed': return <span className="flex items-center gap-1 text-green-600 font-bold text-[10px] uppercase bg-green-50 px-2 py-0.5 rounded-full"><CheckCircle2 className="w-3 h-3" /> 已确认</span>;
      case 'pending_review': return <span className="flex items-center gap-1 text-blue-600 font-bold text-[10px] uppercase bg-blue-50 px-2 py-0.5 rounded-full"><AlertCircle className="w-3 h-3" /> 待审核</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl text-white shadow-lg shadow-purple-200">
             <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">AI 智能洞察顾问</h2>
            <p className="text-sm text-gray-500">基于统计学模型与语义分析，自动提炼业务增长点与风险项</p>
          </div>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" size="sm" onClick={() => {}}><PenLine className="w-4 h-4 mr-2" /> 生成模版</Button>
           <Button 
             onClick={handleAnalyze}
             disabled={isLoading || isAnalyzing}
             className="bg-[#2563EB] hover:bg-blue-700 shadow-lg shadow-blue-200"
           >
             {isAnalyzing ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
             触发智能分析
           </Button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-8 py-4 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase">分析样本</span>
                <span className="text-xs font-black text-gray-900">1,234 条</span>
             </div>
             <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase">覆盖维度</span>
                <span className="text-xs font-black text-gray-900">12 个</span>
             </div>
          </div>
          <div className="flex items-center gap-2">
             <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50 font-bold">
               同步至洞察报告 <Send className="w-3.5 h-3.5 ml-2" />
             </Button>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
           {conclusions.length === 0 ? (
             <div className="lg:col-span-2 py-20 flex flex-col items-center justify-center text-gray-400 opacity-50">
                <Lightbulb className="w-20 h-20 mb-4" />
                <p className="text-lg font-bold">点击右上角“触发智能分析”生成洞察</p>
             </div>
           ) : (
             conclusions.map((insight) => (
               <div key={insight.id} className={`group relative p-6 rounded-3xl border transition-all hover:shadow-xl ${
                 insight.status === 'confirmed' ? 'bg-blue-50/30 border-blue-100 shadow-sm' : 'bg-white border-gray-100'
               }`}>
                  <div className="flex items-start justify-between mb-4">
                     <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${getConfidenceColor(insight.confidenceLevel)}`} />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">可信度 {insight.confidence}%</span>
                     </div>
                     {getStatusBadge(insight.status)}
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                    {insight.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {insight.description}
                  </p>
                  
                  <div className="bg-white/50 border border-gray-50 rounded-2xl p-4 flex items-center justify-between">
                     <div className="flex items-center gap-3">
                        <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                           <BarChart3 className="w-4 h-4" />
                        </div>
                        <div className="text-[10px]">
                           <p className="font-bold text-gray-400 uppercase">数据证据</p>
                           <p className="font-bold text-gray-700">N={insight.evidence.sampleSize} | {insight.evidence.statisticalSignificance}</p>
                        </div>
                     </div>
                     <button className="p-1.5 text-gray-300 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                        <ChevronRight className="w-5 h-5" />
                     </button>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                     <div className="flex gap-2">
                        <button className="text-xs font-bold text-gray-400 hover:text-gray-900 py-1 transition-colors">查看关联图表</button>
                        <button className="text-xs font-bold text-gray-400 hover:text-gray-900 py-1 transition-colors">修改模型</button>
                     </div>
                     {insight.status !== 'confirmed' && (
                       <button 
                         onClick={() => confirmConclusion(insight.id)}
                         className="px-4 py-1.5 bg-blue-600 text-white rounded-full text-xs font-black shadow-lg shadow-blue-200 hover:bg-blue-700 transition"
                       >
                         采纳结论
                       </button>
                     )}
                  </div>
               </div>
             ))
           )}
        </div>
      </div>

      {/* Insight Map / Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center justify-between group">
            <div className="space-y-2">
               <h4 className="text-sm font-bold text-gray-900 uppercase">维度洞察覆盖率</h4>
               <div className="flex gap-1 h-2 w-64 bg-gray-100 rounded-full overflow-hidden">
                  <div className="bg-blue-500 w-[65%]" />
                  <div className="bg-indigo-400 w-[20%]" />
                  <div className="bg-purple-300 w-[5%]" />
               </div>
               <p className="text-[10px] text-gray-400 font-medium">当前分析覆盖了核心 12 个业务维度中的 9 个</p>
            </div>
            <button className="p-3 bg-gray-50 text-gray-400 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-all">
               <Search className="w-5 h-5" />
            </button>
         </div>

         <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden flex items-center justify-between">
            <div>
               <h4 className="font-bold text-sm mb-1 italic">未发现重大风险点?</h4>
               <p className="text-[10px] text-blue-100/70">切换为 "严格模式" 重新分析</p>
            </div>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition">
               立即切换
            </button>
         </div>
      </div>
    </div>
  );
};

export default AIConsultant;
