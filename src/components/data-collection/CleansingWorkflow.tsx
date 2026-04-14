import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  Scissors, 
  AlertCircle, 
  Settings2, 
  ShieldCheck,
  RefreshCw,
  Plus,
  GripVertical,
  Play
} from 'lucide-react';
import { useDataCollectionStore } from '@/stores/dataCollectionStore';

interface Props {
  surveyId: string;
}

const CleansingWorkflow: React.FC<Props> = ({ surveyId }) => {
  const { rules, responses, qualityReport, applyCleansing, isLoading } = useDataCollectionStore();
  const [isCleaning, setIsCleaning] = useState(false);

  const handleApplyClean = async () => {
    setIsCleaning(true);
    await applyCleansing(surveyId);
    setIsCleaning(false);
  };

  const radarOption = {
    radar: {
      indicator: [
        { name: '完整性', max: 100 },
        { name: '一致性', max: 100 },
        { name: '准确性', max: 100 },
        { name: '时效性', max: 100 },
        { name: '逻辑性', max: 100 }
      ],
      shape: 'polygon',
      splitNumber: 4,
      axisName: {
        color: '#94a3b8',
        fontSize: 10
      },
      splitLine: {
        lineStyle: {
          color: '#f1f5f9'
        }
      },
      splitArea: {
        show: false
      },
      axisLine: {
        lineStyle: {
          color: '#f1f5f9'
        }
      }
    },
    series: [
      {
        name: '质量得分',
        type: 'radar',
        data: [
          {
            value: [
              (qualityReport?.completeness || 0.8) * 100,
              (qualityReport?.consistency || 0.85) * 100,
              (qualityReport?.accuracy || 0.9) * 100,
              (qualityReport?.timeliness || 0.75) * 100,
              85 // 逻辑性
            ],
            name: '当前质量',
            symbol: 'none',
            lineStyle: {
              color: '#2563EB',
              width: 2
            },
            areaStyle: {
              color: '#2563EB',
              opacity: 0.2
            }
          }
        ]
      }
    ]
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Scissors className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900">数据清洗引擎</h2>
            <p className="text-xs text-gray-500">基于预设规则自动识别并修复脏数据</p>
          </div>
        </div>
        <button 
          onClick={handleApplyClean}
          disabled={isLoading || isCleaning}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-200"
        >
          {isCleaning || isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
          立即执行清洗
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rules List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex justify-between items-center font-bold text-gray-700 text-sm">
              <span>清洗规则配置</span>
              <button className="text-blue-600 hover:text-blue-700">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-gray-50 max-h-[400px] overflow-y-auto">
              {rules.map((rule) => (
                <div key={rule.id} className="p-4 hover:bg-gray-50/50 transition-colors group">
                  <div className="flex items-start gap-3">
                    <GripVertical className="w-4 h-4 text-gray-300 mt-1 cursor-grab" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold text-gray-900">{rule.name}</span>
                        <div className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" checked={rule.enabled} className="sr-only peer" readOnly />
                          <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mb-2 leading-relaxed">{rule.description}</p>
                      <button className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-wider flex items-center gap-1">
                        <Settings2 className="w-3 h-3" /> 编辑配置
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quality Radar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center">
            <h3 className="text-sm font-bold text-gray-900 self-start mb-4">质量评估雷达</h3>
            <div className="h-[200px] w-full">
              <ReactECharts 
                option={radarOption} 
                style={{ height: '100%', width: '100%' }}
              />
            </div>
            <div className="mt-4 w-full bg-blue-50 rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                <span className="text-xs font-bold text-blue-900">当前质量评分</span>
              </div>
              <span className="text-xl font-black text-blue-600">{qualityReport?.overallScore || '--'}</span>
            </div>
          </div>
        </div>

        {/* Data Preview Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
            <h3 className="text-base font-bold text-gray-900">清洗预览 (实时采样)</h3>
            <div className="flex items-center gap-3">
               <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-md font-medium">
                 <AlertCircle className="w-3 h-3" />
                 已识别脏数据: {responses.filter(r => r.status === 'RAW').length}条
               </span>
            </div>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold">
                <tr>
                  <th className="px-6 py-4 border-b">字段名称</th>
                  <th className="px-6 py-4 border-b">原始数据</th>
                  <th className="px-6 py-4 border-b">清洗后</th>
                  <th className="px-6 py-4 border-b">处理逻辑</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-700">月收入 (q1)</td>
                  <td className="px-6 py-4 text-gray-400 italic">null</td>
                  <td className="px-6 py-4">
                    <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-xs font-bold underline">12500 (中位数)</span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-400">缺失值填充 [R1]</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-700">手机号 (u_phone)</td>
                  <td className="px-6 py-4 text-gray-400">13800000000</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">138****0000</span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-400">隐私脱敏 [系统]</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-700">完成时间</td>
                  <td className="px-6 py-4 text-gray-400">12s</td>
                  <td className="px-6 py-4">
                    <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-bold line-through">异常标记</span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-400">乱答识别 [R3]</td>
                </tr>
                {/* Random sample rows */}
                {Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors opacity-60">
                    <td className="px-6 py-4 font-medium text-gray-700">样本字段_{i+5}</td>
                    <td className="px-6 py-4 text-gray-400">正常数据</td>
                    <td className="px-6 py-4 text-gray-600">无变化</td>
                    <td className="px-6 py-4 text-xs text-gray-300">通过校验</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <p className="text-xs text-gray-500">
               * 预览表格仅展示部分具有代表性的清洗案例。大规模清洗需点击上方按钮。
            </p>
            <div className="flex gap-2">
               <button className="px-3 py-1.5 text-xs font-bold text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 shadow-sm">
                 导出异常报告
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CleansingWorkflow;
