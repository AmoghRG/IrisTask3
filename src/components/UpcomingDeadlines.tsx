import { Clock, FileText, BookOpen, ClipboardCheck } from 'lucide-react';
import { deadlines } from '../data';

const typeConfig = {
  assignment: { icon: FileText, color: 'text-orange-600', bg: 'bg-gradient-to-br from-orange-100 to-orange-50', ring: 'ring-orange-200' },
  quiz: { icon: ClipboardCheck, color: 'text-violet-600', bg: 'bg-gradient-to-br from-violet-100 to-violet-50', ring: 'ring-violet-200' },
  exam: { icon: BookOpen, color: 'text-red-600', bg: 'bg-gradient-to-br from-red-100 to-red-50', ring: 'ring-red-200' },
};

export default function UpcomingDeadlines() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 p-6 hover:shadow-xl transition-shadow duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-slate-800">Upcoming Deadlines</h2>
        <div className="px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
          {deadlines.length} tasks
        </div>
      </div>
      <div className="space-y-3">
        {deadlines.map((deadline, index) => {
          const config = typeConfig[deadline.type];
          const Icon = config.icon;

          return (
            <div
              key={deadline.id}
              className="flex items-start gap-3 p-4 bg-gradient-to-r from-slate-50 to-white hover:from-white hover:to-slate-50 rounded-xl transition-all duration-300 border border-slate-100 hover:border-slate-300 cursor-pointer group hover:shadow-md hover:-translate-y-0.5"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className={`w-11 h-11 ${config.bg} rounded-xl flex items-center justify-center flex-shrink-0 ring-2 ${config.ring} group-hover:scale-110 transition-transform duration-300`}>
                <Icon size={20} className={config.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm">
                  {deadline.courseCode} {deadline.title}
                </p>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <Clock size={13} className="text-slate-400" />
                  <p className="text-xs text-slate-500 font-medium">Due: {deadline.dueDate}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
