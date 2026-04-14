import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useClosedLoopTaskStore } from '@/stores/closedLoopTaskStore'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import { Search, ChevronRight, Clock, FileText, RefreshCw } from 'lucide-react'

const statusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  DRAFT: { label: '草稿', color: 'text-slate-600', bgColor: 'bg-slate-100' },
  PENDING: { label: '待处理', color: 'text-slate-600', bgColor: 'bg-slate-100' },
  RECEIVED: { label: '已接收', color: 'text-blue-600', bgColor: 'bg-blue-100' },
  IN_PROGRESS: { label: '进行中', color: 'text-blue-600', bgColor: 'bg-blue-100' },
  SUBMITTED: { label: '待审核', color: 'text-amber-600', bgColor: 'bg-amber-100' },
  CLOSED: { label: '已闭环', color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
  REJECTED: { label: '已打回', color: 'text-orange-600', bgColor: 'bg-orange-100' },
}

const taskTypeConfig: Record<string, { label: string; color: string }> = {
  ZX: { label: '正向单点', color: 'text-emerald-600' },
  ZF: { label: '正向批量', color: 'text-emerald-600' },
  NX: { label: '逆向单点', color: 'text-orange-600' },
  NF: { label: '逆向批量', color: 'text-orange-600' },
}

const TaskList: React.FC = () => {
  const navigate = useNavigate()
  const { tasks, fetchTasks, isLoading } = useClosedLoopTaskStore()
  const [searchKeyword, setSearchKeyword] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [typeFilter, setTypeFilter] = useState<string>('')

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const filteredTasks = tasks.filter((task) => {
    if (
      searchKeyword &&
      !task.taskName.includes(searchKeyword) &&
      !task.taskNo.includes(searchKeyword)
    ) {
      return false
    }
    if (statusFilter && task.status !== statusFilter) {
      return false
    }
    if (typeFilter && task.taskType !== typeFilter) {
      return false
    }
    return true
  })

  const handleTaskClick = (taskId: string) => {
    navigate(`/closed-loop-tasks/${taskId}`)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="搜索任务名称或编号..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">全部状态</option>
          {Object.entries(statusConfig).map(([key, config]) => (
            <option key={key} value={key}>
              {config.label}
            </option>
          ))}
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">全部类型</option>
          {Object.entries(taskTypeConfig).map(([key, config]) => (
            <option key={key} value={key}>
              {config.label}
            </option>
          ))}
        </select>
        <Button variant="secondary" size="sm" onClick={() => fetchTasks()}>
          <RefreshCw className="w-4 h-4 mr-1" />
          刷新
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : filteredTasks.length === 0 ? (
        <Card className="p-12 text-center">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">暂无任务数据</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <Card
              key={task.id}
              className="p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handleTaskClick(task.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                      {task.taskNo}
                    </span>
                    <span
                      className={cn('text-sm font-medium', taskTypeConfig[task.taskType]?.color)}
                    >
                      {taskTypeConfig[task.taskType]?.label}
                    </span>
                    <span
                      className={cn(
                        'text-xs px-2 py-0.5 rounded-full',
                        statusConfig[task.status]?.bgColor,
                        statusConfig[task.status]?.color
                      )}
                    >
                      {statusConfig[task.status]?.label}
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-1">{task.taskName}</h3>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">person</span>
                      {task.assigneeName}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {task.dueDate}
                    </span>
                    {task.reportName && (
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        {task.reportName}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default TaskList
