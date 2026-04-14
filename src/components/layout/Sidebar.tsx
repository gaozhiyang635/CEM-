import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'

type NavItem = {
  path?: string
  label: string
  icon: string
  children?: NavItem[]
}

const navItems: NavItem[] = [
  {
    label: '调研预备',
    icon: 'assignment',
    children: [
      { path: '/demands', label: '需求池', icon: 'inbox' },
      { path: '/assessment', label: '必要性评估', icon: 'rule' },
      { path: '/research-goals', label: '调研项目', icon: 'target' },
    ],
  },
  { path: '/experience-map', label: '体验地图', icon: 'map' },
  { path: '/surveys', label: '调研问卷与分发', icon: 'description' },
  { path: '/data-processing', label: '数据处理与BI', icon: 'insights' },
  { path: '/insight-reports', label: '洞察报告', icon: 'article' },
  { path: '/closed-loop-tasks', label: '闭环任务', icon: 'task_alt' },
  { path: '/knowledge-base', label: '知识库资产', icon: 'library_books' },
  { path: '/settings', label: '系统设置', icon: 'settings' },
]

const Sidebar: React.FC = () => {
  const navigate = useNavigate()

  const handleNewAnalysis = () => {
    navigate('/research-goals?newGoal=true')
  }

  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col bg-slate-50 dark:bg-slate-900 w-64 border-r-0 z-50">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-sm">architecture</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-blue-700 dark:text-blue-400">
              天枢工作台
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-on-surface-variant">
              CEM 智能平台
            </span>
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map((item, index) =>
            item.children ? (
              <div key={index}>
                <div className="flex items-center gap-3 px-4 py-3 text-slate-400 dark:text-slate-500 text-xs font-semibold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <div className="ml-4 space-y-1 border-l border-slate-200 dark:border-slate-700 pl-4">
                  {item.children.map((child) => (
                    <NavLink
                      key={child.path}
                      to={child.path!}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 px-4 py-3 transition-colors',
                          isActive
                            ? 'text-blue-700 dark:text-blue-400 font-bold border-r-4 border-blue-600 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-900/20 translate-x-1'
                            : 'text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 hover:bg-slate-200/50 dark:hover:bg-slate-800'
                        )
                      }
                    >
                      <span className="material-symbols-outlined">{child.icon}</span>
                      <span className="text-sm font-medium">{child.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={item.path}
                to={item.path!}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-4 py-3 transition-colors',
                    isActive
                      ? 'text-blue-700 dark:text-blue-400 font-bold border-r-4 border-blue-600 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-900/20 translate-x-1'
                      : 'text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 hover:bg-slate-200/50 dark:hover:bg-slate-800'
                  )
                }
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            )
          )}
        </nav>
      </div>
      <div className="mt-auto p-6">
        <button
          onClick={handleNewAnalysis}
          className="w-full py-3 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl font-semibold shadow-sm hover:opacity-90 transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          新建分析
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
