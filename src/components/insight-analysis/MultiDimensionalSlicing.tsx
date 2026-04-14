import React, { useState } from 'react';
import { 
  Filter, 
  Plus, 
  Trash2, 
  Users, 
  Target, 
  TrendingUp, 
  TrendingDown, 
  ArrowRight,
  MoreHorizontal,
  ChevronDown,
  LayoutGrid
} from 'lucide-react';
import { useDataProcessingStore } from '@/stores/dataProcessingStore';
import Button from '@/components/ui/Button';

const MultiDimensionalSlicing: React.FC = () => {
  const { sliceResults, executeSlice, isLoading } = useDataProcessingStore();
  const [activeSliceId, setActiveSliceId] = useState<string | null>(sliceResults[0]?.sliceId || null);

  const activeSlice = sliceResults.find(s => s.sliceId === activeSliceId) || sliceResults[0];

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">多维度切片分析</h2>
          <p className="text-sm text-gray-500">基于属性、行为、态度等多维过滤，实现精细化客群对比</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline"><Filter className="w-4 h-4 mr-2" /> 常用过滤器</Button>
           <Button className="bg-[#2563EB] hover:bg-blue-700 shadow-lg shadow-blue-200">
             <Plus className="w-4 h-4 mr-2" />
             创建切片分群
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Condition Builder Panel */}
        <div className="lg:col-span-1 space-y-4">
           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-6">
              <div className="flex items-center justify-between">
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">过滤条件 (AND)</span>
                 <button className="text-blue-600 text-[10px] font-bold uppercase">重置</button>
              </div>
              
              <div className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">属性维度</label>
                    <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-700">
                       <span>年龄段</span>
                       <span className="text-blue-600 font-bold">25-35岁</span>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">体验指标</label>
                    <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-700">
                       <span>满意度得分</span>
                       <span className="text-blue-600 font-bold">≥ 4</span>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">渠道轨迹</label>
                    <div className="flex items-center justify-between px-3 py-2 bg-indigo-50 border border-indigo-100 rounded-lg text-sm text-indigo-700 font-bold">
                       <span>包含 "企业微信"</span>
                       <Trash2 className="w-3.5 h-3.5 text-indigo-300" />
                    </div>
                 </div>
              </div>

              <button className="w-full py-2.5 border border-dashed border-gray-200 rounded-xl text-xs font-bold text-gray-400 hover:border-blue-300 hover:text-blue-500 transition-all flex items-center justify-center gap-2">
                 <Plus className="w-3.5 h-3.5" /> 添加逻辑组
              </button>

              <div className="pt-4 border-t border-gray-50">
                 <Button className="w-full bg-[#2563EB] shadow-md" onClick={() => executeSlice('mock', [])}>
                    执行分群计算
                 </Button>
              </div>
           </div>

           <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-5 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                 <Target className="w-24 h-24" />
              </div>
              <h4 className="text-sm font-bold mb-2">智能特征挖掘</h4>
              <p className="text-[10px] text-blue-100/70 leading-relaxed mb-4">
                 AI 正在为您分析当前人群的显著特征。发现：华东区域用户对“响应速度”的敏感度比全国高 15%。
              </p>
              <button className="text-[10px] font-black uppercase tracking-widest text-white border-b border-white/30 hover:border-white transition-all">
                 查看详细洞察
              </button>
           </div>
        </div>

        {/* Results & Comparison Area */}
        <div className="lg:col-span-3 space-y-6">
           <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {sliceResults.map((result) => (
                <div 
                  key={result.sliceId}
                  onClick={() => setActiveSliceId(result.sliceId)}
                  className={`min-w-[240px] p-5 rounded-3xl border transition-all cursor-pointer relative group ${
                    activeSliceId === result.sliceId ? 'bg-white border-blue-500 shadow-lg ring-1 ring-blue-500/10' : 'bg-white/50 border-gray-100 grayscale hover:grayscale-0'
                  }`}
                >
                   <div className="flex items-center justify-between mb-4">
                      <div className={`p-2 rounded-xl ${activeSliceId === result.sliceId ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                         <Users className="w-4 h-4" />
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity"><MoreHorizontal className="w-4 h-4 text-gray-400" /></button>
                   </div>
                   <h4 className="font-bold text-gray-900 mb-1">{result.name}</h4>
                   <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-gray-900">{result.matchedCount.toLocaleString()}</span>
                      <span className="text-xs text-gray-400 font-medium">({result.matchedPercent}%)</span>
                   </div>
                   {activeSliceId === result.sliceId && (
                     <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-blue-500 rounded-full" />
                   )}
                </div>
              ))}
           </div>

           <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-lg font-bold text-gray-900 flex items-center gap-3">
                    <LayoutGrid className="w-5 h-5 text-blue-600" />
                    关键指标表现 (vs 总体均值)
                 </h3>
                 <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 italic font-medium">基准: 全部样本 (N=1,234)</span>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {activeSlice && Object.entries(activeSlice.metrics).map(([name, value], i) => (
                   <div key={i} className="p-6 rounded-2xl border border-gray-50 bg-gray-50/30 group hover:bg-white hover:shadow-md transition-all">
                      <p className="text-xs font-bold text-gray-400 uppercase mb-4">{name}</p>
                      <div className="flex items-end justify-between">
                         <h4 className="text-3xl font-black text-gray-900">{value}</h4>
                         <div className={`flex items-center gap-1 text-xs font-black p-1.5 rounded-lg ${i === 0 ? 'text-green-600 bg-green-50' : i === 1 ? 'text-red-500 bg-red-50' : 'text-blue-600 bg-blue-50'}`}>
                            {i === 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                            {i === 0 ? '+12.5%' : '-3.2%'}
                         </div>
                      </div>
                      <div className="mt-4 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                         <div className={`h-full rounded-full transition-all duration-1000 ${i === 0 ? 'bg-green-500 w-[85%]' : i === 1 ? 'bg-red-500 w-[62%]' : 'bg-blue-500 w-[78%]'}`} />
                      </div>
                   </div>
                 ))}
              </div>

              <div className="mt-12">
                 <h4 className="text-sm font-bold text-gray-900 mb-6">受众画像热力分布</h4>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['25-30岁', '华东区域', '高频消费', '企业微信'].map((tag, i) => (
                      <div key={i} className="px-4 py-3 rounded-xl border border-blue-50 bg-blue-50/30 flex items-center justify-between group cursor-help">
                         <span className="text-xs font-bold text-blue-900">{tag}</span>
                         <span className="text-[10px] text-blue-400 font-black">72% <ArrowRight className="w-3 h-3 inline ml-1 opacity-0 group-hover:opacity-100 transition-opacity" /></span>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MultiDimensionalSlicing;
