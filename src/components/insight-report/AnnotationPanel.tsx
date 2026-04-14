import React, { useState } from 'react';
import { 
  X, 
  Send, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  Filter,
  AtSign,
  Flag,
  MoreHorizontal,
  ThumbsUp,
  Reply
} from 'lucide-react';
import { Annotation, AnnotationStatus } from '@/types';
import { useInsightReportStore } from '@/stores/useInsightReportStore';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';

interface AnnotationPanelProps {
  reportId: string;
  annotations: Annotation[];
  onClose: () => void;
}

const AnnotationPanel: React.FC<AnnotationPanelProps> = ({ reportId, annotations, onClose }) => {
  const { addAnnotation, updateAnnotationStatus } = useInsightReportStore();
  const [newComment, setNewComment] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'resolved'>('all');

  const filteredAnnotations = annotations.filter(ann => {
    if (filter === 'all') return true;
    return ann.status === filter;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    await addAnnotation({
      reportId,
      content: newComment,
      position: { page: 1 }, // Default for now
      mentions: [],
    });
    setNewComment('');
  };

  return (
    <div className="w-96 bg-white border-l border-slate-200 shadow-2xl flex flex-col z-20 animate-in slide-in-from-right duration-300">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight">协同批注</h3>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} className="rounded-full w-8 h-8 p-0">
          <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-2 bg-white sticky top-0 z-10">
        <div className="flex gap-1">
          {['all', 'pending', 'resolved'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                filter === f 
                  ? "bg-slate-800 text-white shadow-sm" 
                  : "bg-slate-50 text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              )}
            >
              {f === 'all' ? '全部' : f === 'pending' ? '待处理' : '已解决'}
            </button>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="p-2 text-slate-400 hover:text-slate-600">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50/30">
        {filteredAnnotations.length > 0 ? (
          filteredAnnotations.map((ann) => (
            <div key={ann.id} className="space-y-3 group">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-white shadow-sm flex items-center justify-center text-xs font-bold text-indigo-600">
                  {ann.user?.name?.slice(0, 1) || 'U'}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-slate-800">{ann.user?.name || '匿名用户'}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{new Date(ann.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl shadow-sm border text-sm leading-relaxed",
                    ann.status === 'resolved' 
                      ? "bg-slate-50 border-slate-100 text-slate-400" 
                      : "bg-white border-slate-100 text-slate-600"
                  )}>
                    {ann.content}
                  </div>
                  
                  <div className="flex items-center gap-4 mt-2 px-1">
                    <button className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">
                      <Reply className="w-3 h-3" />
                      回复
                    </button>
                    <button className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">
                      <ThumbsUp className="w-3 h-3" />
                      赞同
                    </button>
                    {ann.status !== 'resolved' && (
                      <button 
                        onClick={() => updateAnnotationStatus(ann.id, 'resolved')}
                        className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-green-600 transition-colors uppercase tracking-widest ml-auto opacity-0 group-hover:opacity-100"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        标记解决
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-20">
            <MessageSquare className="w-12 h-12 mb-4 text-slate-300" />
            <p className="text-sm font-medium text-slate-500 italic">暂无相关批注</p>
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-slate-100 shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <form onSubmit={handleSubmit} className="relative group">
          <textarea
            className="w-full min-h-[100px] p-4 bg-slate-50 border border-slate-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all resize-none text-sm placeholder:text-slate-400"
            placeholder="输入您的批注... 使用 @ 提及成员"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button type="button" className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <AtSign className="w-4 h-4" />
            </button>
            <button 
              type="submit" 
              className={cn(
                "p-2 rounded-xl transition-all shadow-lg",
                newComment.trim() ? "bg-blue-600 text-white shadow-blue-200" : "bg-slate-200 text-white shadow-none opacity-50 cursor-not-allowed"
              )}
              disabled={!newComment.trim()}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
        <div className="flex items-center gap-3 mt-4 text-[10px] text-slate-400 font-bold uppercase tracking-[0.15em] pl-2">
          <Flag className="w-3 h-3" />
          快捷键: CMD + ENTER 发送
        </div>
      </div>
    </div>
  );
};

export default AnnotationPanel;
