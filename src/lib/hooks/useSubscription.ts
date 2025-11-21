import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { subscriptionApi } from '@/lib/api/endpoints';
import type { Subscription } from '@/types';

export function useSubscription(schoolId: string) {
  return useQuery({
    queryKey: ['subscription', schoolId],
    queryFn: () => subscriptionApi.getSubscription(schoolId),
    enabled: !!schoolId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useUpdateSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ schoolId, plan }: { schoolId: string; plan: string }) =>
      subscriptionApi.updateSubscription(schoolId, plan),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subscription', variables.schoolId] });
      queryClient.invalidateQueries({ queryKey: ['schools'] });
    },
  });
}

export function useCancelSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (schoolId: string) => subscriptionApi.cancelSubscription(schoolId),
    onSuccess: (_, schoolId) => {
      queryClient.invalidateQueries({ queryKey: ['subscription', schoolId] });
    },
  });
}

export function useCreateCheckoutSession() {
  return useMutation({
    mutationFn: ({ schoolId, plan }: { schoolId: string; plan: string }) =>
      subscriptionApi.createCheckoutSession(schoolId, plan),
  });
}