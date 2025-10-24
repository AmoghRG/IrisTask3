import { LayoutDashboard, BookOpen, GraduationCap, CreditCard, User } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'grades', label: 'Grades', icon: GraduationCap },
    { id: 'fees', label: 'Fees', icon: CreditCard },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <aside className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white w-64 h-full flex flex-col fixed left-0 top-0 bottom-0 shadow-2xl lg:relative lg:h-screen">
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3 animate-fade-in">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/50 transform hover:scale-105 transition-transform duration-300">
            I
          </div>
          <div>
            <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              IRIS
            </span>
            <p className="text-xs text-slate-400 mt-0.5">Student Portal</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <li
                key={item.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/40 scale-105'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white hover:scale-102'
                  }`}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 animate-pulse" />
                  )}
                  <div className={`relative z-10 ${isActive ? 'animate-scale-in' : ''}`}>
                    <Icon size={20} />
                  </div>
                  <span className="font-medium relative z-10">{item.label}</span>
                  {isActive && (
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-white rounded-l-full" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl p-4 border border-slate-600/30">
          <p className="text-xs text-slate-400 mb-1">Need Help?</p>
          <p className="text-sm font-medium text-white">Contact Support</p>
        </div>
      </div>
    </aside>
  );
}
