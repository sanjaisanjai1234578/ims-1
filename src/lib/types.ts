export type UserRole = 
  | 'PRINCIPAL' 
  | 'VICE_PRINCIPAL' 
  | 'ADMIN' 
  | 'HOD' 
  | 'COE' 
  | 'FACULTY' 
  | 'STUDENT' 
  | 'MENTOR' 
  | 'CLASS_IN_CHARGE' 
  | 'RESEARCH_COORDINATOR' 
  | 'CENTRE_COORDINATOR';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  avatarUrl?: string;
}

export interface StudentProfile {
  id: string;
  studentId: string;
  name: string;
  email: string;
  department: string;
  semester: number;
  cgpa: number;
  attendancePercentage: number;
}

export interface FacultyProfile {
  id: string;
  facultyId: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  expertise: string[];
}

export interface Course {
  id: string;
  name: string;
  code: string;
  credits: number;
  department: string;
}

export interface MarkRecord {
  id: string;
  studentId: string;
  courseId: string;
  marks: number;
  maxMarks: number;
  semester: number;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
  studentId: string;
  courseId: string;
}