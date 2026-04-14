import React from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  History, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar, 
  Download,
  Filter,
  Activity,
  Zap,
  ChevronDown
} from 'lucide-react';
import { useDataProcessingStore } from '@/stores/dataProcessingStore';
import Button from '@/components/ui/Button';

const HistoricalTrend: React.FC = () => {
  const { compareResults, compareInsights } = useDataProcessingStore();

  const trendOption = {
    tooltip: { trigger: 'axis', backgroundColor: '#fff', textStyle: { color: '#64748b' } },
    legend: { data: ['本期 (Q2)', '同期 (Q1)'], bottom: 0, icon: 'circle', textStyle: { color: '#94a3b8' } },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '5%', containLabel: true },
    xAxis: { 
      type: 'category', 
      boundaryGap: false, 
      data: ['01-01', '01-15', '02-01', '02-15', '03-01', '03-15', '04-01'],
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#94a3b8' }
    },
    yAxis: { 
      type: 'value', 
      axisLine: { show: false }, 
      axisTick: { show: false }, 
      splitLine: { lineStyle: { type: 'dashed', color: '#f1f5f9' } },
      axisLabel: { color: '#94a3b8' }
    },
    series: [
      {
        name: '本期 (Q2)',
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 3, color: '#2563EB' },
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(37, 99, 235, 0.1)' }, { offset: 1, color: 'rgba(37, 99, 235, 0)' }] } },
        data: [150, 230, 224, 318, 235, 247, 360]
      },
      {
        name: '同期 (Q1)',
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 3, color: '#94A3B8', type: 'dashed' },
        data: [120, 180, 210, 220, 200, 210, 230]
      }
    ]
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">历史趋势对比</h2>
          <p className="text-sm text-gray-500">跨周期数据回溯，通过同比与环比分析揭示核心指标的变化规律</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition">
             <Calendar className="w-4 h-4 text-blue-600" />
             对比基准: 2026年Q1 <ChevronDown className="w-4 h-4 text-gray-400" />
           </button>
           <Button className="bg-[#2563EB] shadow-lg shadow-blue-200">
             同步配置
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Trend Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col">
           <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-gray-900 flex items-center gap-3">
                 <Activity className="w-5 h-5 text-blue-600" />
                 核心指标周期走势
              </h3>
              <div className="flex gap-2">
                 <button className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded">NPS</button>
                 <button className="text-[10px] font-bold text-gray-400 px-2 py-1 hover:text-gray-900">满意度</button>
                 <button className="text-[10px] font-bold text-gray-400 px-2 py-1 hover:text-gray-900">响应率</button>
              </div>
           </div>
           <div className="h-[340px] w-full">
              <ReactECharts option={trendOption} style={{ height: '100%', width: '100%' }} />
           </div>
        </div>

        {/* Comparison Stats */}
        <div className="space-y-6">
           {compareResults.map((item, i) => (
             <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden group">
                <div className="flex items-center justify-between mb-4">
                   <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{item.metric}</span>
                   <button className="text-gray-300 group-hover:text-gray-900 transition-colors"><Download className="w-4 h-4" /></button>
                </div>
                <div className="flex items-end justify-between">
                   <div>
                      <h4 className="text-3xl font-black text-gray-900">{item.currentValue}{item.metric === 'NPS得分' ? '' : '%'}</h4>
                      <p className="text-[10px] text-gray-400 mt-1">前期值: {item.previousValue}</p>
                   </div>
                   <div className={`p-2 rounded-xl flex items-center gap-1 font-black text-xs ${item.changePercent > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                      {item.changePercent > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {Math.abs(item.changePercent)}%
                   </div>
                </div>
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-125 transition-transform">
                   <Zap className="w-12 h-12" />
                </div>
             </div>
           ))}

           <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                 <History className="w-32 h-32" />
              </div>
              <h4 className="font-bold text-sm mb-4 flex items-center gap-2">
                 <Activity className="w-4 h-4 text-blue-400" />
                 周期性波动洞察
              </h4>
              <div className="space-y-3">
                 {compareInsights.map((insight, i) => (
                   <div key={i} className="flex items-start gap-3">
                      <div className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${insight.type === 'positive' ? 'bg-green-400' : 'bg-red-400'}`} />
                      <p className="text-[10px] text-gray-300 leading-relaxed font-medium">
                         {insight.description}
                      </p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalTrend;
