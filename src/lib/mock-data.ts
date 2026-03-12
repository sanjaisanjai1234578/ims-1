import { StudentProfile, FacultyProfile, Course, User, MarkRecord } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Dr. Sarah Wilson', email: 'principal@uninexus.edu', role: 'PRINCIPAL' },
  { id: '2', name: 'Admin User', email: 'admin@uninexus.edu', role: 'ADMIN' },
  { id: '3', name: 'Prof. James Miller', email: 'james.m@uninexus.edu', role: 'FACULTY', department: 'Computer Science' },
  { id: '4', name: 'Alice Thompson', email: 'alice.t@uninexus.edu', role: 'STUDENT', department: 'Computer Science' },
];

export const MOCK_STUDENTS: StudentProfile[] = [
  { id: 's1', studentId: 'CS202301', name: 'Alice Thompson', email: 'alice.t@uninexus.edu', department: 'Computer Science', semester: 4, cgpa: 3.8, attendancePercentage: 92 },
  { id: 's2', studentId: 'CS202302', name: 'Bob Richards', email: 'bob.r@uninexus.edu', department: 'Computer Science', semester: 4, cgpa: 3.4, attendancePercentage: 85 },
];

export const MOCK_FACULTY: FacultyProfile[] = [
  { id: 'f1', facultyId: 'FAC001', name: 'Prof. James Miller', email: 'james.m@uninexus.edu', department: 'Computer Science', designation: 'Associate Professor', expertise: ['Data Structures', 'AI', 'Cloud Computing'] },
  { id: 'f2', facultyId: 'FAC002', name: 'Dr. Elena Vance', email: 'elena.v@uninexus.edu', department: 'Information Technology', designation: 'Professor', expertise: ['Cybersecurity', 'Discrete Math'] },
];

export const MOCK_COURSES: Course[] = [
  { id: 'c1', name: 'Data Structures', code: 'CS201', credits: 4, department: 'Computer Science' },
  { id: 'c2', name: 'Artificial Intelligence', code: 'CS305', credits: 3, department: 'Computer Science' },
  { id: 'c3', name: 'Cybersecurity Fundamentals', code: 'IT102', credits: 3, department: 'Information Technology' },
];

export const MOCK_MARKS: MarkRecord[] = [
  { id: 'm1', studentId: 's1', courseId: 'c1', marks: 88, maxMarks: 100, semester: 4 },
  { id: 'm2', studentId: 's1', courseId: 'c2', marks: 92, maxMarks: 100, semester: 4 },
];