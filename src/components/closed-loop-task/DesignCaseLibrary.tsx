import React, { useState, useEffect } from 'react'
import { useClosedLoopTaskStore } from '@/stores/closedLoopTaskStore'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import { FileText, Download, Search, Grid, List, Calendar, User } from 'lucide-react'

const categoryConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  PRODUCT_DESIGN: { label: '产品设计', color: 'text-purple-600', bgColor: 'bg-purple-100' },
  SERVICE_DESIGN: { label: '服务设计', color: 'text-blue-600', bgColor: 'bg-blue-100' },
  PROCESS_OPTIMIZE: { label: '流程优化', color: 'text-emerald-600', bgColor: 'bg-emerald-100' },
  OTHER: { label: '其他', color: 'text-slate-600', bgColor: 'bg-slate-100' },
}

const DesignCaseLibrary: React.FC = () => {
  const { designCases, fetchDesignCases, isLoading } = useClosedLoopTaskStore()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchKeyword, setSearchKeyword] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('')

  useEffect(() => {
    fetchDesignCases()
  }, [fetchDesignCases])

  const filteredCases = designCases.filter((caseItem) => {
    if (searchKeyword && !caseItem.caseName.includes(searchKeyword)) {
      return false
    }
    if (categoryFilter && caseItem.caseCategory !== categoryFilter) {
      return false
    }
    return true
  })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="搜索案例名称..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">全部分类</option>
          {Object.entries(categoryConfig).map(([key, config]) => (
            <option key={key} value={key}>
              {config.label}
            </option>
          ))}
        </select>
        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
          <button
            className={cn(
              'px-3 py-2 transition-colors',
              viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'
            )}
            onClick={() => setViewMode('grid')}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            className={cn(
              'px-3 py-2 transition-colors',
              viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'
            )}
            onClick={() => setViewMode('list')}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {filteredCases.length === 0 ? (
        <Card className="p-12 text-center">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">暂无设计案例</p>
          <p className="text-sm text-slate-400 mt-2">正向任务审核通过后将自动沉淀到设计案例库</p>
        </Card>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-3 gap-4">
          {filteredCases.map((caseItem) => (
            <Card key={caseItem.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <span
                  className={cn(
                    'text-xs px-2 py-1 rounded-full',
                    categoryConfig[caseItem.caseCategory]?.bgColor,
                    categoryConfig[caseItem.caseCategory]?.color
                  )}
                >
                  {categoryConfig[caseItem.caseCategory]?.label}
                </span>
                <Button variant="ghost" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2 line-clamp-2">
                {caseItem.caseName}
              </h3>
              {caseItem.description && (
                <p className="text-sm text-slate-500 mb-3 line-clamp-2">{caseItem.description}</p>
              )}
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {caseItem.createdByName}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(caseItem.createdAt).toLocaleDateString()}
                </span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredCases.map((caseItem) => (
            <Card key={caseItem.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      'text-xs px-2 py-1 rounded-full',
                      categoryConfig[caseItem.caseCategory]?.bgColor,
                      categoryConfig[caseItem.caseCategory]?.color
                    )}
                  >
                    {categoryConfig[caseItem.caseCategory]?.label}
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-800">{caseItem.caseName}</h3>
                    {caseItem.description && (
                      <p className="text-sm text-slate-500 mt-1">{caseItem.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {caseItem.createdByName}
                    </span>
                  </div>
                  <div className="text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(caseItem.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <Button variant="secondary" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    下载
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default DesignCaseLibrary
