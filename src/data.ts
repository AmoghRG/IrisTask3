export interface Course {
  id: string;
  code: string;
  name: string;
}

export interface Deadline {
  id: string;
  courseCode: string;
  title: string;
  dueDate: string;
  type: 'assignment' | 'quiz' | 'exam';
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
}

export interface Grade {
  courseId: string;
  courseCode: string;
  courseName: string;
  grade: string;
  gradePoint: number; // Out of 10
  credits: number;
  semester: string;
}

export interface SemesterGrades {
  semester: string;
  year: string;
  courses: Grade[];
  sgpa: number; // Out of 10
}

export interface Fee {
  id: string;
  description: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface UserProfile {
  name: string;
  email: string;
  studentId: string;
  branch: string;
  year: string;
  section: string;
  enrollmentYear: string;
}

export const courses: Course[] = [
  { id: '1', code: 'CS101', name: 'Intro to Computer Science' },
  { id: '2', code: 'MA110', name: 'Calculus I' },
  { id: '3', code: 'P101', name: 'Physics Lab' },
  { id: '4', code: 'EN102', name: 'English Composition' },
];

export const deadlines: Deadline[] = [
  {
    id: '1',
    courseCode: 'CS101',
    title: 'Assignment 2',
    dueDate: 'Tomorrow',
    type: 'assignment',
  },
  {
    id: '2',
    courseCode: 'MA110',
    title: 'Quiz 1',
    dueDate: '2 days',
    type: 'quiz',
  },
  {
    id: '3',
    courseCode: 'P101',
    title: 'Lab Report 3',
    dueDate: '4 days',
    type: 'assignment',
  },
  {
    id: '4',
    courseCode: 'EN102',
    title: 'Essay Draft',
    dueDate: '1 week',
    type: 'assignment',
  },
];

export const announcements: Announcement[] = [
  {
    id: '1',
    title: 'Holiday Declared - Campus Closed',
    date: '2 hours ago',
  },
  {
    id: '2',
    title: 'Fee Payment Deadline Extended',
    date: '1 day ago',
  },
  {
    id: '3',
    title: 'Library Hours Update',
    date: '2 days ago',
  },
  {
    id: '4',
    title: 'Career Fair Registration Open',
    date: '3 days ago',
  },
  {
    id: '5',
    title: 'Mid-term Schedule Released',
    date: '5 days ago',
  },
];

export const quickActions: QuickAction[] = [
  { id: '1', label: 'Pay Fees', icon: 'CreditCard' },
  { id: '2', label: 'View Timetable', icon: 'Calendar' },
  { id: '3', label: 'Check Grades', icon: 'GraduationCap' },
  { id: '4', label: 'Contact Advisor', icon: 'MessageSquare' },
];

export const semesterGrades: SemesterGrades[] = [
  {
    semester: 'Fall',
    year: '2022',
    courses: [
      { courseId: '1', courseCode: 'CS101', courseName: 'Intro to Computer Science', grade: 'A', gradePoint: 9.0, credits: 3, semester: 'Fall 2022' },
      { courseId: '2', courseCode: 'MA110', courseName: 'Calculus I', grade: 'B+', gradePoint: 8.5, credits: 4, semester: 'Fall 2022' },
      { courseId: '3', courseCode: 'P101', courseName: 'Physics Lab', grade: 'A-', gradePoint: 8.5, credits: 2, semester: 'Fall 2022' },
    ],
    sgpa: 8.67,
  },
  {
    semester: 'Spring',
    year: '2023',
    courses: [
      { courseId: '4', courseCode: 'EN102', courseName: 'English Composition', grade: 'A', gradePoint: 9.0, credits: 3, semester: 'Spring 2023' },
      { courseId: '5', courseCode: 'CS201', courseName: 'Data Structures', grade: 'B', gradePoint: 7.5, credits: 4, semester: 'Spring 2023' },
      { courseId: '6', courseCode: 'MA210', courseName: 'Calculus II', grade: 'A-', gradePoint: 8.5, credits: 4, semester: 'Spring 2023' },
    ],
    sgpa: 8.17,
  },
  {
    semester: 'Fall',
    year: '2023',
    courses: [
      { courseId: '7', courseCode: 'CS301', courseName: 'Algorithms', grade: 'A', gradePoint: 9.0, credits: 3, semester: 'Fall 2023' },
      { courseId: '8', courseCode: 'P201', courseName: 'Advanced Physics', grade: 'B+', gradePoint: 8.5, credits: 3, semester: 'Fall 2023' },
      { courseId: '9', courseCode: 'MA310', courseName: 'Linear Algebra', grade: 'A-', gradePoint: 8.5, credits: 3, semester: 'Fall 2023' },
    ],
    sgpa: 8.67,
  },
  {
    semester: 'Spring',
    year: '2024',
    courses: [
      { courseId: '10', courseCode: 'CS401', courseName: 'Operating Systems', grade: 'A', gradePoint: 9.0, credits: 4, semester: 'Spring 2024' },
      { courseId: '11', courseCode: 'SE201', courseName: 'Software Engineering', grade: 'B', gradePoint: 7.5, credits: 3, semester: 'Spring 2024' },
    ],
    sgpa: 8.36,
  },
];

export const fees: Fee[] = [
  {
    id: '1',
    description: 'Tuition Fee - Semester 1',
    amount: 50000,
    dueDate: '2023-08-15',
    status: 'paid',
  },
  {
    id: '2',
    description: 'Tuition Fee - Semester 2',
    amount: 50000,
    dueDate: '2024-01-15',
    status: 'paid',
  },
  {
    id: '3',
    description: 'Tuition Fee - Semester 3',
    amount: 50000,
    dueDate: '2024-08-15',
    status: 'pending',
  },
  {
    id: '4',
    description: 'Hostel Fee - Semester 3',
    amount: 25000,
    dueDate: '2024-08-15',
    status: 'pending',
  },
  {
    id: '5',
    description: 'Examination Fee',
    amount: 2000,
    dueDate: '2024-07-01',
    status: 'overdue',
  },
];

export const userProfile: UserProfile = {
  name: 'John Doe',
  email: 'john.doe@university.edu',
  studentId: '2021CS001',
  branch: 'Computer Science',
  year: '3rd Year',
  section: 'A',
  enrollmentYear: '2021',
};
