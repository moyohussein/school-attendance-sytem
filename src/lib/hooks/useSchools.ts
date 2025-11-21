import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { schoolApi } from '@/lib/api/endpoints';
import type { School } from '@/types';

export function useSchools(params?: { page?: number; pageSize?: number }) {
    return useQuery({
        queryKey: ['schools', params],
        queryFn: () => schoolApi.listSchools(params),
    });
}

export function useSchool(id: string) {
    return useQuery({
        queryKey: ['school', id],
        queryFn: () => schoolApi.getSchool(id),
        enabled: !!id,
    });
}

export function useUpdateSchool() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<School> }) =>
            schoolApi.updateSchool(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['schools'] });
            queryClient.invalidateQueries({ queryKey: ['school', variables.id] });
        },
    });
}
