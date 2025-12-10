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
  UserRole,
  GlobalAnalyticsData,
} from '@/types';

type ApiUserResponse = {
  id: string;
  email: string;
  role?: UserRole;
  schoolId?: string;
  first_name?: string;
  last_name?: string;
  created_at?: string;
  updated_at?: string;
};

type ApiTeacherResponse = {
  id: string;
  firstName?: string;
  lastName?: string;
  email: string;
  schoolId?: string;
  createdAt?: string;
  phone?: string;
};

type ApiStudentResponse = {
  id: string;
  firstName?: string;
  lastName?: string;
  classId: string;
  schoolId: string;
  parentEmail?: string;
  parentPhone?: string;
  createdAt?: string;
  updatedAt?: string;
};

type ApiClassResponse = {
  id: string;
  name: string;
  schoolId?: string;
  teacherId?: string;
  createdAt?: string;
  updatedAt?: string;
};

type ApiAttendanceResponse = {
  id: string;
  studentId: string;
  classId: string;
  schoolId?: string;
  teacherId?: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  note?: string;
  createdAt?: string;
  updatedAt?: string;
};

const currentIso = () => new Date().toISOString();

const formatName = (
  first?: string | null,
  last?: string | null,
  fallback?: string
) => {
  const parts = [first, last].filter((part) => !!part?.trim()) as string[];
  if (parts.length === 0) {
    return fallback || 'Unknown';
  }
  return parts.join(' ').trim();
};

const splitFullName = (fullName?: string) => {
  if (!fullName?.trim()) {
    return { firstName: 'Unknown', lastName: '' };
  }
  const segments = fullName.trim().split(/\s+/);
  const firstName = segments.shift() || fullName;
  const lastName = segments.join(' ');
  return { firstName, lastName };
};

const mapUser = (payload: ApiUserResponse, fallback?: Partial<User>): User => ({
  id: payload.id,
  email: payload.email,
  role: payload.role ?? (fallback?.role ?? 'school_owner'),
  schoolId: payload.schoolId ?? fallback?.schoolId,
  firstName: payload.first_name ?? fallback?.firstName,
  lastName: payload.last_name ?? fallback?.lastName,
  name: formatName(
    payload.first_name,
    payload.last_name,
    fallback?.name ?? payload.email
  ),
  createdAt: payload.created_at ?? fallback?.createdAt ?? currentIso(),
  updatedAt: payload.updated_at ?? fallback?.updatedAt,
});

const mapTeacher = (payload: ApiTeacherResponse): Teacher => ({
  id: payload.id,
  userId: payload.id,
  schoolId: payload.schoolId ?? '',
  firstName: payload.firstName,
  lastName: payload.lastName,
  name: formatName(payload.firstName, payload.lastName, payload.email),
  email: payload.email,
  status: 'active',
  invitedAt: payload.createdAt ?? currentIso(),
  phone: payload.phone,
});

const mapStudent = (payload: ApiStudentResponse): Student => ({
  id: payload.id,
  schoolId: payload.schoolId,
  classId: payload.classId,
  firstName: payload.firstName,
  lastName: payload.lastName,
  name: formatName(payload.firstName, payload.lastName, 'Student'),
  email: payload.parentEmail,
  parentEmail: payload.parentEmail,
  parentPhone: payload.parentPhone,
  studentNumber: payload.id.slice(0, 8).toUpperCase(),
  grade: 'N/A',
  status: 'active',
  createdAt: payload.createdAt ?? currentIso(),
  updatedAt: payload.updatedAt,
});

const mapClass = (payload: ApiClassResponse): Class => ({
  id: payload.id,
  schoolId: payload.schoolId ?? '',
  name: payload.name,
  grade: '',
  teacherId: payload.teacherId,
  studentCount: 0,
  createdAt: payload.createdAt ?? currentIso(),
  students: [],
  schedule: 'Not set',
});

const mapAttendance = (payload: ApiAttendanceResponse): AttendanceRecord => ({
  id: payload.id,
  studentId: payload.studentId,
  classId: payload.classId,
  date: payload.date,
  status: payload.status,
  markedBy: payload.teacherId ?? 'system',
  markedAt: payload.createdAt ?? payload.date,
  notes: payload.note,
});

const fetchProfile = async (token?: string) => {
  const response = await api.get<{ user: ApiUserResponse }>('/api/users/profile', token ? { token } : undefined);
  return mapUser(response.user);
};

// Auth endpoints
export const authApi = {
  login: async (credentials: LoginCredentials) => {
    const { token } = await api.post<{ token: string }>('/api/users/sign-in', credentials);
    const user = await fetchProfile(token);
    return { token, user };
  },

  register: async (data: RegisterData) => {
    const { firstName, lastName } = splitFullName(data.name);

    if (data.role === 'school_owner') {
      await api.post<{ id: string }>('/api/users/register-school-owner', {
        email: data.email,
        password: data.password,
        firstName,
        lastName,
        schoolName: data.schoolName ?? 'My School',
      });
    } else {
      // For guest registration, we'll assume there's an endpoint or we register as school_owner but with guest role
      // Since the API might not support guest registration yet, we'll register as school_owner for now
      // and handle role assignment on the frontend
      await api.post<{ id: string }>('/api/users/register-school-owner', {
        email: data.email,
        password: data.password,
        firstName,
        lastName,
        schoolName: data.schoolName ?? 'My School',
      });
    }

    return authApi.login({ email: data.email, password: data.password });
  },

  forgotPassword: (email: string) =>
    api.post('/api/users/forgot-password', { email }),

  resetPassword: (token: string, password: string) =>
    api.post('/api/users/reset-password', { token, password }),

  acceptInvite: (token: string, password: string) =>
    api.post<{ token: string }>('/api/teachers/accept-invite', { token, password }),

  me: () => fetchProfile(),

  logout: () => Promise.resolve(),
};

// School endpoints
export const schoolApi = {
  getSchool: (id: string) => api.get<School>(`/api/schools/${id}`),

  updateSchool: (id: string, data: Partial<School>) =>
    api.patch<School>(`/api/schools/${id}`, data),

  listSchools: (params?: { page?: number; pageSize?: number }) =>
    api.get<PaginatedResponse<School>>('/api/schools', {
      query: {
        page: params?.page,
        pageSize: params?.pageSize,
      },
    }),

  createSchool: (data: { name: string; address?: string; phone?: string; email?: string }) =>
    api.post<School>('/api/schools', data),
};

// Teacher endpoints
export const teacherApi = {
  listTeachers: async (_schoolId?: string) => {
    const response = await api.get<{ teachers: ApiTeacherResponse[] }>('/api/teachers');
    return response.teachers?.map(mapTeacher) ?? [];
  },

  inviteTeacher: async (data: InviteTeacherData) => {
    const { firstName, lastName } = splitFullName(data.name);
    await api.post('/api/teachers/invite', {
      email: data.email,
      firstName,
      lastName,
    });
  },
};

// Student endpoints
export const studentApi = {
  listStudents: async (schoolId?: string, params?: { classId?: string }) => {
    const response = await api.get<{ students: ApiStudentResponse[] }>('/api/students', {
      query: {
        schoolId,
        classId: params?.classId,
      },
    });
    return response.students?.map(mapStudent) ?? [];
  },

  getStudent: async (id: string) => {
    const response = await api.get<{ student: ApiStudentResponse }>(`/api/students/${id}`);
    return mapStudent(response.student);
  },

  createStudent: async (_schoolId: string, data: CreateStudentData) => {
    const { firstName, lastName } = splitFullName(data.name);
    const { id } = await api.post<{ id: string }>('/api/students', {
      firstName,
      lastName,
      classId: data.classId,
      parentEmail: data.email,
      parentPhone: undefined,
    });

    return studentApi.getStudent(id);
  },

  updateStudent: (id: string, data: Partial<CreateStudentData>) => {
    const names = data.name ? splitFullName(data.name) : {};
    return api.patch(`/api/students/${id}`, {
      ...names,
      classId: data.classId,
      parentEmail: data.email,
    });
  },

  deleteStudent: (id: string) => api.delete(`/api/students/${id}`),
};

// Class endpoints
export const classApi = {
  listClasses: async (_schoolId?: string) => {
    const response = await api.get<{ classes: ApiClassResponse[] }>('/api/classes', {
      query: {
        schoolId: _schoolId,
      },
    });
    return response.classes?.map(mapClass) ?? [];
  },

  getClass: async (id: string) => {
    const response = await api.get<{ class: ApiClassResponse }>(`/api/classes/${id}`);
    return mapClass(response.class);
  },

  createClass: async (_schoolId: string, data: CreateClassData) => {
    const { id } = await api.post<{ id: string }>('/api/classes', {
      name: data.name,
      teacherId: data.teacherId,
    });
    return classApi.getClass(id);
  },

  updateClass: (id: string, data: Partial<CreateClassData>) =>
    api.patch(`/api/classes/${id}`, {
      name: data.name,
      teacherId: data.teacherId,
    }),

  deleteClass: (id: string) => api.delete(`/api/classes/${id}`),

  getClassStudents: async (id: string) => {
    return studentApi.listStudents(undefined, { classId: id });
  },
};

const fetchClassAttendance = async (
  classId: string,
  params?: { startDate?: string; endDate?: string }
) => {
  const response = await api.get<{ attendance: ApiAttendanceResponse[] }>(
    `/api/attendance/class/${classId}`,
    {
      query: {
        startDate: params?.startDate,
        endDate: params?.endDate,
      },
    }
  );
  return response.attendance?.map(mapAttendance) ?? [];
};

const fetchStudentAttendance = async (
  studentId: string,
  params?: { startDate?: string; endDate?: string }
) => {
  const response = await api.get<{ attendance: ApiAttendanceResponse[] }>(
    `/api/attendance/student/${studentId}`,
    {
      query: {
        startDate: params?.startDate,
        endDate: params?.endDate,
      },
    }
  );
  return response.attendance?.map(mapAttendance) ?? [];
};

// Attendance endpoints
export const attendanceApi = {
  markAttendance: async (data: MarkAttendanceData) => {
    const payload = {
      studentId: data.studentId,
      classId: data.classId,
      status: data.status === 'excused' ? 'absent' : data.status,
      note: data.notes,
      date: data.date,
    };
    const response = await api.post<{ id: string }>('/api/attendance/mark', payload);
    return {
      id: response.id,
      studentId: data.studentId,
      classId: data.classId,
      date: data.date,
      status: data.status,
      markedBy: 'you',
      markedAt: currentIso(),
      notes: data.notes,
    } as AttendanceRecord;
  },

  bulkMarkAttendance: async (records: MarkAttendanceData[]) => {
    const results: AttendanceRecord[] = [];
    for (const record of records) {
      const created = await attendanceApi.markAttendance(record);
      results.push(created);
    }
    return results;
  },

  getAttendance: async (params: {
    schoolId?: string;
    classId?: string;
    studentId?: string;
    startDate?: string;
    endDate?: string;
  }) => {
    if (params.classId) {
      return fetchClassAttendance(params.classId, params);
    }

    if (params.studentId) {
      return fetchStudentAttendance(params.studentId, params);
    }

    if (params.schoolId) {
      const classes = await classApi.listClasses(params.schoolId);
      const results = await Promise.all(
        classes.map((cls) =>
          fetchClassAttendance(cls.id, params).catch(() => [])
        )
      );
      return results.flat();
    }

    return [];
  },
};

// Analytics endpoints
export const analyticsApi = {
  getOverview: async (schoolId: string, params?: { startDate?: string; endDate?: string }) => {
    const response = await api.get<AnalyticsData | { stats: AnalyticsData | null }>(
      '/api/analytics/school',
      {
        query: {
          schoolId,
          startDate: params?.startDate,
          endDate: params?.endDate,
        },
      }
    );

    if ('stats' in (response as any)) {
      return (response as { stats: AnalyticsData | null }).stats;
    }

    return response as AnalyticsData;
  },

  getClassAnalytics: async (classId: string, params?: { startDate?: string; endDate?: string }) => {
    const response = await api.get<{ stats: AnalyticsData | null }>(
      `/api/analytics/class/${classId}`,
      {
        query: {
          startDate: params?.startDate,
          endDate: params?.endDate,
        },
      }
    );
    return response.stats;
  },

  getStudentAnalytics: async (
    studentId: string,
    params?: { startDate?: string; endDate?: string }
  ) => {
    const response = await api.get<{ stats: AnalyticsData | null }>(
      `/api/analytics/student/${studentId}`,
      {
        query: {
          startDate: params?.startDate,
          endDate: params?.endDate,
        },
      }
    );
    return response.stats;
  },

  getGlobalStats: async () => {
    const response = await api.get<{ stats: GlobalAnalyticsData | null }>('/api/analytics/global');
    return response.stats;
  },
};

// Subscription endpoints (not defined in api.json – keeping legacy paths)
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
