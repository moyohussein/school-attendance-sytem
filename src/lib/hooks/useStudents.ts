import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { studentApi } from '@/lib/api/endpoints';
import type { CreateStudentData } from '@/types';

export function useStudents(schoolId: string, filters?: { classId?: string; grade?: string }) {
  return useQuery({
    queryKey: ['students', schoolId, filters],
    queryFn: () => studentApi.listStudents(schoolId, filters),
    enabled: !!schoolId,
  });
}

export function useStudent(studentId: string) {
  return useQuery({
    queryKey: ['student', studentId],
    queryFn: () => studentApi.getStudent(studentId),
    enabled: !!studentId,
  });
}

export function useCreateStudent(schoolId: string) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateStudentData) => studentApi.createStudent(schoolId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students', schoolId] });
    },
  });
}

export function useUpdateStudent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateStudentData> }) =>
      studentApi.updateStudent(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['student', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
  });
}

export function useDeleteStudent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => studentApi.deleteStudent(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
  });
}
