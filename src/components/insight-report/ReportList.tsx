import React, { useEffect, useState } from 'react';
import { 
  FileText, 
  Search, 
  Plus, 
  MoreVertical, 
  Eye, 
  Share2, 
  Clock, 
  BarChart2, 
  Trash2,
  FileDown
} from 'lucide-react';
import { useInsightReportStore } from '@/stores/useInsightReportStore';
import { InsightReport } from '@/types';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';

interface ReportListProps {
  onSelect: (report: InsightReport) => void;
  onCreate: () => void;
}

const ReportList: React.FC<ReportListProps> = ({ onSelect, onCreate }) => {
  const { reports, fetchReports, isLoading } = useInsightReportStore();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const filteredReports = reports.filter(report => 
    report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-700 border-green-200';
      case 'draft': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'generating': return 'bg-blue-100 text-blue-700 border-blue-200 animate-pulse';
      case 'generation_failed': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'published': return '已发布';
      case 'draft': return '草稿';
      case 'generating': return '生成中';
      case 'generation_failed': return '生成失败';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-800">洞察报告</h2>
        <Button onClick={onCreate} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          新建报告
        </Button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="搜索报告标题或标签..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>排序:</span>
          <select className="bg-transparent font-medium text-slate-700 focus:outline-none cursor-pointer">
            <option>最后修改</option>
            <option>创建时间</option>
            <option>访问量</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-slate-100 animate-pulse rounded-2xl border border-slate-200" />
          ))}
        </div>
      ) : filteredReports.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <Card 
              key={report.id} 
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-slate-200 hover:border-blue-300 overflow-hidden flex flex-col"
              onClick={() => onSelect(report)}
            >
              <div className="p-5 flex-1 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <FileText className="w-5 h-5" />
                  </div>
                  <Badge className={cn("px-2 py-0.5 text-xs font-medium border", getStatusColor(report.status))}>
                    {getStatusLabel(report.status)}
                  </Badge>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {report.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mt-1 min-h-[40px]">
                    {report.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {report.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium italic">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-5 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {report.viewCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <Share2 className="w-3.5 h-3.5" />
                    {report.shareCount}
                  </span>
                </div>
                <div className="flex items-center text-xs text-slate-400">
                  <Clock className="w-3.5 h-3.5 mr-1" />
                  {new Date(report.updatedAt).toLocaleDateString()}
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-20 flex flex-col items-center justify-center text-center border-2 border-dashed border-slate-200">
          <div className="p-6 bg-slate-50 rounded-full mb-4">
            <FileText className="w-12 h-12 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800">暂无报告</h3>
          <p className="text-slate-500 mt-2 max-w-xs">
            您还没有创建任何洞察报告，点击右上角按钮开始创建。
          </p>
          <Button onClick={onCreate} variant="outline" className="mt-6">
            创建第一份报告
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReportList;
