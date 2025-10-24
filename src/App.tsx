import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import QuickActions from './components/QuickActions';
import UpcomingDeadlines from './components/UpcomingDeadlines';
import MyCourses from './components/MyCourses';
import Announcements from './components/Announcements';
import CoursePage from './components/CoursePage';
import GradesPage from './components/GradesPage';
import FeesPage from './components/FeesPage';
import ProfilePage from './components/ProfilePage';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 lg:flex">
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 z-50 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 rounded-lg flex items-center justify-center font-bold shadow-lg shadow-blue-500/50">
            I
          </div>
          <span className="text-xl font-bold">IRIS</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 hover:bg-slate-800 rounded-lg transition-all duration-300 hover:scale-110"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className={`lg:block lg:relative z-40 lg:flex-shrink-0 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <Sidebar activeSection={activeSection} onNavigate={(section) => {
          setActiveSection(section);
          setSidebarOpen(false);
        }} />
      </div>

      <div className="flex-1 h-full pt-20 lg:pt-0 overflow-auto">
        <div className="p-6 lg:p-8">
          {activeSection === 'dashboard' && (
            <>
              <div className="mb-8 animate-fade-in">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent">Dashboard</h1>
                  <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    Online
                  </div>
                </div>
                <p className="text-slate-600 text-lg mt-2">Welcome back to IRIS Student Portal</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                <div className="space-y-6">
                  <QuickActions />
                  <MyCourses />
                </div>

                <div className="space-y-6">
                  <UpcomingDeadlines />
                  <Announcements />
                </div>
              </div>
            </>
          )}

          {activeSection === 'courses' && <CoursePage />}
          {activeSection === 'grades' && <GradesPage />}
          {activeSection === 'fees' && <FeesPage />}
          {activeSection === 'profile' && <ProfilePage />}
        </div>
      </div>
    </div>
  );
}

export default App;
