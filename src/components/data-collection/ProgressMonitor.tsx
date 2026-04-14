import React from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  Activity, 
  Target, 
  Zap, 
  AlertTriangle, 
  Info,
  ArrowUpRight,
  Circle
} from 'lucide-react';
import { useDataCollectionStore } from '@/stores/dataCollectionStore';

interface Props {
  surveyId: string;
}

const ProgressMonitor: React.FC<Props> = ({ surveyId }) => {
  const { stats } = useDataCollectionStore();

  const progressPercentage = stats ? Math.floor((stats.currentCount / stats.targetCount) * 100) : 0;
  
  const gaugeOption = {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        center: ['50%', '85%'],
        radius: '140%',
        min: 0,
        max: 100,
        splitNumber: 10,
        axisLine: {
          lineStyle: {
            width: 12,
            color: [
              [progressPercentage / 100, '#2563EB'],
              [1, '#E2E8F0']
            ]
          }
        },
        pointer: { show: false },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        detail: { show: false },
        data: [{ value: progressPercentage }]
      }
    ]
  };

  const velocityOption = {
    grid: { left: 0, right: 0, top: 10, bottom: 0 },
    xAxis: { type: 'category', show: false, data: stats?.dailyTrend.map(d => d.date) || [] },
    yAxis: { type: 'value', show: false },
    series: [
      {
        data: stats?.dailyTrend.map(d => d.count) || [],
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 3, color: '#2563EB' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(37, 99, 235, 0.1)' },
              { offset: 1, color: 'rgba(37, 99, 235, 0)' }
            ]
          }
        }
      }
    ]
  };

  const healthData = [
    { name: '企业微信', health: 100, active: true },
    { name: '钉钉', health: 98, active: true },
    { name: '官网H5', health: 100, active: true },
    { name: '邮件通道', health: 45, active: true },
    { name: '短信网关', health: 100, active: true },
    { name: 'APP推送', health: 0, active: false },
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      {/* Alert Banner if progress is low */}
      {progressPercentage < 50 && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-4 text-red-700">
          <div className="p-2 bg-red-100 rounded-full">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm">进度预警：样本量回收进度落后 (当前: {progressPercentage}%)</h4>
            <p className="text-xs opacity-80">当前回收速度下可能无法在预定截止日期前完成。建议增加投放渠道或提升激励额度。</p>
          </div>
          <button className="px-4 py-1.5 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 transition">
            快速投放
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Gauge Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
            <Target className="w-24 h-24" />
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-4 self-start">样本回收进度</h3>
          <div className="h-[220px] w-full relative flex items-center justify-center overflow-hidden">
            <ReactECharts 
              option={gaugeOption} 
              style={{ height: '240px', width: '280px', marginTop: '40px' }}
            />
            <div className="absolute inset-x-0 bottom-4 flex flex-col items-center">
              <span className="text-4xl font-black text-gray-900 leading-none">{progressPercentage}%</span>
              <span className="text-xs text-gray-400 font-medium">目标: {stats?.targetCount}份</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">已回收</p>
              <p className="text-lg font-bold text-[#2563EB]">{stats?.currentCount}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">平均耗时</p>
              <p className="text-lg font-bold text-gray-700">124s</p>
            </div>
          </div>
        </div>

        {/* Real-time Velocity & Health */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-gray-900">实时回收速率</h3>
                <span className="flex items-center text-green-500 text-xs font-bold">
                   <ArrowUpRight className="w-3 h-3 mr-1" />
                   +15% vs 昨日
                </span>
              </div>
              <div className="flex items-end gap-2 mb-6">
                <span className="text-3xl font-black text-gray-900">42</span>
                <span className="text-sm text-gray-400 font-medium mb-1">条/小时</span>
              </div>
              <div className="h-16">
                 <ReactECharts option={velocityOption} style={{ height: '100%', width: '100%' }} />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-gray-900">渠道健康监控</h3>
                <Zap className="w-4 h-4 text-yellow-500" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {healthData.map((channel, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className={`w-full h-1.5 rounded-full overflow-hidden bg-gray-100`}>
                       <div 
                         className={`h-full transition-all duration-1000 ${
                           channel.health > 80 ? 'bg-green-500' : channel.health > 30 ? 'bg-yellow-500' : 'bg-red-500'
                         }`}
                         style={{ width: `${channel.health}%` }}
                       />
                    </div>
                    <span className="text-[10px] text-gray-500 truncate w-full text-center">
                      {channel.name}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[10px] text-gray-400 flex items-center gap-1 uppercase font-bold">
                 <Circle className="w-2 h-2 fill-green-500 text-green-500" />
                 所有关键渠道运行正常
              </p>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-2xl p-6 shadow-xl text-white relative overflow-hidden">
             <div className="absolute -right-4 -bottom-4 opacity-10">
                <Zap className="w-32 h-32" />
             </div>
             <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400">
                   <Info className="w-5 h-5" />
                </div>
                <h3 className="font-bold">投放策略优化建议</h3>
             </div>
             <p className="text-sm text-blue-100/80 mb-6 leading-relaxed">
               基于当前回收模型，您的主要流失点在 "支付确认" 页面。建议在 "订单详情" 页增加问卷浮窗提示，预计可提升整体回收率 15%-25%。
             </p>
             <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-bold transition">
                   立即优化
                </button>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-bold transition">
                   查看完整分析
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressMonitor;
