// Core Types
export type UserRole = 'school_owner' | 'teacher' | 'admin' | 'super_admin' | 'guest';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  schoolId?: string;
  createdAt?: string;
  updatedAt?: string;
  firstName?: string;
  lastName?: string;
}

export interface School {
  id: string;
  name: string;
  ownerId: string;
  subscriptionPlan: SubscriptionPlan;
  createdAt: string;
  updatedAt: string;
  email?: string;
  phone?: string;
  address?: string;
  timezone?: string;
}

export interface Teacher {
  id: string;
  userId?: string;
  schoolId: string;
  name: string;
  email: string;
  status: 'active' | 'pending' | 'inactive';
  invitedAt: string;
  joinedAt?: string;
  phone?: string;
  bio?: string;
  firstName?: string;
  lastName?: string;
}

export interface Student {
  id: string;
  schoolId: string;
  classId: string;
  name: string;
  email?: string;
  studentNumber: string;
  grade: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt?: string;
  firstName?: string;
  lastName?: string;
  parentEmail?: string;
  parentPhone?: string;
}

export interface Class {
  id: string;
  schoolId: string;
  name: string;
  grade: string;
  teacherId?: string;
  studentCount: number;
  createdAt: string;
  students: Student[];
  schedule: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  markedBy: string;
  markedAt: string;
  notes?: string;
}

export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';

export interface Subscription {
  id: string;
  schoolId: string;
  plan: SubscriptionPlan;
  status: 'active' | 'cancelled' | 'expired';
  startDate: string;
  endDate?: string;
  limits: {
    students: number;
    teachers: number;
    classes: number;
    analytics: boolean;
  };
}

export interface AnalyticsData {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  attendanceToday: {
    present: number;
    absent: number;
    total: number;
    percentage: number;
  };
  weeklyTrend: Array<{
    date: string;
    present: number;
    absent: number;
  }>;
  classPerfomance: Array<{
    className: string;
    attendanceRate: number;
  }>;
}

export interface GlobalAnalyticsData {
  totalSchools: number;
  totalUsers: number;
  activeSubscriptions: number;
  monthlyRevenue: number;
  schoolsGrowth: Array<{
    name: string;
    schools: number;
  }>;
  revenueGrowth: Array<{
    name: string;
    revenue: number;
  }>;
  subscriptionDistribution: Array<{
    name: string;
    value: number;
  }>;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Form Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  schoolName?: string;
  role: "school_owner" | "guest";
}

export interface InviteTeacherData {
  email: string;
  name: string;
  phone?: string;
  bio?: string;
}

export interface CreateStudentData {
  name: string;
  email?: string;
  studentNumber: string;
  grade: string;
  classId: string;
}

export interface CreateClassData {
  name: string;
  grade: string;
  teacherId?: string;
}

export interface MarkAttendanceData {
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  notes?: string;
}
