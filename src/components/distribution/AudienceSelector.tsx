import React, { useState } from 'react';
import { useDistributionStore } from '@/stores/distributionStore';
import { AudienceCondition, ConditionGroup } from '@/types/distribution';
import AudiencePresets from './AudiencePresets';

const AudienceSelector: React.FC = () => {
    const { 
        activePackage, 
        updatePackageBaseInfo, 
        addConditionGroup, 
        removeConditionGroup,
        updateConditionGroup,
        addCondition,
        updateCondition,
        removeCondition,
        calculateScale,
        isEstimating
    } = useDistributionStore();

    const [showPresets, setShowPresets] = useState(false);

    if (!activePackage) return null;

    const handleCalculate = () => {
        calculateScale();
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">人群包圈选</h2>
                    <p className="text-slate-500 mt-1">基于多维度标签精准圈定目标人群</p>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setShowPresets(true)}
                        className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        使用预设人群
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors">
                        保存此人群包
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Left: Condition Builder */}
                <div className="lg:col-span-3 space-y-4">
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">人群包名称</label>
                        <input 
                            type="text" 
                            value={activePackage.name}
                            onChange={(e) => updatePackageBaseInfo({ name: e.target.value })}
                            className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900/50"
                            placeholder="例如：一线城市活跃用户"
                        />
                    </div>

                    <div className="space-y-4">
                        {activePackage.conditionGroups.map((group, gIdx) => (
                            <div key={group.id} className="relative group">
                                {gIdx > 0 && (
                                    <div className="flex items-center justify-center -my-2 relative z-10">
                                        <div className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                                            {activePackage.logicBetweenGroups}
                                        </div>
                                    </div>
                                )}
                                
                                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                                    <div className="p-5 border-b border-slate-50 dark:border-slate-700 flex items-center justify-between">
                                        <h3 className="font-bold flex items-center gap-2">
                                            <span className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 text-xs flex items-center justify-center">{String.fromCharCode(65 + gIdx)}</span>
                                            条件组 {String.fromCharCode(65 + gIdx)}
                                        </h3>
                                        <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-0.5">
                                            <button 
                                                onClick={() => updateConditionGroup(group.id, { logic: 'AND' })}
                                                className={`px-3 py-1 text-xs font-bold rounded shadow-sm transition-all ${group.logic === 'AND' ? 'bg-white dark:bg-slate-600' : 'text-slate-500'}`}
                                            >且 (AND)</button>
                                            <button 
                                                onClick={() => updateConditionGroup(group.id, { logic: 'OR' })}
                                                className={`px-3 py-1 text-xs font-bold rounded shadow-sm transition-all ${group.logic === 'OR' ? 'bg-white dark:bg-slate-600' : 'text-slate-500'}`}
                                            >或 (OR)</button>
                                        </div>
                                        <button 
                                            onClick={() => removeConditionGroup(group.id)}
                                            className="ml-4 p-2 text-slate-400 hover:text-red-500 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-lg">delete</span>
                                        </button>
                                    </div>
                                    
                                    <div className="p-5 space-y-4">
                                        {group.conditions.map((condition, cIdx) => (
                                            <div key={condition.id} className="flex gap-3 items-center">
                                                <select 
                                                    value={condition.field}
                                                    onChange={(e) => updateCondition(group.id, condition.id, { field: e.target.value })}
                                                    className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900/50 text-sm"
                                                >
                                                    <option value="age">基础属性 - 年龄</option>
                                                    <option value="gender">基础属性 - 性别</option>
                                                    <option value="city">基础属性 - 地域</option>
                                                    <option value="purchase_count">行为标签 - 购买次数</option>
                                                    <option value="last_active">行为标签 - 最近活跃时间</option>
                                                </select>
                                                <select 
                                                    value={condition.operator}
                                                    onChange={(e) => updateCondition(group.id, condition.id, { operator: e.target.value as any })}
                                                    className="w-28 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900/50 text-sm"
                                                >
                                                    <option value="equals">等于</option>
                                                    <option value="not_equals">不等于</option>
                                                    <option value="in_range">区间</option>
                                                    <option value="greater_than">大于</option>
                                                    <option value="less_than">小于</option>
                                                </select>
                                                <input 
                                                    type="text" 
                                                    value={condition.value}
                                                    onChange={(e) => updateCondition(group.id, condition.id, { value: e.target.value })}
                                                    className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900/50 text-sm" 
                                                />
                                                <button 
                                                    onClick={() => removeCondition(group.id, condition.id)}
                                                    className="p-2 text-slate-400 hover:text-red-500"
                                                >
                                                    <span className="material-symbols-outlined text-sm">remove_circle_outline</span>
                                                </button>
                                            </div>
                                        ))}
                                        <button 
                                            onClick={() => addCondition(group.id)}
                                            className="flex items-center gap-1 text-blue-600 text-sm font-medium hover:underline px-2 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-sm">add</span> 添加内层条件
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <button 
                        onClick={addConditionGroup}
                        className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50/10 transition-all flex items-center justify-center gap-2 font-medium"
                    >
                        <span className="material-symbols-outlined">add_circle</span> 添加条件组 (AND/OR 组合)
                    </button>
                </div>

                {/* Right: Scale Preview */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 sticky top-8 shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold">实时规模预览</h3>
                            <button 
                                onClick={handleCalculate}
                                disabled={isEstimating}
                                className={`flex items-center gap-2 text-sm font-medium ${isEstimating ? 'text-slate-400' : 'text-blue-600 hover:underline'}`}
                            >
                                <span className={`material-symbols-outlined text-sm ${isEstimating ? 'animate-spin' : ''}`}>sync</span>
                                {isEstimating ? '计算中...' : '重新计算'}
                            </button>
                        </div>
                        
                        <div className="space-y-8">
                            <div className="relative h-20 flex flex-col justify-end">
                                {isEstimating ? (
                                    <div className="animate-pulse space-y-2">
                                        <div className="h-10 bg-slate-100 dark:bg-slate-700 rounded-lg w-1/2"></div>
                                        <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded-lg w-1/3"></div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="text-4xl font-bold text-blue-600 mb-1">
                                            {activePackage.estimatedSize.toLocaleString()}
                                        </div>
                                        <div className="text-sm text-slate-500">预估覆盖人群规模 (人)</div>
                                    </>
                                )}
                            </div>
                            
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-medium">
                                    <span className="text-slate-500">占总体用户比例</span>
                                    <span className="text-blue-600">{((activePackage.estimatedSize / 1000000) * 100).toFixed(2)}%</span>
                                </div>
                                <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full bg-blue-600 rounded-full transition-all duration-1000" 
                                        style={{ width: `${(activePackage.estimatedSize / 1000000) * 100}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">数据覆盖周期</span>
                                    <span className="font-medium">{activePackage.coveragePeriod}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">计算状态</span>
                                    <span className="text-green-600 flex items-center gap-1">
                                        <span className={`w-2 h-2 rounded-full ${isEstimating ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
                                        {isEstimating ? '正在分析数据...' : '实时同步中'}
                                    </span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    此规模预估基于当前大数据平台的 T-1 用户画像快照。
                                    如果涉及到「最近N天」等动态标签，最终发送数将以任务启动时的实时全库扫描为准。
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showPresets && (
                <AudiencePresets onClose={() => setShowPresets(false)} />
            )}
        </div>
    );
};

export default AudienceSelector;
