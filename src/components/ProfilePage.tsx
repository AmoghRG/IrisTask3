import { userProfile } from '../data';
import { User, Mail, GraduationCap, Calendar, BookOpen, Hash } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent mb-2">
          Profile
        </h1>
        <p className="text-slate-600">Your personal and academic information</p>
      </div>

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {userProfile.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-1">{userProfile.name}</h2>
            <p className="text-slate-600 text-lg">{userProfile.studentId}</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-green-700 font-medium">Active Student</span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <User size={20} />
            Personal Information
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <p className="text-slate-900">{userProfile.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Hash size={16} className="text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Student ID</p>
                <p className="text-slate-900">{userProfile.studentId}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar size={16} className="text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Enrollment Year</p>
                <p className="text-slate-900">{userProfile.enrollmentYear}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <GraduationCap size={20} />
            Academic Information
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BookOpen size={16} className="text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Branch</p>
                <p className="text-slate-900">{userProfile.branch}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <GraduationCap size={16} className="text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Year</p>
                <p className="text-slate-900">{userProfile.year}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Hash size={16} className="text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Section</p>
                <p className="text-slate-900">{userProfile.section}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
