import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { classApi } from '@/lib/api/endpoints';
import type { CreateClassData } from '@/types';

export function useClasses(schoolId: string) {
  return useQuery({
    queryKey: ['classes', schoolId],
    queryFn: () => classApi.listClasses(schoolId),
    enabled: !!schoolId,
  });
}

export function useClass(classId: string) {
  return useQuery({
    queryKey: ['class', classId],
    queryFn: () => classApi.getClass(classId),
    enabled: !!classId,
  });
}

export function useCreateClass(schoolId: string) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateClassData) => classApi.createClass(schoolId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes', schoolId] });
    },
  });
}

export function useUpdateClass() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateClassData> }) =>
      classApi.updateClass(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['class', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['classes'] });
    },
  });
}

export function useDeleteClass() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => classApi.deleteClass(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
    },
  });
}

export function useClassStudents(classId: string) {
  return useQuery({
    queryKey: ['classStudents', classId],
    queryFn: () => classApi.getClassStudents(classId),
    enabled: !!classId,
  });
}
