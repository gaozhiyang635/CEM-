import React, { useState, useEffect } from 'react'
import { useClosedLoopTaskStore } from '@/stores/closedLoopTaskStore'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Textarea from '@/components/ui/Textarea'
import Modal from '@/components/ui/Modal'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import {
  CheckCircle,
  XCircle,
  FileText,
  Clock,
  User,
  ChevronRight,
  AlertCircle,
  Loader2,
} from 'lucide-react'

const taskTypeConfig: Record<string, { label: string; color: string }> = {
  ZX: { label: '正向单点', color: 'text-emerald-600' },
  ZF: { label: '正向批量', color: 'text-emerald-600' },
  NX: { label: '逆向单点', color: 'text-orange-600' },
  NF: { label: '逆向批量', color: 'text-orange-600' },
}

const TaskAudit: React.FC = () => {
  const navigate = useNavigate()
  const { auditTasks, fetchAuditTasks, auditTask, batchAuditTask } = useClosedLoopTaskStore()

  const [selectedTasks, setSelectedTasks] = useState<string[]>([])
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectReason, setRejectReason] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentAuditTask, setCurrentAuditTask] = useState<string | null>(null)

  useEffect(() => {
    fetchAuditTasks()
  }, [fetchAuditTasks])

  const handleSelectTask = (taskId: string) => {
    setSelectedTasks((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    )
  }

  const handleSelectAll = () => {
    if (selectedTasks.length === auditTasks.length) {
      setSelectedTasks([])
    } else {
      setSelectedTasks(auditTasks.map((t) => t.id))
    }
  }

  const handleApprove = async (taskId?: string) => {
    const targetId = taskId || selectedTasks[0]
    if (!targetId) return

    setIsProcessing(true)
    try {
      await auditTask(targetId, { result: 'approve' })
      toast.success('审核通过')
      if (!taskId) {
        setSelectedTasks([])
      }
      fetchAuditTasks()
    } catch (error) {
      toast.error('审核失败')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleBatchApprove = async () => {
    if (selectedTasks.length === 0) {
      toast.error('请选择要审核的任务')
      return
    }

    setIsProcessing(true)
    try {
      await batchAuditTask({ taskIds: selectedTasks, result: 'approve' })
      toast.success(`批量审核通过 ${selectedTasks.length} 个任务`)
      setSelectedTasks([])
      fetchAuditTasks()
    } catch (error) {
      toast.error('批量审核失败')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleRejectClick = (taskId?: string) => {
    if (taskId) {
      setCurrentAuditTask(taskId)
    } else {
      setCurrentAuditTask(selectedTasks[0])
    }
    setShowRejectModal(true)
  }

  const handleConfirmReject = async () => {
    if (!rejectReason.trim()) {
      toast.error('请填写打回原因')
      return
    }

    setIsProcessing(true)
    try {
      if (currentAuditTask) {
        await auditTask(currentAuditTask, { result: 'reject', comment: rejectReason })
        toast.success('任务已打回')
      } else if (selectedTasks.length > 0) {
        await batchAuditTask({ taskIds: selectedTasks, result: 'reject', comment: rejectReason })
        toast.success(`批量打回 ${selectedTasks.length} 个任务`)
      }
      setShowRejectModal(false)
      setRejectReason('')
      setCurrentAuditTask(null)
      setSelectedTasks([])
      fetchAuditTasks()
    } catch (error) {
      toast.error('操作失败')
    } finally {
      setIsProcessing(false)
    }
  }

  if (auditTasks.length === 0) {
    return (
      <Card className="p-12 text-center">
        <CheckCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500">暂无待审核任务</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={selectedTasks.length === auditTasks.length && auditTasks.length > 0}
              onChange={handleSelectAll}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-slate-600">全选</span>
          </label>
          <span className="text-sm text-slate-500">已选择 {selectedTasks.length} 项</span>
        </div>
        {selectedTasks.length > 0 && (
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={handleBatchApprove} disabled={isProcessing}>
              <CheckCircle className="w-4 h-4 mr-1" />
              批量通过
            </Button>
            <Button variant="secondary" onClick={() => handleRejectClick()} disabled={isProcessing}>
              <XCircle className="w-4 h-4 mr-1" />
              批量打回
            </Button>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {auditTasks.map((task) => (
          <Card
            key={task.id}
            className={cn(
              'p-4 transition-all',
              selectedTasks.includes(task.id) && 'ring-2 ring-blue-500 bg-blue-50/30'
            )}
          >
            <div className="flex items-start gap-4">
              <input
                type="checkbox"
                checked={selectedTasks.includes(task.id)}
                onChange={() => handleSelectTask(task.id)}
                className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                      {task.taskNo}
                    </span>
                    <span
                      className={cn('text-sm font-medium', taskTypeConfig[task.taskType]?.color)}
                    >
                      {taskTypeConfig[task.taskType]?.label}
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{task.taskName}</h3>
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {task.assigneeName}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {task.dueDate}
                  </span>
                </div>

                {task.executionContent && (
                  <div className="bg-slate-50 rounded-lg p-3 mb-3">
                    <p className="text-sm text-slate-600 mb-2">执行说明：</p>
                    <p className="text-sm text-slate-800">{task.executionContent}</p>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-500">附件列表</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleApprove(task.id)}
                      disabled={isProcessing}
                    >
                      <CheckCircle className="w-4 h-4 mr-1 text-emerald-600" />
                      通过
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleRejectClick(task.id)}
                      disabled={isProcessing}
                    >
                      <XCircle className="w-4 h-4 mr-1 text-orange-600" />
                      打回
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/closed-loop-tasks/${task.id}`)}
                    >
                      查看详情
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={showRejectModal}
        onOpenChange={(open) =>
          !open && (setShowRejectModal(false), setRejectReason(''), setCurrentAuditTask(null))
        }
        title="填写打回原因"
      >
        <div className="space-y-4">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <span className="text-orange-800 font-medium">
                {currentAuditTask
                  ? '确定要打回此任务吗？'
                  : `确定要打回选中的 ${selectedTasks.length} 个任务吗？`}
              </span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              打回原因 <span className="text-red-500">*</span>
            </label>
            <Textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="请填写打回原因..."
              rows={4}
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
          <Button
            variant="secondary"
            onClick={() => {
              setShowRejectModal(false)
              setRejectReason('')
              setCurrentAuditTask(null)
            }}
          >
            取消
          </Button>
          <Button onClick={handleConfirmReject} disabled={isProcessing}>
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                处理中...
              </>
            ) : (
              '确认打回'
            )}
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default TaskAudit
