import { CreditCard, Calendar, GraduationCap, MessageSquare, LucideIcon } from 'lucide-react';
import { quickActions } from '../data';

const iconMap: Record<string, LucideIcon> = {
  CreditCard,
  Calendar,
  GraduationCap,
  MessageSquare,
};

export default function QuickActions() {
  const gradients = [
    'from-blue-500 to-cyan-500',
    'from-emerald-500 to-teal-500',
    'from-orange-500 to-amber-500',
    'from-pink-500 to-rose-500',
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 p-6 hover:shadow-xl transition-shadow duration-300 animate-slide-up">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-slate-800">Quick Actions</h2>
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
      </div>
      <div className="space-y-3">
        {quickActions.map((action, index) => {
          const Icon = iconMap[action.icon];
          const gradient = gradients[index % gradients.length];
          return (
            <button
              key={action.id}
              className="w-full flex items-center gap-4 px-4 py-4 bg-gradient-to-r hover:from-slate-50 hover:to-white border border-slate-200 hover:border-blue-300 rounded-xl transition-all duration-300 group hover:shadow-md hover:scale-102 hover:-translate-y-0.5"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                <Icon size={20} className="text-white" />
              </div>
              <span className="font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                {action.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
