import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  Filter, 
  ChevronDown, 
  MoreHorizontal, 
  Download, 
  ArrowRight,
  Calculator,
  Grid
} from 'lucide-react';

interface Props {
  surveyId: string;
}

const StatisticsDashboard: React.FC<Props> = ({ surveyId }) => {
  const [dimensions, setDimensions] = useState<string[]>(['年龄段']);
  
  const mockStats = [
    { title: '有效回收', value: '420', sub: '有效率 93.3%', color: 'blue' },
    { title: '满意度均值', value: '4.2', sub: '高于行业 0.5', color: 'green' },
    { title: 'NPS值', value: '35%', sub: '环比上升 2%', color: 'purple' },
    { title: '平均回答时间', value: '145s', sub: '中位数 120s', color: 'orange' },
  ];

  const barData = [
    { name: '18-25岁', value: 85 },
    { name: '26-35岁', value: 160 },
    { name: '36-45岁', value: 110 },
    { name: '46-60岁', value: 45 },
    { name: '60岁以上', value: 20 },
  ];

  const pieData = [
    { name: '非常满意', value: 40 },
    { name: '比较满意', value: 35 },
    { name: '一般', value: 15 },
    { name: '不满意', value: 7 },
    { name: '非常不满意', value: 3 },
  ];

  const barOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'value', show: false },
    yAxis: { 
      type: 'category', 
      data: barData.map(d => d.name),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#64748b', fontSize: 12 }
    },
    series: [
      {
        type: 'bar',
        data: barData.map(d => d.value),
        itemStyle: {
          color: '#2563EB',
          borderRadius: [0, 4, 4, 0]
        },
        barWidth: 24
      }
    ]
  };

  const pieOption = {
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', right: 10, top: 'center', icon: 'circle', textStyle: { color: '#64748b' } },
    series: [
      {
        name: '满意度',
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['40%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false },
        data: pieData.map((d, i) => ({
          value: d.value,
          name: d.name,
          itemStyle: { color: ['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE'][i % 5] }
        }))
      }
    ]
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      {/* Top Filter Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-600">分析维度:</span>
            <div className="flex items-center gap-2">
              <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-blue-100 italic">
                {dimensions[0]} <ChevronDown className="w-3 h-3" />
              </span>
              <button className="w-6 h-6 rounded-full border border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:border-blue-500 hover:text-blue-500 transition-colors">
                +
              </button>
            </div>
          </div>
          <div className="h-4 w-px bg-gray-200" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">时间范围:</span>
            <button className="flex items-center gap-1 text-sm font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg hover:bg-gray-200 transition-colors">
              最近7天 <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-gray-50 text-gray-400 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-colors">
            <Grid className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2563EB] text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            <Download className="w-4 h-4" /> 导出报告
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockStats.map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
            <div className={`absolute top-0 right-0 p-4 opacity-5 text-${stat.color}-600 group-hover:scale-125 transition-transform`}>
              <Calculator className="w-16 h-16" />
            </div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">{stat.title}</p>
            <h3 className="text-3xl font-black text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-[10px] font-medium text-gray-400 flex items-center gap-1">
              <ArrowRight className="w-3 h-3 text-green-500" /> {stat.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600" /> 分布情况: {dimensions[0]}
            </h3>
            <button className="text-gray-300 hover:text-gray-600"><MoreHorizontal className="w-5 h-5" /></button>
          </div>
          <div className="h-[300px] w-full">
            <ReactECharts option={barOption} style={{ height: '100%', width: '100%' }} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600" /> 满意度构成
            </h3>
            <button className="text-gray-300 hover:text-gray-600"><MoreHorizontal className="w-5 h-5" /></button>
          </div>
          <div className="h-[300px] w-full">
            <ReactECharts option={pieOption} style={{ height: '100%', width: '100%' }} />
          </div>
        </div>
      </div>

      {/* Cross-Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <h3 className="font-bold text-gray-900 uppercase text-xs tracking-widest">交叉统计表: {dimensions[0]} × 满意度</h3>
          <button className="text-xs font-bold text-blue-600 hover:underline">自定义列显示</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-center">
            <thead>
              <tr className="bg-gray-50 text-gray-600 font-bold border-b border-gray-100 text-[10px] uppercase">
                <th className="px-6 py-4 text-left">维度 \ 满意度级别</th>
                <th className="px-6 py-4">非常满意</th>
                <th className="px-6 py-4">比较满意</th>
                <th className="px-6 py-4">一般</th>
                <th className="px-6 py-4">不满意</th>
                <th className="px-6 py-4">合计</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {barData.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-left font-bold text-gray-900">{row.name}</td>
                  <td className="px-6 py-4 text-gray-600">{Math.floor(row.value * 0.4)}%</td>
                  <td className="px-6 py-4 text-gray-600">{Math.floor(row.value * 0.3)}%</td>
                  <td className="px-6 py-4 text-gray-600">{Math.floor(row.value * 0.2)}%</td>
                  <td className="px-6 py-4 text-gray-600">{Math.floor(row.value * 0.1)}%</td>
                  <td className="px-6 py-4 font-black text-gray-900">{row.value}例</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StatisticsDashboard;
