import React, { useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  BarChart, 
  BarChart3, 
  LineChart, 
  PieChart, 
  ScatterChart, 
  LayoutPanelLeft, 
  MoreHorizontal,
  Download,
  Filter,
  Layers,
  Settings,
  Plus,
  Trash2,
  ChevronDown
} from 'lucide-react';
import { useDataProcessingStore } from '@/stores/dataProcessingStore';
import type { ChartConfig, ChartType } from '@/types/dataProcessing';
import Button from '@/components/ui/Button';

const BIWorkbench: React.FC = () => {
  const { charts, currentChart, setCurrentChart, deleteChart, isLoading } = useDataProcessingStore();
  const [activeChartId, setActiveChartId] = useState<string | null>(null);

  useEffect(() => {
    if (charts.length > 0 && !activeChartId) {
      setActiveChartId(charts[0].id);
      setCurrentChart(charts[0]);
    }
  }, [charts]);

  const activeChart = charts.find(c => c.id === activeChartId) || currentChart;

  const chartTypes: { type: ChartType; label: string; icon: any }[] = [
    { type: 'bar', label: '柱状图', icon: BarChart3 },
    { type: 'line', label: '折线图', icon: LineChart },
    { type: 'pie', label: '饼图', icon: PieChart },
    { type: 'scatter', label: '散点图', icon: ScatterChart },
    { type: 'radar', label: '雷达图', icon: Layers },
    { type: 'heatmap', label: '热力图', icon: LayoutPanelLeft },
  ];

  const getOption = (chart: ChartConfig) => {
    switch (chart.type) {
      case 'pie':
        return {
          tooltip: { trigger: 'item' },
          legend: { orient: 'vertical', left: 'left', textStyle: { color: '#64748b' } },
          series: [{
            name: chart.name,
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
            label: { show: false, position: 'center' },
            emphasis: { label: { show: true, fontSize: 16, fontWeight: 'bold' } },
            data: [
              { value: 1048, name: '华东' },
              { value: 735, name: '华南' },
              { value: 580, name: '华北' },
              { value: 484, name: '西北' },
              { value: 300, name: '西南' }
            ]
          }]
        };
      case 'bar':
        return {
          tooltip: { trigger: 'axis' },
          xAxis: { type: 'category', data: ['18-25', '26-35', '36-45', '46-60', '60+'], axisLabel: { color: '#94a3b8' } },
          yAxis: { type: 'value', axisLine: { show: false }, axisLabel: { color: '#94a3b8' }, splitLine: { lineStyle: { type: 'dashed', color: '#f1f5f9' } } },
          series: [{
            data: [120, 200, 150, 80, 70],
            type: 'bar',
            itemStyle: { color: '#2563EB', borderRadius: [4, 4, 0, 0] },
            barWidth: 32
          }]
        };
      default:
        return {
          tooltip: { trigger: 'axis' },
          xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
          yAxis: { type: 'value' },
          series: [{ data: [150, 230, 224, 218, 135, 147, 260], type: 'line', smooth: true, color: '#2563EB' }]
        };
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">BI 可视化看板</h2>
          <p className="text-sm text-gray-500">自由配置多维度分析图表，支持复杂过滤与配色方案</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" /> 模板导出
          </Button>
          <Button className="bg-[#2563EB] hover:bg-blue-700 shadow-lg shadow-blue-200">
            <Plus className="w-4 h-4 mr-2" /> 新建图表
          </Button>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex gap-6">
        {/* Left Sidebar: Chart List & Config */}
        <div className="w-80 flex flex-col gap-6 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col min-h-0">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">已存图表</span>
              <button className="text-blue-600 font-bold text-[10px] uppercase">编辑列表</button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {charts.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setActiveChartId(c.id); setCurrentChart(c); }}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 group ${
                    activeChartId === c.id ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  <BarChart className={`w-4 h-4 ${activeChartId === c.id ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-500'}`} />
                  <span className="text-sm font-semibold truncate flex-1">{c.name}</span>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-red-500" onClick={(e) => { e.stopPropagation(); deleteChart(c.id); }}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">图表属性</span>
              <Settings className="w-4 h-4 text-gray-300" />
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block">图表类型</label>
                <div className="grid grid-cols-3 gap-2">
                  {chartTypes.map((ct) => (
                    <button 
                      key={ct.type}
                      className={`p-2 rounded-lg border flex flex-col items-center gap-1 transition-all ${
                        activeChart?.type === ct.type ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-gray-100 hover:border-gray-200 text-gray-400'
                      }`}
                    >
                      <ct.icon className="w-4 h-4" />
                      <span className="text-[10px] font-bold">{ct.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                 <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block">X轴 维度</label>
                    <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm font-semibold text-gray-700">
                       {activeChart?.xAxis || '请选择维度'}
                       <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>
                 </div>
                 <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block">Y轴 指标</label>
                    <div className="space-y-2">
                       {activeChart?.yAxis?.map((y, idx) => (
                         <div key={idx} className="flex items-center justify-between px-3 py-2 bg-blue-50 border border-blue-100 rounded-lg text-sm font-semibold text-blue-700">
                           {y}
                           <Trash2 className="w-3 h-3 text-blue-300 cursor-pointer" />
                         </div>
                       ))}
                       <button className="w-full py-2 border border-dashed border-gray-200 rounded-lg text-xs font-bold text-gray-400 hover:border-blue-300 hover:text-blue-500 transition-all">
                          + 添加度量
                       </button>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Area: Chart Preview & Filters */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col flex-1 min-h-0 relative">
            <div className="flex items-center justify-between mb-8">
               <div className="flex items-center gap-4">
                  <div className="w-1.5 h-8 bg-blue-600 rounded-full" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{activeChart?.name || '未选定图表'}</h3>
                    <div className="flex items-center gap-2 mt-1">
                       <Filter className="w-3.5 h-3.5 text-gray-400" />
                       <span className="text-xs text-gray-400">已应用 2 个筛选器</span>
                    </div>
                  </div>
               </div>
               <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all">
                     <Download className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all">
                     <MoreHorizontal className="w-5 h-5" />
                  </button>
               </div>
            </div>
            
            <div className="flex-1 min-h-0">
               {activeChart ? (
                 <ReactECharts 
                    option={getOption(activeChart)} 
                    style={{ height: '100%', width: '100%' }}
                    notMerge={true}
                 />
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-40">
                    <BarChart3 className="w-24 h-24 mb-4" />
                    <p className="text-sm font-bold uppercase tracking-widest">请选择一个图表以查看分析数据</p>
                 </div>
               )}
            </div>
          </div>

          {/* Quick Filter Bar */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-4">
             <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <Filter className="w-5 h-5" />
             </div>
             <div className="flex-1 flex items-center gap-2 overflow-x-auto scrollbar-hide">
                <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg whitespace-nowrap flex items-center gap-2">
                   地区: 华东 <Trash2 className="w-3 h-3 text-gray-400" />
                </span>
                <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg whitespace-nowrap flex items-center gap-2">
                   年龄: 25-35 <Trash2 className="w-3 h-3 text-gray-400" />
                </span>
                <button className="px-3 py-1.5 border border-dashed border-gray-200 text-gray-400 text-xs font-bold rounded-lg hover:border-blue-300 hover:text-blue-500 whitespace-nowrap">
                   + 添加动态筛选
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BIWorkbench;
