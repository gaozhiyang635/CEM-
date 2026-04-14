import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TaskList from '@/components/closed-loop-task/TaskList'
import TaskAudit from '@/components/closed-loop-task/TaskAudit'
import DesignCaseLibrary from '@/components/closed-loop-task/DesignCaseLibrary'
import TaskStatistics from '@/components/closed-loop-task/TaskStatistics'
import Button from '@/components/ui/Button'
import Tabs from '@/components/ui/Tabs'
import { useClosedLoopTaskStore } from '@/stores/closedLoopTaskStore'
import { useEffect } from 'react'
import { ListTodo, ClipboardCheck, Library, BarChart3, Plus, RefreshCw } from 'lucide-react'
import CreateTaskModal from '@/components/closed-loop-task/CreateTaskModal'

const ClosedLoopTaskPage: React.FC = () => {
  const navigate = useNavigate()
  const { myTasks, fetchMyTasks, statistics, fetchStatistics } = useClosedLoopTaskStore()
  const [activeTab, setActiveTab] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)

  useEffect(() => {
    fetchMyTasks()
    fetchStatistics()
  }, [fetchMyTasks, fetchStatistics])

  const tabs = [
    { key: 'all', label: '全部任务', icon: ListTodo },
    {
      key: 'my',
      label: '我的任务',
      icon: ClipboardCheck,
      badge: myTasks.filter((t) => t.status === 'PENDING' || t.status === 'IN_PROGRESS').length,
    },
    { key: 'audit', label: '任务审核', icon: ClipboardCheck },
    { key: 'cases', label: '设计案例库', icon: Library },
    { key: 'statistics', label: '统计分析', icon: BarChart3 },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'all':
        return <TaskList />
      case 'my':
        return <MyTasksView />
      case 'audit':
        return <TaskAudit />
      case 'cases':
        return <DesignCaseLibrary />
      case 'statistics':
        return <TaskStatistics />
      default:
        return <TaskList />
    }
  }

  const MyTasksView = () => {
    if (myTasks.length === 0) {
      return (
        <div className="text-center py-12">
          <ClipboardCheck className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">暂无我的任务</p>
        </div>
      )
    }

    return <TaskList />
  }

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-600 font-black uppercase tracking-widest text-[10px]">
              <ListTodo className="w-3 h-3 fill-current" />
              Closed Loop Task
            </div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tight">闭环任务管理</h1>
            <p className="text-slate-400 font-medium max-w-lg">
              将洞察报告中的诊断分析转化为可执行的闭环任务，追踪执行结果，实现洞察驱动的持续改进。
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="rounded-2xl text-slate-600 font-bold px-6 py-4 flex items-center gap-2"
              onClick={() => fetchStatistics()}
            >
              <RefreshCw className="w-4 h-4" />
              刷新数据
            </Button>
            <Button
              onClick={() => setShowCreateModal(true)}
              className="rounded-2xl bg-slate-900 text-white font-bold px-8 py-4 shadow-2xl shadow-slate-200 flex items-center gap-2 hover:scale-105 transition-all"
            >
              <Plus className="w-5 h-5" />
              新建任务
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
          <div className="border-b border-slate-200">
            <div className="flex items-center gap-1 px-6 pt-4">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors relative ${
                    activeTab === tab.key ? 'text-blue-600' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                  {tab.badge && tab.badge > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {tab.badge}
                    </span>
                  )}
                  {activeTab === tab.key && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="p-6">{renderContent()}</div>
        </div>
      </div>

      <CreateTaskModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />
    </div>
  )
}

export default ClosedLoopTaskPage
