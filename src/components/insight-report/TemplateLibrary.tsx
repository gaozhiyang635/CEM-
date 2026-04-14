import React, { useState, useEffect } from 'react';
import { 
  Layout, 
  Search, 
  Eye, 
  Plus, 
  Star, 
  Clock, 
  Tag, 
  ChevronRight,
  Sparkles,
  BookOpen,
  Filter,
  MoreVertical
} from 'lucide-react';
import { useInsightReportStore } from '@/stores/useInsightReportStore';
import { ReportTemplate } from '@/types';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';

interface TemplateLibraryProps {
  onUseTemplate: (template: ReportTemplate) => void;
}

const TemplateLibrary: React.FC<TemplateLibraryProps> = ({ onUseTemplate }) => {
  const { templates, fetchTemplates, isLoading } = useInsightReportStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'all' | 'standard' | 'simple' | 'professional'>('all');

  useEffect(() => {
    fetchTemplates();
  }, [fetchTemplates]);

  const filteredTemplates = templates.filter(tpl => {
    const matchesSearch = tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tpl.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === 'all' || tpl.type === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 pb-20">
      {/* Hero Section */}
      <div className="relative rounded-[40px] overflow-hidden bg-slate-900 p-12 text-white">
        <div className="absolute top-0 right-0 p-20 opacity-10 rotate-12 pointer-events-none">
          <Sparkles className="w-64 h-64" />
        </div>
        <div className="relative z-10 max-w-2xl space-y-6">
          <Badge className="bg-blue-600/20 text-blue-400 border-blue-500/30 px-3 py-1 font-bold tracking-widest uppercase">知识管理</Badge>
          <h1 className="text-5xl font-black tracking-tight leading-tight">报告模板中心</h1>
          <p className="text-slate-400 text-lg font-medium leading-relaxed">
            标准化的洞察产出从高质量的模板开始。在这里您可以找到各行业的成熟分析架构，助力业务快速决策。
          </p>
          <div className="flex gap-4">
            <Button className="bg-white text-slate-900 px-8 py-6 rounded-2xl font-bold shadow-xl shadow-white/5 hover:scale-105 transition-all">
              创建自定义模板
            </Button>
            <Button variant="ghost" className="text-slate-400 font-bold hover:text-white transition-colors">
              管理已发布模板
            </Button>
          </div>
        </div>
      </div>

      {/* Categories & Search */}
      <div className="flex flex-col md:flex-row items-center gap-6 justify-between bg-white p-6 rounded-3xl border border-slate-200 shadow-sm sticky top-4 z-20">
        <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1">
          {[
            { id: 'all', name: '全部模板' },
            { id: 'standard', name: '标准版' },
            { id: 'simple', name: '敏捷版' },
            { id: 'professional', name: '专业研究' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id as any)}
              className={cn(
                "px-6 py-2 rounded-xl text-sm font-black transition-all",
                category === cat.id 
                  ? "bg-white text-slate-900 shadow-sm" 
                  : "text-slate-400 hover:text-slate-600"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 flex-1 max-w-md w-full">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="搜索模板名称、关键词或作者..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 bg-slate-50 border-none focus:ring-2 focus:ring-blue-500/20 rounded-2xl font-medium"
            />
          </div>
          <Button variant="outline" className="rounded-2xl border-slate-200">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-[400px] bg-white rounded-3xl border border-slate-100 animate-pulse shadow-sm" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((tpl) => (
            <div key={tpl.id} className="group relative">
              <Card className="rounded-[32px] overflow-hidden border-slate-100 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 flex flex-col h-full bg-white scale-[1]">
                <div className="h-56 bg-slate-200 relative overflow-hidden">
                  <img 
                    src={tpl.coverImage} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    alt={tpl.name} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <Button 
                      className="bg-white text-slate-900 font-black uppercase text-[10px] tracking-widest py-3 rounded-xl shadow-xl"
                      onClick={() => onUseTemplate(tpl)}
                    >
                      立即启用
                    </Button>
                  </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-slate-100 text-slate-500 border-none px-2 py-0.5 text-[9px] uppercase font-black tracking-widest">
                      {tpl.type}
                    </Badge>
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Star className="w-3 h-3 transition-colors group-hover:text-amber-400" />
                      <span className="text-[10px] font-bold">4.8</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-slate-800 tracking-tight group-hover:text-blue-600 transition-colors uppercase">
                      {tpl.name}
                    </h3>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed line-clamp-2">
                      {tpl.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600">SM</div>
                      <span className="text-[10px] font-bold text-slate-400">系统管理员</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        <span className="text-[10px] font-bold">{tpl.usageCount}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span className="text-[10px] font-bold">{new Date(tpl.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
          
          {/* Create Template Placeholder */}
          <button className="h-[430px] rounded-[32px] border-4 border-dashed border-slate-100 flex flex-col items-center justify-center p-12 text-center group hover:border-blue-200 hover:bg-blue-50/20 transition-all duration-500">
            <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-white group-hover:shadow-xl group-hover:shadow-blue-200/50">
              <Plus className="w-8 h-8 text-slate-300 group-hover:text-blue-600" />
            </div>
            <h3 className="text-lg font-black text-slate-400 group-hover:text-slate-800 transition-colors">定制新方案</h3>
            <p className="text-sm text-slate-300 mt-2 font-medium">满足特定业务逻辑的报告结构</p>
          </button>
        </div>
      )}
    </div>
  );
};

export default TemplateLibrary;
