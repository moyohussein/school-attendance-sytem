import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { teacherApi } from '@/lib/api/endpoints';
import type { InviteTeacherData, Teacher } from '@/types';

export function useTeachers(schoolId: string) {
  return useQuery({
    queryKey: ['teachers', schoolId],
    queryFn: () => teacherApi.listTeachers(schoolId),
    enabled: !!schoolId,
  });
}

export function useInviteTeacher() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InviteTeacherData) => teacherApi.inviteTeacher(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
    },
  });
}

export function useUpdateTeacher() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Partial<Teacher>) => {
      // TODO: Implement update teacher API endpoint
      console.warn('Update teacher endpoint not implemented');
      throw new Error('Update teacher endpoint not implemented');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
    },
  });
}
