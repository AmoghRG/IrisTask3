import { BookOpen } from 'lucide-react';
import { courses } from '../data';

export default function MyCourses() {
  const courseColors = [
    { gradient: 'from-blue-500 to-cyan-500', ring: 'ring-blue-200' },
    { gradient: 'from-emerald-500 to-teal-500', ring: 'ring-emerald-200' },
    { gradient: 'from-violet-500 to-purple-500', ring: 'ring-violet-200' },
    { gradient: 'from-amber-500 to-orange-500', ring: 'ring-amber-200' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 p-6 hover:shadow-xl transition-shadow duration-300 animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-slate-800">My Courses</h2>
        <div className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">
          {courses.length} active
        </div>
      </div>
      <div className="space-y-3">
        {courses.map((course, index) => {
          const colors = courseColors[index % courseColors.length];
          return (
            <div
              key={course.id}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-50 to-white hover:from-white hover:to-slate-50 rounded-xl transition-all duration-300 border border-slate-100 hover:border-slate-300 cursor-pointer group hover:shadow-md hover:-translate-y-0.5"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${colors.gradient} rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:shadow-lg ring-2 ${colors.ring} group-hover:scale-110 transition-all duration-300`}>
                <BookOpen size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-800 text-sm">{course.code}</p>
                <p className="text-xs text-slate-600 truncate mt-0.5">{course.name}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
