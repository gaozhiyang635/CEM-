import React, { useState, useEffect } from 'react'
import { useClosedLoopTaskStore } from '@/stores/closedLoopTaskStore'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import DatePicker from '@/components/ui/DatePicker'
import Modal from '@/components/ui/Modal'
import Textarea from '@/components/ui/Textarea'
import toast from 'react-hot-toast'
import type { CreateTaskInput, TaskType, TaskDirection, TaskScope } from '@/types/closedLoopTask'

interface CreateTaskModalProps {
  isOpen: boolean
  onClose: () => void
  reportId?: string
  diagnosisPointId?: string
  diagnosisPointName?: string
}

const taskTypeOptions = [
  { value: 'ZX', label: '正向单点' },
  { value: 'ZF', label: '正向批量' },
  { value: 'NX', label: '逆向单点' },
  { value: 'NF', label: '逆向批量' },
]

const taskDirectionOptions = [
  { value: 'FORWARD', label: '正向（设计案例库沉淀）' },
  { value: 'REVERSE', label: '逆向（问题改善追踪）' },
]

const assigneeOptions = [
  { value: '1', label: '张明' },
  { value: '2', label: '李华' },
  { value: '3', label: '王芳' },
  { value: '4', label: '刘强' },
]

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  isOpen,
  onClose,
  reportId = '',
  diagnosisPointId = '',
  diagnosisPointName = '',
}) => {
  const { createTask, getNextTaskNo } = useClosedLoopTaskStore()
  const [taskType, setTaskType] = useState<TaskType>('NX')
  const [taskDirection, setTaskDirection] = useState<TaskDirection>('REVERSE')
  const [taskScope, setTaskScope] = useState<TaskScope>('SINGLE')
  const [taskName, setTaskName] = useState('')
  const [description, setDescription] = useState('')
  const [assigneeId, setAssigneeId] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [taskNoPreview, setTaskNoPreview] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const updatePreview = async () => {
      const nextNo = await getNextTaskNo(taskType)
      setTaskNoPreview(nextNo)
    }
    updatePreview()
  }, [taskType, getNextTaskNo])

  useEffect(() => {
    if (diagnosisPointName) {
      setTaskName(`${diagnosisPointName}改善`)
    }
  }, [diagnosisPointName])

  const handleTaskTypeChange = (value: string) => {
    const type = value as TaskType
    setTaskType(type)
    if (type === 'ZX' || type === 'ZF') {
      setTaskDirection('FORWARD')
    } else {
      setTaskDirection('REVERSE')
    }
    if (type === 'ZF' || type === 'NF') {
      setTaskScope('BATCH')
    } else {
      setTaskScope('SINGLE')
    }
  }

  const handleSubmit = async () => {
    if (!taskName.trim()) {
      toast.error('请填写任务名称')
      return
    }
    if (!assigneeId) {
      toast.error('请选择任务责任人')
      return
    }
    if (!dueDate) {
      toast.error('请选择截止日期')
      return
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const selectedDate = new Date(dueDate)
    if (selectedDate <= today) {
      toast.error('截止日期需晚于当前日期')
      return
    }

    const maxDate = new Date(today)
    maxDate.setDate(maxDate.getDate() + 180)
    if (selectedDate > maxDate) {
      toast.error('截止日期不能超过创建日期后180天')
      return
    }

    setIsSubmitting(true)
    try {
      const input: CreateTaskInput = {
        taskName,
        taskType,
        taskDirection,
        taskScope,
        description,
        assigneeId,
        dueDate,
        reportId,
        diagnosisPointId,
      }
      await createTask(input)
      toast.success('任务创建成功')
      handleClose()
    } catch (error) {
      toast.error('任务创建失败')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setTaskType('NX')
    setTaskDirection('REVERSE')
    setTaskScope('SINGLE')
    setTaskName('')
    setDescription('')
    setAssigneeId('')
    setDueDate('')
    onClose()
  }

  return (
    <Modal
      open={isOpen}
      onOpenChange={(open) => !open && handleClose()}
      title="新建闭环任务"
      className="max-w-2xl"
    >
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">任务编号预览</p>
              <p className="text-lg font-mono text-blue-700">{taskNoPreview}</p>
            </div>
            <span className="material-symbols-outlined text-blue-400 text-3xl">tag</span>
          </div>
        </div>

        {diagnosisPointName && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm text-amber-600 font-medium">关联洞察</p>
            <p className="text-amber-800">{diagnosisPointName}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="任务类型"
            value={taskType}
            onChange={handleTaskTypeChange}
            options={taskTypeOptions}
          />
          <Select
            label="任务方向"
            value={taskDirection}
            onChange={(value) => setTaskDirection(value as TaskDirection)}
            options={taskDirectionOptions}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            任务名称 <span className="text-red-500">*</span>
          </label>
          <Input
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="请输入任务名称"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">任务描述</label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="请输入任务描述..."
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="任务责任人"
            value={assigneeId}
            onChange={setAssigneeId}
            options={[{ value: '', label: '请选择责任人' }, ...assigneeOptions]}
          />
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              截止日期 <span className="text-red-500">*</span>
            </label>
            <DatePicker
              value={dueDate}
              onChange={setDueDate}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-600">
          <p className="font-medium mb-2">说明：</p>
          <ul className="list-disc list-inside space-y-1">
            <li>正向任务：基于客户需求及建议，对服务/产品进行设计的任务，完成后沉淀至设计案例库</li>
            <li>逆向任务：基于问题改善需求生成的任务，重点追踪问题解决</li>
            <li>截止日期需在当前日期之后，且不超过180天</li>
          </ul>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
        <Button variant="secondary" onClick={handleClose}>
          取消
        </Button>
        <Button onClick={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? '创建中...' : '确认创建'}
        </Button>
      </div>
    </Modal>
  )
}

export default CreateTaskModal
