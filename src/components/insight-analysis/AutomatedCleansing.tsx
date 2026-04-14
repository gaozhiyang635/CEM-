import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Scissors, 
  Settings2, 
  RefreshCw, 
  History,
  CheckCircle2,
  Trash2,
  Zap,
  Play
} from 'lucide-react';
import { useDataProcessingStore } from '@/stores/dataProcessingStore';
import type { DataProblem, CleaningRuleConfig } from '@/types/dataProcessing';
import Button from '@/components/ui/Button';

const AutomatedCleansing: React.FC = () => {
  const { 
    qualityScore, 
    dataProblems, 
    cleaningRules, 
    executeCleaning, 
    rollbackCleaning,
    isLoading 
  } = useDataProcessingStore();

  const [isCleaning, setIsCleaning] = useState(false);

  const radarOption = {
    radar: {
      indicator: [
        { name: '完整度', max: 100 },
        { name: '去重率', max: 100 },
        { name: '规范化', max: 100 },
        { name: '有效性', max: 100 },
        { name: '一致性', max: 100 }
      ],
      shape: 'polygon',
      splitNumber: 4,
      axisName: { color: '#94a3b8', fontSize: 10 },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
      splitArea: { show: false },
      axisLine: { lineStyle: { color: '#f1f5f9' } }
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: [
              qualityScore?.completeness || 0,
              100 - (qualityScore?.duplicationRate || 0),
              qualityScore?.standardizationRate || 0,
              qualityScore?.validity || 0,
              85
            ],
            name: '数据质量',
            symbol: 'none',
            lineStyle: { color: '#2563EB', width: 2 },
            areaStyle: { color: '#2563EB', opacity: 0.1 }
          }
        ]
      }
    ]
  };

  const handleClean = async () => {
    setIsCleaning(true);
    // In a real app, we'd pass the enabled rules
    await executeCleaning('mock-id', cleaningRules);
    setIsCleaning(false);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900">质量引擎 & 自动清洗</h2>
            <p className="text-xs text-gray-500">自动检测并修复脏数据，确保分析结论的高可用性</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={rollbackCleaning}>
            <History className="w-4 h-4 mr-2" /> 历史回滚
          </Button>
          <Button 
            onClick={handleClean}
            disabled={isLoading || isCleaning}
            className="bg-[#2563EB] hover:bg-blue-700 shadow-lg shadow-blue-200"
          >
            {isCleaning ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Play className="w-4 h-4 mr-2 text-white fill-white" />}
            执行引擎清洗
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quality Analysis */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col">
          <h3 className="text-sm font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500" /> 质量综合评分
          </h3>
          <div className="h-[240px] w-full relative">
            <ReactECharts option={radarOption} style={{ height: '100%', width: '100%' }} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none mt-4">
              <div className="text-center">
                <span className="text-3xl font-black text-[#2563EB]">{qualityScore?.total || '--'}</span>
                <p className="text-[10px] text-gray-400 font-bold uppercase">总体均分</p>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
             <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-[10px] text-gray-400 font-bold uppercase">异常标记条目</span>
                <p className="text-lg font-bold text-red-500">{dataProblems.length * 12}</p>
             </div>
             <div className="p-3 bg-gray-50 rounded-xl">
                <span className="text-[10px] text-gray-400 font-bold uppercase">建议修复率</span>
                <p className="text-lg font-bold text-green-600">98.2%</p>
             </div>
          </div>
        </div>

        {/* Rule Config */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-blue-600" /> 清洗规则工作台
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cleaningRules.map((rule, i) => (
                <div key={i} className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                  rule.enabled ? 'border-blue-200 bg-blue-50/50 shadow-sm' : 'border-gray-100 bg-white hover:border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-gray-800 tracking-tight">
                      {rule.rule === 'remove_duplicates' && '全字段智能去重'}
                      {rule.rule === 'fill_missing_numeric' && '缺失数值均值填充'}
                      {rule.rule === 'fill_missing_enum' && '枚举字段分类填充'}
                      {rule.rule === 'mark_anomalies' && '极端异常值降噪'}
                      {rule.rule === 'standardize_format' && '标准化文本清洗'}
                    </span>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={rule.enabled} className="sr-only peer" readOnly />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                    算法自动识别字段特征，对异常波动点进行标准化对齐处理。
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Identified Problems */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
             <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">识别质量缺陷 ({dataProblems.length})</h3>
                <span className="text-[10px] bg-red-50 text-red-600 px-2 py-0.5 rounded font-bold uppercase tracking-widest">关键风险</span>
             </div>
             <div className="max-h-[300px] overflow-y-auto divide-y divide-gray-50">
                {dataProblems.map((problem, i) => (
                  <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="mt-1 p-1 bg-amber-100 rounded text-amber-600">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-gray-900 capitalize">{problem.field}</span>
                          <span className="text-[10px] text-gray-400">({problem.affectedRows} 影响行)</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 italic">{problem.suggestion}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                       <button className="text-xs font-bold text-blue-600 hover:underline px-2 py-1">详情</button>
                       <button className="text-red-400 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
             </div>
             <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-center">
                <button className="text-xs font-bold text-gray-400 flex items-center gap-1 hover:text-gray-600 transition-colors">
                   <RefreshCw className="w-3 h-3" /> 点击刷新检测
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomatedCleansing;
