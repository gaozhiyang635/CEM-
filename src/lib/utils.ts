import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs)
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    draft: '草稿',
    pending_review: '待确认',
    confirmed: '已确认',
    revision_required: '需修订',
    unlocked: '已解锁',
    new: '待处理',
    in_pool: '已入池',
    merged: '已合并',
    closed: '已关闭',
    linked: '已关联',
    expired: '已过期',
    not_assessed: '未评估',
    in_assessment: '评估中',
    completed: '已完成',
    recommended: '建议调研',
    not_recommended: '不建议调研',
    converted: '已转化',
  }
  return labels[status] || status
}

export function getSourceLabel(source: string): string {
  const labels: Record<string, string> = {
    feedback: '产品反馈',
    service: '客服记录',
    sales: '销售拜访',
    interview: '用户访谈',
    other: '其他',
  }
  return labels[source] || source
}

export function getUrgencyLabel(urgency: string): string {
  const labels: Record<string, string> = {
    low: '低',
    medium: '中',
    high: '高',
  }
  return labels[urgency] || urgency
}
