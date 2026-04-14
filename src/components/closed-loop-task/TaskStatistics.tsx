import React, { useEffect } from 'react'
import { useClosedLoopTaskStore } from '@/stores/closedLoopTaskStore'
import Card from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import { TrendingUp, Clock, CheckCircle, AlertCircle, FileText, Loader2 } from 'lucide-react'

const TaskStatistics: React.FC = () => {
  const { statistics, fetchStatistics, isLoading } = useClosedLoopTaskStore()

  useEffect(() => {
    fetchStatistics()
  }, [fetchStatistics])

  if (isLoading || !statistics) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  const statCards = [
    {
      label: '任务总数',
      value: statistics.total,
      icon: FileText,
      color: 'blue',
    },
    {
      label: '待处理',
      value: statistics.pending,
      icon: Clock,
      color: 'slate',
    },
    {
      label: '进行中',
      value: statistics.inProgress,
      icon: TrendingUp,
      color: 'blue',
    },
    {
      label: '待审核',
      value: statistics.submitted,
      icon: AlertCircle,
      color: 'amber',
    },
    {
      label: '已闭环',
      value: statistics.closed,
      icon: CheckCircle,
      color: 'emerald',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-5 gap-4">
        {statCards.map((stat, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  'p-2 rounded-lg',
                  stat.color === 'blue' && 'bg-blue-100 text-blue-600',
                  stat.color === 'slate' && 'bg-slate-100 text-slate-600',
                  stat.color === 'amber' && 'bg-amber-100 text-amber-600',
                  stat.color === 'emerald' && 'bg-emerald-100 text-emerald-600'
                )}
              >
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-bold text-slate-800 mb-4">任务类型分布</h3>
          <div className="space-y-4">
            {[
              { type: '正向单点 (ZX)', count: statistics.byType.ZX, color: 'bg-emerald-500' },
              { type: '正向批量 (ZF)', count: statistics.byType.ZF, color: 'bg-emerald-400' },
              { type: '逆向单点 (NX)', count: statistics.byType.NX, color: 'bg-orange-500' },
              { type: '逆向批量 (NF)', count: statistics.byType.NF, color: 'bg-orange-400' },
            ].map((item) => (
              <div key={item.type} className="flex items-center gap-3">
                <div className={cn('w-3 h-3 rounded-full', item.color)} />
                <span className="text-sm text-slate-600 flex-1">{item.type}</span>
                <span className="text-sm font-bold text-slate-800">{item.count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-bold text-slate-800 mb-4">任务方向分布</h3>
          <div className="space-y-4">
            {[
              { type: '正向任务', count: statistics.byDirection.FORWARD, color: 'bg-emerald-500' },
              { type: '逆向任务', count: statistics.byDirection.REVERSE, color: 'bg-orange-500' },
            ].map((item) => (
              <div key={item.type} className="flex items-center gap-3">
                <div className={cn('w-3 h-3 rounded-full', item.color)} />
                <span className="text-sm text-slate-600 flex-1">{item.type}</span>
                <span className="text-sm font-bold text-slate-800">{item.count}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">按时完成率</span>
              <span className="text-lg font-bold text-emerald-600">
                {(statistics.onTimeRate * 100).toFixed(1)}%
              </span>
            </div>
            <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${statistics.onTimeRate * 100}%` }}
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default TaskStatistics
