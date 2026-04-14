import React, { useEffect, useState } from 'react';
import { mockApi } from '@/lib/mockApi';
import { AudiencePreset } from '@/types/distribution';
import { useDistributionStore } from '@/stores/distributionStore';

interface AudiencePresetsProps {
    onClose: () => void;
}

const AudiencePresets: React.FC<AudiencePresetsProps> = ({ onClose }) => {
    const [presets, setPresets] = useState<AudiencePreset[]>([]);
    const [loading, setLoading] = useState(true);
    const { updatePackageBaseInfo } = useDistributionStore();

    useEffect(() => {
        const fetchPresets = async () => {
            const data = await mockApi.distribution.listPresets();
            setPresets(data);
            setLoading(false);
        };
        fetchPresets();
    }, []);

    const handleSelect = (preset: AudiencePreset) => {
        updatePackageBaseInfo({
            name: preset.name,
            estimatedSize: preset.estimatedSize,
            // In a real app, we would also copy the conditions
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl relative flex flex-col max-h-[80vh]">
                <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-bold">选择预设人群</h3>
                        <p className="text-sm text-slate-500 mt-1">从系统推荐或自定义模版中快速应用人群圈选逻辑</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="flex-1 overflow-auto p-6">
                    {loading ? (
                        <div className="flex items-center justify-center h-40">
                            <span className="material-symbols-outlined animate-spin text-3xl text-blue-500">sync</span>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {presets.map(preset => (
                                <div 
                                    key={preset.id}
                                    onClick={() => handleSelect(preset)}
                                    className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group bg-slate-50/50 dark:bg-slate-900/50"
                                >
                                    <div className="flex justify-between mb-3">
                                        <h4 className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{preset.name}</h4>
                                        <span className="text-xs font-mono bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded">
                                            {preset.estimatedSize.toLocaleString()} 人
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
                                        {preset.description || '暂无描述信息'}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {preset.tags.map(tag => (
                                            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-slate-100 dark:border-slate-700 flex justify-end">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    >
                        取消
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AudiencePresets;
