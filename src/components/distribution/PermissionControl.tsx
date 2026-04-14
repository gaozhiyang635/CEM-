import React from 'react';

const PermissionControl: React.FC = () => {
    const roles = ['业务分析员', '运营策划专员', '数据分析师', '体验运营经理', '系统管理员'];
    const channels = [
        { id: 'app_push', label: 'App Push', r: true, w: true, quota: 100000, color: 'text-blue-500', icon: 'notifications' },
        { id: 'wechat', label: '微信公众号', r: true, w: true, quota: 50000, color: 'text-green-500', icon: 'chat' },
        { id: 'sms', label: '短信分发', r: true, w: true, quota: 5000, color: 'text-orange-500', icon: 'sms' },
        { id: 'email', label: '邮件分发', r: true, w: true, quota: 20000, color: 'text-purple-500', icon: 'mail' },
        { id: 'in_app', label: '站内信', r: true, w: true, quota: 0, color: 'text-slate-400', icon: 'inbox' },
        { id: 'qr_code', label: '二维码分发', r: true, w: true, quota: 0, color: 'text-slate-400', icon: 'qr_code' },
    ];

    return (
        <div className="space-y-8 pb-12">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">权限与分发管控</h2>
                    <p className="text-slate-500 mt-1">配置角色对应的渠道权限与分发配额，确保分发过程合规受控</p>
                </div>
                <div className="flex bg-slate-100 dark:bg-slate-700 rounded-xl p-1">
                    <button className="px-4 py-1.5 text-xs font-bold bg-white dark:bg-slate-600 rounded-lg shadow-sm text-blue-600">按角色配置</button>
                    <button className="px-4 py-1.5 text-xs font-bold text-slate-500">按渠道配置</button>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none">
                <div className="p-8 border-b border-slate-100 dark:border-slate-700 bg-slate-50/30 dark:bg-slate-900/10 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">正在配置角色</span>
                            <div className="flex items-center gap-2">
                                <select className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-800 dark:text-slate-100 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all cursor-pointer min-w-[200px]">
                                    {roles.map(role => <option key={role}>{role}</option>)}
                                </select>
                                <span className="material-symbols-outlined text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">verified</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex gap-10 pr-4">
                        <div className="text-center">
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">总权限项</div>
                            <div className="text-xl font-bold text-slate-800 dark:text-slate-100 font-mono">18</div>
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">受限渠道</div>
                            <div className="text-xl font-bold text-orange-500 font-mono">2</div>
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">单日触发上限</div>
                            <div className="text-xl font-bold text-blue-600 font-mono">500k</div>
                        </div>
                    </div>
                </div>

                <div className="p-0">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="text-slate-400 border-b border-slate-100 dark:border-slate-700 bg-slate-50/20 dark:bg-slate-900/5">
                                <th className="px-10 py-6 font-bold uppercase tracking-widest text-[10px]">渠道实体</th>
                                <th className="px-10 py-6 font-bold uppercase tracking-widest text-[10px]">浏览流水</th>
                                <th className="px-10 py-6 font-bold uppercase tracking-widest text-[10px]">执行分发</th>
                                <th className="px-10 py-6 font-bold uppercase tracking-widest text-[10px]">单次分发阈值 (人)</th>
                                <th className="px-10 py-6 font-bold uppercase tracking-widest text-[10px] text-right">高级设置</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                            {channels.map(channel => (
                                <tr key={channel.id} className="hover:bg-blue-50/10 dark:hover:bg-blue-900/5 transition-all group">
                                    <td className="px-10 py-7">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center transition-transform group-hover:scale-110 ${channel.color}`}>
                                                <span className="material-symbols-outlined">{channel.icon}</span>
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-800 dark:text-slate-100">{channel.label}</div>
                                                <div className="text-[10px] text-slate-400 mt-0.5 font-mono uppercase">CH-{channel.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7">
                                        <div className="w-12 h-6 bg-green-500 rounded-full relative shadow-inner cursor-pointer">
                                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7">
                                        <div className={`w-12 h-6 rounded-full relative transition-all cursor-pointer ${channel.w ? 'bg-green-500 shadow-inner' : 'bg-slate-200 dark:bg-slate-700'}`}>
                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${channel.w ? 'right-1' : 'left-1'}`}></div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7">
                                        {channel.w ? (
                                            <div className="flex items-center gap-3">
                                                <input 
                                                  type="text" 
                                                  defaultValue={channel.quota > 0 ? channel.quota.toLocaleString() : '不限'} 
                                                  className="w-32 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 font-mono text-sm font-bold text-slate-700 dark:text-slate-300 focus:bg-white focus:ring-4 focus:ring-blue-500/10 outline-none transition-all" 
                                                />
                                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Capacity</span>
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-1 text-slate-300">
                                                <span className="material-symbols-outlined text-sm">block</span>
                                                <span className="text-xs font-bold uppercase tracking-widest">Locked</span>
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-10 py-7 text-right">
                                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-all">
                                            <span className="material-symbols-outlined">tune</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-8 bg-slate-50/50 dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-700 flex justify-end items-center gap-6">
                    <p className="text-xs text-slate-400 italic">最后修改于: 2026-04-11 14:20 by Admin</p>
                    <div className="flex gap-3">
                        <button className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-200/50 dark:hover:bg-slate-700 rounded-xl transition-all">重置修订</button>
                        <button className="px-10 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-95 transition-all">
                            应用权限规则
                        </button>
                    </div>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 rounded-2xl bg-indigo-50/30 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                    <h4 className="font-bold text-indigo-900 dark:text-indigo-400 flex items-center gap-2 mb-2">
                         <span className="material-symbols-outlined text-[20px]">security</span>
                         安全审计策略
                    </h4>
                    <p className="text-xs text-indigo-700/70 dark:text-indigo-400/70 leading-relaxed">
                        当前已开启「高敏感人群分发二次确认」策略。针对标记为 VIP 或核心客户的人群包分发，需由经理级以上角色进行线上审批。
                    </p>
                </div>
                <div className="p-6 rounded-2xl bg-blue-50/30 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
                    <h4 className="font-bold text-blue-900 dark:text-blue-400 flex items-center gap-2 mb-2">
                         <span className="material-symbols-outlined text-[20px]">history</span>
                         变更历史
                    </h4>
                    <p className="text-xs text-blue-700/70 dark:text-blue-400/70 leading-relaxed">
                        过去 30 天内共发生 4 次权限配置变更。所有变更均已记录在系统操作日志中，支持一键版本回滚。
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PermissionControl;
