import { Bell, Clock } from 'lucide-react';
import { announcements } from '../data';

export default function Announcements() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 p-6 hover:shadow-xl transition-shadow duration-300 animate-slide-up" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-slate-800">Announcements</h2>
        <div className="relative">
          <Bell size={20} className="text-amber-600" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        </div>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
        {announcements.map((announcement, index) => (
          <div
            key={announcement.id}
            className="flex items-start gap-3 p-4 bg-gradient-to-r from-amber-50/50 to-white hover:from-amber-50 hover:to-amber-50/50 rounded-xl transition-all duration-300 border border-amber-100 hover:border-amber-300 cursor-pointer group hover:shadow-md hover:-translate-y-0.5"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="w-11 h-11 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:shadow-lg ring-2 ring-amber-200 group-hover:scale-110 transition-all duration-300">
              <Bell size={20} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-800 text-sm leading-relaxed">{announcement.title}</p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <Clock size={13} className="text-slate-400" />
                <p className="text-xs text-slate-500 font-medium">{announcement.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
