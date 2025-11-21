import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api/endpoints';
import { useAuthStore } from '@/lib/store/auth.store';
import type { LoginCredentials, RegisterData } from '@/types';
import { ROUTES } from '@/lib/constants';

export function useLogin() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: (data) => {
      setAuth(data.token, data.user);
      
      // Redirect based on role
      const roleRoutes = {
        school_owner: ROUTES.OWNER_DASHBOARD,
        teacher: ROUTES.TEACHER_DASHBOARD,
        admin: ROUTES.ADMIN_DASHBOARD,
      };
      
      router.push(roleRoutes[data.user.role]);
    },
  });
}

export function useRegister() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  
  return useMutation({
    mutationFn: (data: RegisterData) => authApi.register({ ...data, role: "school_owner" }),
    onSuccess: (data) => {
      setAuth(data.token, data.user);
      router.push(ROUTES.OWNER_DASHBOARD);
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      clearAuth();
      queryClient.clear();
      router.push(ROUTES.LOGIN);
    },
  });
}

export function useCurrentUser() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: () => authApi.me(),
    enabled: isAuthenticated && !!user,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
