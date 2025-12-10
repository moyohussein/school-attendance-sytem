import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { attendanceApi } from '@/lib/api/endpoints';
import { useAttendanceStore } from '@/lib/store/attendance.store';
import type { MarkAttendanceData } from '@/types';

export function useAttendance(params: {
  schoolId?: string;
  classId?: string;
  studentId?: string;
  startDate?: string;
  endDate?: string;
}) {
  const enabled = Boolean(params.schoolId || params.classId || params.studentId);

  return useQuery({
    queryKey: ['attendance', params],
    queryFn: () => attendanceApi.getAttendance(params),
    enabled,
  });
}

export function useMarkAttendance() {
  const queryClient = useQueryClient();
  const { addToOfflineQueue, isOnline } = useAttendanceStore();
  
  return useMutation({
    mutationFn: async (data: MarkAttendanceData) => {
      if (!isOnline) {
        addToOfflineQueue(data);
        return null;
      }
      return attendanceApi.markAttendance(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    },
  });
}

export function useBulkMarkAttendance() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (records: MarkAttendanceData[]) =>
      attendanceApi.bulkMarkAttendance(records),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    },
  });
}
