import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/lib/api/endpoints';

export function useAnalytics(schoolId: string, dateRange: string = '30d') {
  // Convert date range to start/end dates
  const getDates = () => {
    const endDate = new Date();
    let startDate = new Date();

    switch (dateRange) {
      case '7d':
        startDate.setDate(endDate.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(endDate.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(endDate.getDate() - 90);
        break;
      default:
        startDate.setDate(endDate.getDate() - 30);
    }

    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
    };
  };

  const { startDate, endDate } = getDates();

  return useQuery({
    queryKey: ['analytics', schoolId, startDate, endDate],
    queryFn: () => analyticsApi.getOverview(schoolId),
    enabled: !!schoolId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useAnalyticsOverview(schoolId: string) {
  return useQuery({
    queryKey: ['analytics', 'overview', schoolId],
    queryFn: () => analyticsApi.getOverview(schoolId),
    enabled: !!schoolId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

export function useClassAnalytics(
  classId: string,
  params?: { startDate?: string; endDate?: string }
) {
  return useQuery({
    queryKey: ['analytics', 'class', classId, params],
    queryFn: () => analyticsApi.getClassAnalytics(classId, params),
    enabled: !!classId,
  });
}

export function useStudentAnalytics(
  studentId: string,
  params?: { startDate?: string; endDate?: string }
) {
  return useQuery({
    queryKey: ['analytics', 'student', studentId, params],
    queryFn: () => analyticsApi.getStudentAnalytics(studentId, params),
    enabled: !!studentId,
  });
}
export function useGlobalAnalytics() {
  return useQuery({
    queryKey: ['analytics', 'global'],
    queryFn: () => analyticsApi.getGlobalStats(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
