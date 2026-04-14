import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Database,
  ShieldCheck,
  BarChart3,
  Filter,
  Sparkles,
  History,
  FolderHeart,
  ChevronLeft,
  Bell,
  Search,
  RefreshCw,
  Settings,
  HelpCircle,
  LayoutGrid
} from 'lucide-react'
import { useDataProcessingStore } from '@/stores/dataProcessingStore'
import SourceIntegration from '@/components/insight-analysis/SourceIntegration'
import AutomatedCleansing from '@/components/insight-analysis/AutomatedCleansing'
import BIWorkbench from '@/components/insight-analysis/BIWorkbench'
import MultiDimensionalSlicing from '@/components/insight-analysis/MultiDimensionalSlicing'
import AIConsultant from '@/components/insight-analysis/AIConsultant'
import HistoricalTrend from '@/components/insight-analysis/HistoricalTrend'
import ResultsManagement from '@/components/insight-analysis/ResultsManagement'

type TabType = 'access' | 'cleaning' | 'charts' | 'slice' | 'insights' | 'compare' | 'resources'

const DataProcessingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<TabType>('access')
  
  const {
    fetchDataSources,
    fetchCharts,
    fetchCommonSlices,
    fetchResources,
    fetchDataProblems,
    fetchCleaningRules,
    fetchQualityScore,
    executeCompare,
    isLoading
  } = useDataProcessingStore()

  useEffect(() => {
    // Initial data load for the specific survey/project context
    const loadData = async () => {
      await Promise.all([
        fetchDataSources(),
        fetchCharts(id),
        fetchCommonSlices(),
        fetchResources(id),
        fetchCleaningRules()
      ])
      
      // Load initial analysis data if a source is already available
      // For mock purposes, using a generic ID or first found
      await Promise.all([
        fetchQualityScore('source_1'),
        fetchDataProblems('source_1'),
        executeCompare({
           baseDataSourceId: 'source_1',
           basePeriod: { start: '2026-01-01', end: '2026-03-31' },
           compareType: 'month_over_month',
           metrics: ['NPS得分', '满意度', '响应率']
        })
      ])
    }
    loadData()
  }, [id])

  const menuItems = [
    { id: 'access', label: '数据集成', icon: Database, desc: '多源汇聚与映射' },
    { id: 'cleaning', label: '自动清洗', icon: ShieldCheck, desc: '质量引擎与降噪' },
    { id: 'charts', label: 'BI分析', icon: BarChart3, desc: '可视化工作台' },
    { id: 'slice', label: '维度切片', icon: Filter, desc: '极速分群与对比' },
    { id: 'insights', label: 'AI 洞察', icon: Sparkles, desc: '智能结论提炼' },
    { id: 'compare', label: '历史趋势', icon: History, desc: '跨周期多维回溯' },
    { id: 'resources', label: '成果管理', icon: FolderHeart, desc: '保存、分享与导出' },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'access': return <SourceIntegration />
      case 'cleaning': return <AutomatedCleansing />
      case 'charts': return <BIWorkbench />
      case 'slice': return <MultiDimensionalSlicing />
      case 'insights': return <AIConsultant />
      case 'compare': return <HistoricalTrend />
      case 'resources': return <ResultsManagement />
      default: return <SourceIntegration />
    }
  }

  return (
    <div className="flex h-screen bg-[#F8FAFC] flex-col overflow-hidden">
      {/* Premium Global Header */}
      <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-between px-6 shrink-0 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/surveys')}
            className="p-1 hover:bg-gray-100 rounded-md transition-colors text-gray-400 hover:text-gray-900"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-gray-100" />
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-[#2563EB]" />
            <h1 className="text-sm font-black text-gray-900 uppercase tracking-tighter">洞察分析工作台 <span className="text-gray-300 font-medium ml-1">/</span> <span className="text-blue-600 ml-1">#SURVEY-{id?.slice(0, 4)}</span></h1>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="relative group">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              placeholder="搜索指标、结论或资源..."
              className="bg-gray-50 border-none rounded-full pl-9 pr-4 py-1.5 text-xs focus:ring-2 focus:ring-blue-100 w-64 placeholder:text-gray-300 outline-none transition-all"
            />
          </div>
          <div className="h-4 w-px bg-gray-100" />
          <button className="relative text-gray-400 hover:text-gray-900 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
          <button className="text-gray-400 hover:text-gray-900 transition-colors">
            <HelpCircle className="w-4 h-4" />
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-[10px] font-black text-white ring-2 ring-blue-50">
            AD
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Futuristic Sidebar Navigation */}
        <nav className="w-64 bg-white border-r border-gray-100 flex flex-col shrink-0 z-10">
          <div className="p-4 space-y-1 overflow-y-auto flex-1 scrollbar-hide">
            <div className="px-3 mb-2">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">分析链路</span>
            </div>
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as TabType)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-3 rounded-2xl transition-all duration-300 group relative
                    ${
                      isActive
                        ? 'bg-blue-50/50 text-[#2563EB] shadow-sm'
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                >
                  {isActive && <div className="absolute left-0 top-3 bottom-3 w-1 bg-blue-600 rounded-r-full" />}
                  <div className={`p-2 rounded-xl transition-all ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-gray-50 text-gray-400 group-hover:bg-white group-hover:shadow-md'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col items-start min-w-0">
                    <span className="text-sm font-bold truncate">{item.label}</span>
                    <span className="text-[9px] text-gray-400 font-medium truncate opacity-0 group-hover:opacity-100 transition-opacity">{item.desc}</span>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="p-4 border-t border-gray-50 space-y-2">
            <div className="p-4 bg-[#1e293b] rounded-2xl text-white relative overflow-hidden group">
               <div className="absolute -right-2 -bottom-2 opacity-10 group-hover:rotate-12 transition-transform">
                  <Sparkles className="w-12 h-12" />
               </div>
               <p className="text-[10px] font-bold text-blue-400 uppercase mb-1">AI 实时监护</p>
               <p className="text-[9px] text-blue-100/70 leading-relaxed font-medium">引擎当前在线，正在为您识别 24,031 条实时回收数据中的异常特征。</p>
            </div>
            <button className="w-full flex items-center justify-between px-4 py-2 text-xs font-bold text-gray-400 hover:text-gray-900 transition-colors">
              <span className="flex items-center gap-2"><Settings className="w-3.5 h-3.5" /> 全局配置</span>
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </nav>

        {/* Dynamic Canvas Area */}
        <main className="flex-1 overflow-y-auto bg-[#F8FAFC] scrollbar-hide relative">
          <div className="max-w-7xl mx-auto p-8 min-h-full flex flex-col">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default DataProcessingPage
