import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { teacherApi } from '@/lib/api/endpoints';
import type { InviteTeacherData } from '@/types';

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

export function useRemoveTeacher() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => teacherApi.removeTeacher(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
    },
  });
}

export function useUpdateTeacher() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InviteTeacherData> }) =>
      teacherApi.updateTeacher(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      queryClient.invalidateQueries({ queryKey: ['teacher', variables.id] });
    },
  });
}
