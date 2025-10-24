import { semesterGrades, SemesterGrades, Grade } from '../data';

export default function GradesPage() {
  // Calculate CGPA
  const totalCredits = semesterGrades.reduce((sum, sem) => sum + sem.courses.reduce((s, course) => s + course.credits, 0), 0);
  const totalGradePoints = semesterGrades.reduce((sum, sem) => sum + sem.sgpa * sem.courses.reduce((s, course) => s + course.credits, 0), 0);
  const cgpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';

  return (
    <div className="space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent mb-2">
          Grades
        </h1>
        <p className="text-slate-600">View your academic performance across all semesters</p>
      </div>

      {/* CGPA Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-800 mb-1">Overall CGPA</h2>
            <p className="text-slate-600">Cumulative Grade Point Average</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-blue-600">{cgpa}</div>
            <div className="text-sm text-slate-500">Total Credits: {totalCredits}</div>
          </div>
        </div>
      </div>

      {/* Semester Grades */}
      <div className="space-y-4">
        {semesterGrades.map((semester, index) => (
          <div key={`${semester.semester}-${semester.year}`} className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-800">
                  {semester.semester} {semester.year}
                </h3>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">{semester.sgpa.toFixed(2)}</div>
                  <div className="text-sm text-slate-500">SGPA</div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Course</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Grade</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Credits</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {semester.courses.map((course) => (
                    <tr key={course.courseId} className="hover:bg-slate-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-slate-900">{course.courseCode}</div>
                          <div className="text-sm text-slate-500">{course.courseName}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          course.grade.startsWith('A') ? 'bg-green-100 text-green-800' :
                          course.grade.startsWith('B') ? 'bg-blue-100 text-blue-800' :
                          course.grade.startsWith('C') ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {course.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                        {course.credits}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
