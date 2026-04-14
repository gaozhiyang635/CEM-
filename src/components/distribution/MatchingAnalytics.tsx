import React, { useEffect, useState } from 'react';
import { useDistributionStore } from '@/stores/distributionStore';

const MatchingAnalytics: React.FC = () => {
    const { 
        matchingReport, 
        getMatchingReport, 
        isEstimating,
        activePackage
    } = useDistributionStore();

    const [strategy, setStrategy] = useState<'optimal' | 'full' | 'cost'>('optimal');

    useEffect(() => {
        if (activePackage) {
            getMatchingReport(strategy);
        }
    }, [strategy, getMatchingReport, activePackage]);

    if (!activePackage) return null;

    const strategies = [
        { id: 'optimal', label: '最优触达', desc: '基于历史行为匹配最高响应渠道', icon: 'auto_awesome' },
        { id: 'full', label: '全渠道覆盖', desc: '确保每个用户被至少一个渠道触达', icon: 'dynamic_feed' },
        { id: 'cost', label: '成本优先', desc: '优先使用低成本渠道（站内信/邮件）', icon: 'payments' },
    ];

    const channelIcons: Record<string, string> = {
        sms: 'sms',
        email: 'mail',
        wechat: 'chat',
        app_push: 'notifications',
        in_app: 'inbox',
        qr_code: 'qr_code'
    };

    const channelNames: Record<string, string> = {
        sms: '短信',
        email: '邮件',
        wechat: '微信',
        app_push: 'App Push',
        in_app: '站内信',
        qr_code: '二维码'
    };

    return (
        <div className="space-y-8 pb-10">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">匹配与规模预估</h2>
                    <p className="text-slate-500 mt-1">基于画像与偏好智能匹配最优渠道，实时预估触达规模</p>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => getMatchingReport(strategy)}
                        disabled={isEstimating}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors flex items-center gap-2"
                    >
                        <span className={`material-symbols-outlined text-sm ${isEstimating ? 'animate-spin' : ''}`}>sync</span>
                        重新执行计算
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Strategy Selection */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                             <span className="material-symbols-outlined text-blue-500">route</span>
                             智能匹配策略
                        </h3>
                        <p className="text-xs text-slate-400 mb-6 font-medium leading-relaxed">
                            系统将基于全域用户画像，通过逻辑回归模型计算各渠道触达概率。
                        </p>
                        <div className="space-y-3">
                            {strategies.map(s => (
                                <label 
                                    key={s.id} 
                                    className={`flex items-start gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                                        strategy === s.id 
                                            ? 'border-blue-600 bg-blue-50/20' 
                                            : 'border-slate-100 dark:border-slate-700 hover:border-slate-200'
                                    }`}
                                >
                                    <input 
                                        type="radio" 
                                        name="matching-strategy" 
                                        className="hidden" 
                                        checked={strategy === s.id}
                                        onChange={() => setStrategy(s.id as any)}
                                    />
                                    <span className={`material-symbols-outlined mt-1 ${strategy === s.id ? 'text-blue-600' : 'text-slate-400'}`}>{s.icon}</span>
                                    <div>
                                        <div className={`font-bold text-sm ${strategy === s.id ? 'text-blue-700' : 'text-slate-700 dark:text-slate-300'}`}>{s.label}</div>
                                        <div className="text-xs text-slate-500 mt-1 leading-relaxed">{s.desc}</div>
                                    </div>
                                    {strategy === s.id && <span className="ml-auto material-symbols-outlined text-blue-600 text-[16px]">check_circle</span>}
                                </label>
                            ))}
                        </div>
                    </div>
                    
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-blue-500 text-lg">analytics</span>
                            统计学修正
                        </h3>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-slate-500">95% 置信区间 (人)</span>
                            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">6,678 - 9,034</span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-700 relative overflow-hidden">
                            <div className="absolute left-1/4 right-1/4 h-full bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                        </div>
                        <p className="mt-4 text-[10px] text-slate-400 leading-tight">
                            基于 Monte Carlo 模型进行 10,000 次模拟，综合考虑历史回流率波动。
                        </p>
                    </div>
                </div>

                {/* Right: Charts */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-50 dark:border-slate-700/50">
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">目标人群</div>
                                <div className="text-2xl font-bold font-mono text-slate-800 dark:text-slate-100">
                                    {isEstimating ? '---' : matchingReport?.audienceSize.toLocaleString()}
                                </div>
                            </div>
                            <div className="p-4 rounded-2xl bg-green-50/50 dark:bg-green-900/10 border border-green-100/50 dark:border-green-900/30">
                                <div className="text-[10px] font-bold text-green-700 dark:text-green-500 uppercase tracking-tighter mb-1">预计触达率</div>
                                <div className="text-2xl font-bold font-mono text-green-600">
                                    {isEstimating ? '---' : `${matchingReport?.matchingRate}%`}
                                </div>
                            </div>
                            <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-900/30">
                                <div className="text-[10px] font-bold text-blue-700 dark:text-blue-500 uppercase tracking-tighter mb-1">预计回收量</div>
                                <div className="text-2xl font-bold font-mono text-blue-600">
                                    {isEstimating ? '---' : Math.floor(matchingReport?.audienceSize! * matchingReport?.estimatedRecoveryRate! / 100).toLocaleString()}
                                </div>
                            </div>
                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-50 dark:border-slate-700/50">
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">预计回收率</div>
                                <div className="text-2xl font-bold font-mono text-slate-800 dark:text-slate-100">
                                    {isEstimating ? '---' : `${matchingReport?.estimatedRecoveryRate}%`}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <h4 className="text-sm font-bold text-slate-400 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">equalizer</span> 
                                渠道分布匹配深度分析 (基于 {strategies.find(s => s.id === strategy)?.label})
                            </h4>
                            
                            {isEstimating ? (
                                <div className="space-y-8 py-4">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="animate-pulse space-y-3">
                                            <div className="flex justify-between">
                                                <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded w-24"></div>
                                                <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded w-16"></div>
                                            </div>
                                            <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full w-full"></div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {matchingReport?.channelDistribution.map(item => (
                                        <div key={item.channel} className="space-y-2 group">
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-slate-400 text-[18px] group-hover:text-blue-500 transition-colors">
                                                        {channelIcons[item.channel]}
                                                    </span>
                                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                                                        {channelNames[item.channel]}
                                                    </span>
                                                </div>
                                                <div className="text-sm font-mono font-bold text-slate-800 dark:text-slate-100">
                                                    {item.count.toLocaleString()} ( {item.percentage.toFixed(1)}% )
                                                </div>
                                            </div>
                                            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                                <div 
                                                    className={`h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out`} 
                                                    style={{ width: `${item.percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="mt-12 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-between border border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 flex items-center justify-center">
                                         <span className="material-symbols-outlined text-xl">tips_and_updates</span>
                                     </div>
                                     <div className="text-sm text-slate-500">
                                         <span className="font-bold text-slate-800 dark:text-slate-200">AI 推荐：</span>
                                         根据当前人群画像，由于其对 App 通知较为敏感，建议优先使用 <span className="text-blue-600 font-bold underline">App Push</span> 渠道。
                                     </div>
                                </div>
                                <button className="text-blue-600 text-xs font-bold uppercase hover:underline">采纳建议并设置</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MatchingAnalytics;
