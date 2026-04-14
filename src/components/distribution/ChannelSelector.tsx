import React, { useState } from 'react';
import { useDistributionStore } from '@/stores/distributionStore';
import { ChannelType } from '@/types/distribution';

const ChannelSelector: React.FC = () => {
    const { 
        channels, 
        toggleChannel, 
        updateChannelConfig, 
        createTask,
        activePackage 
    } = useDistributionStore();

    const [sendStrategy, setSendStrategy] = useState<'optimal' | 'full' | 'cost'>('optimal');
    const [sendType, setSendType] = useState<'instant' | 'scheduled'>('instant');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!activePackage) return null;

    const handleCreateTask = async () => {
        setIsSubmitting(true);
        try {
            await createTask(sendStrategy, sendType);
            // Optionally navigate to history tab
            alert("分发任务已成功创建！系统正在处理中。");
        } finally {
            setIsSubmitting(false);
        }
    };

    const channelIcons: Record<string, string> = {
        sms: 'sms',
        email: 'mail',
        wechat: 'chat',
        app_push: 'notifications',
        in_app: 'inbox',
        qr_code: 'qr_code'
    };

    const channelNames: Record<string, string> = {
        sms: '短信分发',
        email: '邮件分发',
        wechat: '微信公众号',
        app_push: 'App Push',
        in_app: '站内信',
        qr_code: '二维码分发'
    };

    return (
        <div className="space-y-8 pb-20">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">分发渠道配置</h2>
                    <p className="text-slate-500 mt-1">选择多渠道协同触达，支持参数动态配置与定时发送</p>
                </div>
            </div>

            {/* Channel Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {channels.map(channel => (
                    <div 
                        key={channel.type} 
                        onClick={() => toggleChannel(channel.type)}
                        className={`bg-white dark:bg-slate-800 rounded-2xl border-2 p-6 transition-all group cursor-pointer ${
                            channel.enabled 
                                ? 'border-blue-500 shadow-md ring-4 ring-blue-500/5' 
                                : 'border-slate-100 dark:border-slate-700 hover:border-slate-200'
                        }`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                                channel.enabled 
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                                    : 'bg-slate-50 dark:bg-slate-900 text-slate-400 group-hover:bg-slate-100'
                            }`}>
                                <span className="material-symbols-outlined text-3xl">{channelIcons[channel.type]}</span>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                channel.enabled 
                                    ? 'border-blue-600 bg-blue-600' 
                                    : 'border-slate-200 dark:border-slate-600'
                            }`}>
                                {channel.enabled && <span className="material-symbols-outlined text-white text-[16px] font-bold">check</span>}
                            </div>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">{channelNames[channel.type]}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-1">
                             <span className="material-symbols-outlined text-[14px]">info</span>
                             适用于触达已有手机号/账号的精准人群
                        </p>
                        
                        {channel.quotaTotal > 0 && (
                            <div className="pt-4 border-t border-slate-50 dark:border-slate-700 space-y-2">
                                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    <span>配额消耗</span>
                                    <span>{(channel.quotaUsed / channel.quotaTotal * 100).toFixed(1)}%</span>
                                </div>
                                <div className="w-full h-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full rounded-full ${channel.quotaUsed / channel.quotaTotal > 0.9 ? 'bg-red-500' : 'bg-green-500'}`} 
                                        style={{ width: `${(channel.quotaUsed / channel.quotaTotal) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Config Panel */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 dark:border-slate-700">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <span className="material-symbols-outlined text-blue-600">settings</span>
                        分发策略与参数
                    </h3>
                </div>
                
                <div className="p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            <section>
                                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">发送方式</h4>
                                <div className="flex gap-4">
                                    <button 
                                        onClick={() => setSendType('instant')}
                                        className={`flex-1 p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                                            sendType === 'instant' 
                                                ? 'border-blue-600 bg-blue-50/20 text-blue-700' 
                                                : 'border-slate-100 dark:border-slate-700'
                                        }`}
                                    >
                                        <span className="material-symbols-outlined">bolt</span>
                                        <div className="text-left">
                                            <div className="font-bold text-sm">即时发送</div>
                                            <div className="text-[10px] opacity-70 italic font-medium">任务创建后立即执行</div>
                                        </div>
                                    </button>
                                    <button 
                                        onClick={() => setSendType('scheduled')}
                                        className={`flex-1 p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                                            sendType === 'scheduled' 
                                                ? 'border-blue-600 bg-blue-50/20 text-blue-700' 
                                                : 'border-slate-100 dark:border-slate-700'
                                        }`}
                                    >
                                        <span className="material-symbols-outlined">schedule</span>
                                        <div className="text-left">
                                            <div className="font-bold text-sm">定时发送</div>
                                            <div className="text-[10px] opacity-70 italic font-medium">指定未来时间批量下发</div>
                                        </div>
                                    </button>
                                </div>
                                {sendType === 'scheduled' && (
                                    <div className="mt-4 animate-in slide-in-from-top-2">
                                        <input type="datetime-local" className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900" />
                                    </div>
                                )}
                            </section>

                            <section>
                                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">执行策略</h4>
                                <div className="space-y-3">
                                    {[
                                        { id: 'optimal', label: '智能最优路径', desc: '根据历史点击行为自动分配最高概率渠道', icon: 'psychology' },
                                        { id: 'full', label: '全路径穿透', desc: '多渠道同时下发，确保最强提醒力度', icon: 'animation' },
                                        { id: 'cost', label: '成本均衡策略', desc: '优先触达免费或低成本渠道', icon: 'savings' }
                                    ].map(strategy => (
                                        <label key={strategy.id} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer group">
                                            <input 
                                                type="radio" 
                                                name="strategy" 
                                                checked={sendStrategy === strategy.id}
                                                onChange={() => setSendStrategy(strategy.id as any)}
                                                className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500" 
                                            />
                                            <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-500 transition-colors">{strategy.icon}</span>
                                            <div>
                                                <div className="text-sm font-bold">{strategy.label}</div>
                                                <div className="text-xs text-slate-500 mt-0.5">{strategy.desc}</div>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </section>
                        </div>

                        <div className="space-y-8 lg:border-l lg:border-slate-100 lg:dark:border-slate-700 lg:pl-12">
                            <section>
                                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">渠道具体参数</h4>
                                <div className="space-y-6">
                                    {channels.filter(c => c.enabled).length === 0 ? (
                                        <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 dark:border-slate-700 rounded-2xl">
                                             <span className="material-symbols-outlined text-slate-300 text-4xl mb-2">touch_app</span>
                                             <p className="text-sm text-slate-400">请先在上方选择分发渠道</p>
                                        </div>
                                    ) : (
                                        channels.filter(c => c.enabled).map(channel => (
                                            <div key={channel.type} className="animate-in fade-in slide-in-from-right-2">
                                                <h5 className="text-sm font-bold mb-3 flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-blue-500 text-sm">{channelIcons[channel.type]}</span>
                                                    {channelNames[channel.type]}
                                                </h5>
                                                {channel.type === 'sms' && (
                                                    <input 
                                                        type="text" 
                                                        placeholder="短信签名"
                                                        value={channel.params.signature || ''}
                                                        onChange={(e) => updateChannelConfig('sms', { signature: e.target.value })}
                                                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900" 
                                                    />
                                                )}
                                                {channel.type === 'email' && (
                                                    <input 
                                                        type="text" 
                                                        placeholder="邮件主题"
                                                        value={channel.params.subject || ''}
                                                        onChange={(e) => updateChannelConfig('email', { subject: e.target.value })}
                                                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900" 
                                                    />
                                                )}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </section>
                            
                            <div className="pt-10 flex flex-col gap-4">
                                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-800/30 rounded-xl flex items-start gap-3">
                                    <span className="material-symbols-outlined text-yellow-600 text-lg">warning</span>
                                    <p className="text-xs text-yellow-800 dark:text-yellow-400 leading-relaxed font-medium">
                                        一旦任务开始执行，将扣除对应渠道配额。短信与邮件链接有效期与问卷有效期一致。
                                    </p>
                                </div>
                                <button 
                                    onClick={handleCreateTask}
                                    disabled={isSubmitting || channels.filter(c => c.enabled).length === 0}
                                    className={`w-full py-4 rounded-xl font-bold shadow-xl transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                                        isSubmitting || channels.filter(c => c.enabled).length === 0
                                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/30'
                                    }`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="material-symbols-outlined animate-spin">sync</span>
                                            正在处理
                                        </>
                                    ) : (
                                        <>
                                            <span className="material-symbols-outlined">rocket_launch</span>
                                            执行分发任务
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChannelSelector;
