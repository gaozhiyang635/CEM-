import React, { useEffect, useState } from 'react';
import { useDistributionStore } from '@/stores/distributionStore';
import { mockApi } from '@/lib/mockApi';
import { DistributionTask } from '@/types/distribution';

const DistributionTasks: React.FC = () => {
    const { activePackage } = useDistributionStore();
    const [tasks, setTasks] = useState<DistributionTask[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTasks = async () => {
            if (activePackage) {
                const data = await mockApi.distribution.listTasks(activePackage.surveyId);
                setTasks(data);
                setLoading(false);
            }
        };
        fetchTasks();
    }, [activePackage]);

    const statusMap: Record<string, { label: string, color: string }> = {
        'sending': { label: '正在发送', color: 'bg-blue-100 text-blue-700' },
        'completed': { label: '已完成', color: 'bg-green-100 text-green-700' },
        'failed': { label: '发送失败', color: 'bg-red-100 text-red-700' },
        'scheduled': { label: '待开始', color: 'bg-yellow-100 text-yellow-700' },
        'cancelled': { label: '已取消', color: 'bg-slate-100 text-slate-700' }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <span className="material-symbols-outlined animate-spin text-3xl text-blue-500">sync</span>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">分发任务记录</h2>
                    <p className="text-slate-500 mt-1">全链路操作记录与分发任务状态留存</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">download</span> 导出记录
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors">
                        创建分发任务
                    </button>
                </div>
            </div>

            {/* Filters Mock */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-wrap gap-4 items-center shadow-sm">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <span className="material-symbols-outlined text-sm text-slate-400">calendar_today</span>
                    <span className="text-sm font-medium">近30天</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <span className="text-sm text-slate-400">状态：</span>
                    <span className="text-sm font-medium">全部状态</span>
                </div>
                <div className="ml-auto relative flex-1 max-w-xs">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
                    <input type="text" placeholder="搜索任务ID或人群包..." className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20" />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                <table className="w-full text-left text-sm border-collapse">
                    <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                            <th className="px-8 py-5 font-bold text-slate-500 uppercase tracking-tighter">任务信息</th>
                            <th className="px-8 py-5 font-bold text-slate-500 uppercase tracking-tighter">分发渠道</th>
                            <th className="px-8 py-5 font-bold text-slate-500 uppercase tracking-tighter">状态 / 进度</th>
                            <th className="px-8 py-5 font-bold text-slate-500 uppercase tracking-tighter">投递结果 (成功/失败)</th>
                            <th className="px-8 py-5 font-bold text-slate-500 uppercase tracking-tighter">执行时间</th>
                            <th className="px-8 py-5 font-bold text-slate-500 uppercase tracking-tighter text-right">操作</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {tasks.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-8 py-12 text-center text-slate-400">暂无分发记录</td>
                            </tr>
                        ) : tasks.map(task => (
                            <tr key={task.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                                <td className="px-8 py-6">
                                    <div className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 transition-colors">分发任务 #{task.id.slice(-4)}</div>
                                    <div className="text-[10px] text-slate-400 mt-1 font-mono">{task.id}</div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex gap-2">
                                        {task.channels.map(c => (
                                            <span key={c} className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-slate-700 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors border border-transparent group-hover:border-blue-100">
                                                <span className="material-symbols-outlined text-lg">{c === 'sms' ? 'sms' : c === 'email' ? 'mail' : 'notifications'}</span>
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${statusMap[task.status]?.color}`}>
                                            {statusMap[task.status]?.label}
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-400 font-mono">{task.progress}%</span>
                                    </div>
                                    <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner">
                                        <div 
                                            className={`h-full rounded-full transition-all duration-1000 ${task.status === 'completed' ? 'bg-green-500' : 'bg-blue-600'}`} 
                                            style={{ width: `${task.progress}%` }}
                                        ></div>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-baseline gap-1">
                                        <span className="font-bold text-blue-600">{task.successCount.toLocaleString()}</span>
                                        <span className="text-[10px] text-slate-300 font-bold">/</span>
                                        <span className={`font-bold text-xs ${task.failedCount > 0 ? 'text-red-500' : 'text-slate-400'}`}>{task.failedCount.toLocaleString()}</span>
                                    </div>
                                    <div className="text-[10px] text-slate-400 mt-1">
                                        预计总共 { (task.successCount + task.failedCount).toLocaleString() } 条
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="text-xs font-medium text-slate-600 dark:text-slate-400">{task.createdAt.split('T')[0]}</div>
                                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">{task.createdAt.split('T')[1].slice(0, 5)}</div>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors uppercase tracking-widest">
                                        详情
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <div className="flex items-center justify-center pt-6 pb-12">
                <button className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-blue-600 transition-colors">
                    查看更早的记录
                    <span className="material-symbols-outlined">expand_more</span>
                </button>
            </div>
        </div>
    );
};

export default DistributionTasks;
