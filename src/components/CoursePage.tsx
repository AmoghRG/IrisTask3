import { BookOpen, Users, Clock, Star } from 'lucide-react';
import { courses } from '../data';

export default function CoursePage() {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent">My Courses</h1>
        <p className="text-slate-600 text-lg mt-2">Manage and view your enrolled courses</p>
      </div>

      <div className="mb-8 bg-white rounded-2xl shadow-lg border border-slate-200/50 p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Course Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
            <div className="text-3xl font-bold text-blue-600 mb-1">{courses.length}</div>
            <div className="text-sm text-slate-600">Total Courses</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
            <div className="text-3xl font-bold text-emerald-600 mb-1">12</div>
            <div className="text-sm text-slate-600">Assignments</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl">
            <div className="text-3xl font-bold text-orange-600 mb-1">8</div>
            <div className="text-sm text-slate-600">Quizzes</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl">
            <div className="text-3xl font-bold text-pink-600 mb-1">A-</div>
            <div className="text-sm text-slate-600">Average Grade</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <div
            key={course.id}
            className="bg-white rounded-2xl shadow-lg border border-slate-200/50 p-6 hover:shadow-xl transition-all duration-300 hover:scale-102 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen size={24} className="text-white" />
              </div>
              <div className="flex items-center gap-1">
                <Star size={16} className="text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-slate-600">4.8</span>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-bold text-slate-800 mb-1">{course.name}</h3>
              <p className="text-slate-500 font-medium">{course.code}</p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Users size={16} />
                <span>45 students</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Clock size={16} />
                <span>3 hours/week</span>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold py-3 px-4 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-102">
              View Course
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
