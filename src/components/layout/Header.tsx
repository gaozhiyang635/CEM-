import React from 'react'
import Avatar from '../ui/Avatar'

const Header: React.FC = () => {
  return (
    <header className="flex justify-between items-center px-8 h-16 w-full sticky top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 z-40">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
          <input
            className="w-full bg-surface-container-lowest border-outline-variant/30 rounded-lg pl-10 pr-4 py-1.5 text-sm focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all"
            placeholder="搜索洞察或项目..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4 ml-8">
        <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-blue-600 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-blue-600 transition-colors">
          <span className="material-symbols-outlined">help_outline</span>
        </button>
        <div className="h-8 w-[1px] bg-outline-variant/20 mx-2"></div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-on-surface leading-none">陈经理</p>
            <p className="text-[10px] text-on-surface-variant">首席策略专家</p>
          </div>
          <Avatar name="陈经理" size="sm" />
        </div>
      </div>
    </header>
  )
}

export default Header