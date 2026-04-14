import React from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  TrendingUp, 
  TrendingDown, 
  MessageCircle, 
  Mail, 
  Smartphone, 
  MoreHorizontal,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { useDataCollectionStore } from '@/stores/dataCollectionStore';

interface Props {
  surveyId: string;
}

const RecoveryOverview: React.FC<Props> = ({ surveyId }) => {
  const { stats, responses } = useDataCollectionStore();

  const cards = [
    { title: '今日回收', value: '128', trend: '+12.5%', isUp: true, icon: Clock, color: 'blue' },
    { title: '本周回收', value: '856', trend: '+5.2%', isUp: true, icon: TrendingUp, color: 'green' },
    { title: '总回收量', value: stats?.currentCount || '450', trend: '-2.1%', isUp: false, icon: CheckCircle2, color: 'purple' },
    { title: '预计完成时间', value: stats?.estimatedCompletionTime || '2026-04-18', trend: '稳定', isUp: true, icon: Clock, color: 'orange' },
  ];

  const channelStats = [
    { name: '企业微信', icon: MessageCircle, count: 210, status: 'online', color: 'text-green-600', bg: 'bg-green-50' },
    { name: '钉钉', icon: MessageCircle, count: 95, status: 'online', color: 'text-green-600', bg: 'bg-green-50' },
    { name: '邮件', icon: Mail, count: 82, status: 'warning', color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { name: '短信', icon: Smartphone, count: 63, status: 'online', color: 'text-green-600', bg: 'bg-green-50' },
  ];

  const chartOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#fff',
      borderColor: '#f1f5f9',
      borderWidth: 1,
      textStyle: { color: '#64748b', fontSize: 12 },
      extraCssText: 'box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '5%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: stats?.dailyTrend.map(d => d.date) || [],
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#94A3B8', fontSize: 12 }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#F1F5F9', type: 'dashed' } },
      axisLabel: { color: '#94A3B8', fontSize: 12 }
    },
    series: [
      {
        name: '回收量',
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
        },
        data: stats?.dailyTrend.map(d => d.count) || []
      }
    ]
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Real-time Data Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg bg-${card.color}-50 text-${card.color}-600 group-hover:scale-110 transition-transform`}>
                <card.icon className="w-5 h-5" />
              </div>
              <button className="text-gray-300 hover:text-gray-600 transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            <div>
              <p className="text-gray-500 text-sm mb-1">{card.title}</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-gray-900">{card.value}</h3>
                <span className={`text-xs font-medium flex items-center ${card.isUp ? 'text-green-600' : 'text-red-500'}`}>
                  {card.isUp ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {card.trend}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recovery Trend Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold text-gray-900">回收趋势 (近7日)</h3>
            <select className="bg-gray-50 border border-gray-200 rounded-md text-xs px-2 py-1 outline-none">
              <option>按日</option>
              <option>按时</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ReactECharts 
              option={chartOption} 
              style={{ height: '100%', width: '100%' }}
              notMerge={true}
              lazyUpdate={true}
            />
          </div>
        </div>

        {/* Channel Status */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-base font-bold text-gray-900 mb-6">渠道回收状态</h3>
          <div className="space-y-4">
            {channelStats.map((channel, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-gray-50 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${channel.bg} ${channel.color}`}>
                    <channel.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{channel.name}</h4>
                    <span className="text-xs text-gray-400">回收量: {channel.count}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${channel.status === 'online' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
                  <span className={`text-xs font-medium ${channel.status === 'online' ? 'text-green-600' : 'text-yellow-600'}`}>
                    {channel.status === 'online' ? '在线' : '警告'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2.5 text-sm font-medium text-[#2563EB] bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
            配置新渠道
          </button>
        </div>
      </div>

      {/* Recent Activity Log */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-base font-bold text-gray-900">实时回收日志</h3>
          <button className="text-sm text-[#2563EB] hover:underline">查看全部数据</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-bold">
              <tr>
                <th className="px-6 py-4">回收ID</th>
                <th className="px-6 py-4">渠道</th>
                <th className="px-6 py-4">状态</th>
                <th className="px-6 py-4">完成时长</th>
                <th className="px-6 py-4 text-right">回收时间</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {responses.slice(0, 5).map((response, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{response.id}</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-gray-600 capitalize">
                      {response.channel === 'wechat' ? <MessageCircle className="w-4 h-4 text-green-500" /> : <Smartphone className="w-4 h-4 text-blue-500" />}
                      {response.channel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                      response.status === 'STORED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {response.status === 'STORED' ? '已入库' : '待处理'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{response.duration}s</td>
                  <td className="px-6 py-4 text-right text-gray-400">
                    {new Date(response.submitTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RecoveryOverview;
