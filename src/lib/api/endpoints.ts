import { api } from './fetcher';
import type {
  User,
  School,
  Teacher,
  Student,
  Class,
  AttendanceRecord,
  Subscription,
  AnalyticsData,
  LoginCredentials,
  RegisterData,
  InviteTeacherData,
  CreateStudentData,
  CreateClassData,
  MarkAttendanceData,
  PaginatedResponse,
} from '@/types';

// Auth endpoints
export const authApi = {
  login: (credentials: LoginCredentials) =>
    api.post<{ token: string; user: User }>('/auth/login', credentials),

  register: (data: RegisterData) =>
    api.post<{ token: string; user: User }>('/auth/register', data),

  forgotPassword: (email: string) =>
    api.post('/auth/forgot-password', { email }),

  resetPassword: (token: string, password: string) =>
    api.post('/auth/reset-password', { token, password }),

  acceptInvite: (token: string, password: string) =>
    api.post<{ token: string; user: User }>('/auth/accept-invite', { token, password }),

  me: () => api.get<User>('/auth/me'),

  logout: () => api.post('/auth/logout'),
};

// School endpoints
export const schoolApi = {
  getSchool: (id: string) => api.get<School>(`/schools/${id}`),

  updateSchool: (id: string, data: Partial<School>) =>
    api.put<School>(`/schools/${id}`, data),

  listSchools: (params?: { page?: number; pageSize?: number }) =>
    api.get<PaginatedResponse<School>>('/schools', params as any),
};

// Teacher endpoints
export const teacherApi = {
  listTeachers: (schoolId: string) =>
    api.get<Teacher[]>(`/schools/${schoolId}/teachers`),

  getTeacher: (id: string) => api.get<Teacher>(`/teachers/${id}`),

  inviteTeacher: (data: InviteTeacherData) =>
    api.post<Teacher>(`/teachers/invite`, data),

  removeTeacher: (id: string) => api.delete(`/teachers/${id}`),

  updateTeacher: (id: string, data: Partial<Teacher>) =>
    api.put<Teacher>(`/teachers/${id}`, data),
};

// Student endpoints
export const studentApi = {
  listStudents: (schoolId: string, params?: { classId?: string; grade?: string }) =>
    api.get<Student[]>(`/schools/${schoolId}/students`, params as any),

  getStudent: (id: string) => api.get<Student>(`/students/${id}`),

  createStudent: (schoolId: string, data: CreateStudentData) =>
    api.post<Student>(`/schools/${schoolId}/students`, data),

  updateStudent: (id: string, data: Partial<Student>) =>
    api.put<Student>(`/students/${id}`, data),

  deleteStudent: (id: string) => api.delete(`/students/${id}`),

  bulkUpload: (schoolId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return fetch(`/schools/${schoolId}/students/bulk`, {
      method: 'POST',
      body: formData,
    });
  },
};

// Class endpoints
export const classApi = {
  listClasses: (schoolId: string) =>
    api.get<Class[]>(`/schools/${schoolId}/classes`),

  getClass: (id: string) => api.get<Class>(`/classes/${id}`),

  createClass: (schoolId: string, data: CreateClassData) =>
    api.post<Class>(`/schools/${schoolId}/classes`, data),

  updateClass: (id: string, data: Partial<Class>) =>
    api.put<Class>(`/classes/${id}`, data),

  deleteClass: (id: string) => api.delete(`/classes/${id}`),

  getClassStudents: (id: string) => api.get<Student[]>(`/classes/${id}/students`),
};

// Attendance endpoints
export const attendanceApi = {
  markAttendance: (data: MarkAttendanceData) =>
    api.post<AttendanceRecord>('/attendance', data),

  bulkMarkAttendance: (records: MarkAttendanceData[]) =>
    api.post<AttendanceRecord[]>('/attendance/bulk', { records }),

  getAttendance: (params: {
    schoolId: string;
    classId?: string;
    studentId?: string;
    startDate?: string;
    endDate?: string;
  }) => api.get<AttendanceRecord[]>('/attendance', params as any),

  updateAttendance: (id: string, data: Partial<AttendanceRecord>) =>
    api.put<AttendanceRecord>(`/attendance/${id}`, data),
};

// Analytics endpoints
export const analyticsApi = {
  getOverview: (schoolId: string) =>
    api.get<AnalyticsData>(`/analytics/${schoolId}/overview`),

  getClassAnalytics: (classId: string, params?: { startDate?: string; endDate?: string }) =>
    api.get(`/analytics/classes/${classId}`, params as any),

  getStudentAnalytics: (studentId: string, params?: { startDate?: string; endDate?: string }) =>
    api.get(`/analytics/students/${studentId}`, params as any),

  getGlobalStats: () => api.get<any>('/analytics/global'),
};

// Subscription endpoints
export const subscriptionApi = {
  getSubscription: (schoolId: string) =>
    api.get<Subscription>(`/subscriptions/${schoolId}`),

  updateSubscription: (schoolId: string, plan: string) =>
    api.post<Subscription>(`/subscriptions/${schoolId}/upgrade`, { plan }),

  cancelSubscription: (schoolId: string) =>
    api.post(`/subscriptions/${schoolId}/cancel`),

  createCheckoutSession: (schoolId: string, plan: string) =>
    api.post<{ url: string }>(`/subscriptions/${schoolId}/checkout`, { plan }),
};
