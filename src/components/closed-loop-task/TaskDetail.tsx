import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useClosedLoopTaskStore } from '@/stores/closedLoopTaskStore'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import Textarea from '@/components/ui/Textarea'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'
import {
  FileText,
  User,
  Calendar,
  Upload,
  Trash2,
  AlertCircle,
  ArrowLeft,
  Download,
} from 'lucide-react'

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

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const {
    currentTask,
    attachments,
    fetchTaskById,
    fetchAttachments,
    uploadAttachment,
    deleteAttachment,
    submitTask,
    updateTask,
  } = useClosedLoopTaskStore()

  const [executionContent, setExecutionContent] = useState('')

  useEffect(() => {
    if (id) {
      fetchTaskById(id)
      fetchAttachments(id)
    }
  }, [id, fetchTaskById, fetchAttachments])

  useEffect(() => {
    if (currentTask?.executionContent) {
      setExecutionContent(currentTask.executionContent)
    }
  }, [currentTask])

  if (!currentTask) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const canEdit = ['PENDING', 'RECEIVED', 'IN_PROGRESS', 'REJECTED'].includes(currentTask.status)
  const canSubmit = ['IN_PROGRESS'].includes(currentTask.status)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    if (attachments.length >= 10) {
      toast.error('附件数量已达上限（10个），请删除部分附件后再上传')
      return
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const allowedTypes = [
        'image/jpeg',
        'image/png',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.document',
        'application/zip',
      ]

      if (!allowedTypes.includes(file.type)) {
        toast.error(`文件 ${file.name} 格式不支持`)
        continue
      }

      if (file.size > 50 * 1024 * 1024) {
        toast.error(`文件 ${file.name} 大小不能超过50MB`)
        continue
      }

      try {
        await uploadAttachment(currentTask.id, file)
        toast.success(`文件 ${file.name} 上传成功`)
      } catch (error) {
        toast.error(`文件 ${file.name} 上传失败`)
      }
    }
  }

  const handleDeleteAttachment = async (attachmentId: string) => {
    try {
      await deleteAttachment(attachmentId)
      toast.success('附件删除成功')
    } catch (error) {
      toast.error('附件删除失败')
    }
  }

  const handleSubmit = async () => {
    if (!executionContent.trim()) {
      toast.error('请填写执行说明')
      return
    }

    if (attachments.length === 0) {
      toast.error('请上传至少1个附件')
      return
    }

    try {
      await submitTask(currentTask.id, executionContent)
      toast.success('任务提交成功，等待审核')
      navigate('/closed-loop-tasks')
    } catch (error) {
      toast.error('任务提交失败')
    }
  }

  const handleSaveDraft = async () => {
    try {
      await updateTask(currentTask.id, { executionContent })
      toast.success('草稿保存成功')
    } catch (error) {
      toast.error('草稿保存失败')
    }
  }

  const handleStartExecution = async () => {
    try {
      await updateTask(currentTask.id, { status: 'IN_PROGRESS' })
      await fetchTaskById(currentTask.id)
      toast.success('任务已开始执行')
    } catch (error) {
      toast.error('操作失败')
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/closed-loop-tasks')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <span className="text-lg font-mono text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                {currentTask.taskNo}
              </span>
              <span className={cn('font-medium', taskTypeConfig[currentTask.taskType]?.color)}>
                {taskTypeConfig[currentTask.taskType]?.label}
              </span>
              <span
                className={cn(
                  'text-sm px-3 py-1 rounded-full',
                  statusConfig[currentTask.status]?.bgColor,
                  statusConfig[currentTask.status]?.color
                )}
              >
                {statusConfig[currentTask.status]?.label}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {canEdit && (
            <Button variant="secondary" onClick={handleSaveDraft}>
              保存草稿
            </Button>
          )}
          {currentTask.status === 'PENDING' && (
            <Button onClick={handleStartExecution}>开始执行</Button>
          )}
          {canSubmit && <Button onClick={handleSubmit}>提交完成</Button>}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">任务详情</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{currentTask.taskName}</h3>
                {currentTask.description && (
                  <p className="text-slate-600">{currentTask.description}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-slate-600">
                  <User className="w-4 h-4" />
                  <span>责任人：{currentTask.assigneeName}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar className="w-4 h-4" />
                  <span>截止日期：{currentTask.dueDate}</span>
                </div>
                {currentTask.diagnosisPointName && (
                  <div className="flex items-center gap-2 text-slate-600 col-span-2">
                    <FileText className="w-4 h-4" />
                    <span>关联洞察：{currentTask.diagnosisPointName}</span>
                  </div>
                )}
                {currentTask.reportName && (
                  <div className="flex items-center gap-2 text-slate-600 col-span-2">
                    <FileText className="w-4 h-4" />
                    <span>关联报告：{currentTask.reportName}</span>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {(canEdit || currentTask.executionContent) && (
            <Card className="p-6">
              <h2 className="text-lg font-bold text-slate-800 mb-4">执行说明</h2>
              <Textarea
                value={executionContent}
                onChange={(e) => setExecutionContent(e.target.value)}
                placeholder="请填写任务执行说明..."
                rows={6}
                disabled={!canEdit}
              />
            </Card>
          )}

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-800">附件列表</h2>
              {canEdit && (
                <label className="cursor-pointer">
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.xls,.xlsx,.zip"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 cursor-pointer hover:bg-blue-200 transition-colors">
                    <Upload className="w-3 h-3 mr-1" />
                    上传附件
                  </span>
                </label>
              )}
            </div>

            {attachments.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>暂无附件</p>
              </div>
            ) : (
              <div className="space-y-2">
                {attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-slate-400" />
                      <div>
                        <p className="text-sm font-medium text-slate-800">{attachment.fileName}</p>
                        <p className="text-xs text-slate-500">
                          {formatFileSize(attachment.fileSize)} · {attachment.uploaderName} ·{' '}
                          {new Date(attachment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                      {canEdit && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteAttachment(attachment.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs text-slate-400 mt-2">
              支持 JPG/PNG/PDF/DOC/DOCX/XLS/XLSX/ZIP 格式，单个文件最大 50MB，最多上传10个附件
            </p>
          </Card>

          {currentTask.rejectReason && (
            <Card className="p-6 border-orange-200 bg-orange-50">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                <h3 className="font-bold text-orange-800">打回原因</h3>
              </div>
              <p className="text-orange-700">{currentTask.rejectReason}</p>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-bold text-slate-800 mb-4">任务信息</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">优先级</span>
                <Badge
                  variant={
                    currentTask.priority === 'HIGH' || currentTask.priority === 'URGENT'
                      ? 'danger'
                      : 'default'
                  }
                >
                  {currentTask.priority === 'URGENT'
                    ? '紧急'
                    : currentTask.priority === 'HIGH'
                      ? '高'
                      : currentTask.priority === 'MEDIUM'
                        ? '中'
                        : '低'}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">创建时间</span>
                <span className="text-slate-800">
                  {new Date(currentTask.createdAt).toLocaleString()}
                </span>
              </div>
              {currentTask.completedAt && (
                <div className="flex justify-between">
                  <span className="text-slate-500">完成时间</span>
                  <span className="text-slate-800">
                    {new Date(currentTask.completedAt).toLocaleString()}
                  </span>
                </div>
              )}
              {currentTask.closedAt && (
                <div className="flex justify-between">
                  <span className="text-slate-500">闭环时间</span>
                  <span className="text-slate-800">
                    {new Date(currentTask.closedAt).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-bold text-slate-800 mb-4">操作记录</h3>
            <div className="space-y-4">
              {(
                [
                  { time: currentTask.createdAt, action: '任务创建', icon: 'add' },
                  { time: currentTask.updatedAt, action: '任务下发', icon: 'send' },
                  ...(currentTask.status === 'SUBMITTED' || currentTask.status === 'CLOSED'
                    ? [{ time: currentTask.updatedAt, action: '提交完成', icon: 'check' }]
                    : []),
                  ...(currentTask.status === 'CLOSED' && currentTask.closedAt
                    ? [
                        {
                          time: currentTask.closedAt,
                          action: '审核通过-已闭环',
                          icon: 'check-circle',
                        },
                      ]
                    : []),
                  ...(currentTask.status === 'REJECTED'
                    ? [{ time: currentTask.updatedAt, action: '审核打回', icon: 'x-circle' }]
                    : []),
                ] as { time: string; action: string; icon: string }[]
              ).map((record, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <p className="text-sm font-medium text-slate-800">{record.action}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(record.time).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default TaskDetail
