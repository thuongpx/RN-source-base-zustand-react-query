import { authApi, userApi } from '@/apis/authApi';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../stores/authStore';

// Query keys
export const queryKeys = {
  profile: ['profile'],
  user: (id: string) => ['user', id],
};

// Auth hooks
export const useLogin = () => {
  const { login, setError } = useAuthStore();
  
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      login(data.user, data.access_token, data.refresh_token);
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Đăng nhập thất bại';
      setError(message);
    },
  });
};

export const useRegister = () => {
  const { login, setError } = useAuthStore();
  
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      login(data.user, data.access_token, data.refresh_token);
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Đăng ký thất bại';
      setError(message);
    },
  });
};

export const useLogout = () => {
  const { logout } = useAuthStore();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      logout();
      queryClient.clear(); // Clear all cached data
    },
    onError: () => {
      // Vẫn logout local nếu API call thất bại
      logout();
      queryClient.clear();
    },
  });
};

export const useProfile = () => {
  const { isAuthenticated } = useAuthStore();
  
  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: authApi.getProfile,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: authApi.forgotPassword,
  });
};

// User hooks
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const { updateUser } = useAuthStore();
  
  return useMutation({
    mutationFn: userApi.updateProfile,
    onSuccess: (updatedUser) => {
      updateUser(updatedUser);
      queryClient.setQueryData(queryKeys.profile, updatedUser);
    },
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: userApi.changePassword,
  });
};

export const useUploadAvatar = () => {
  const queryClient = useQueryClient();
  const { updateUser } = useAuthStore();
  
  return useMutation({
    mutationFn: userApi.uploadAvatar,
    onSuccess: (data) => {
      updateUser({ avatar: data.avatar_url });
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
    },
  });
};

export const useDeleteAccount = () => {
  const { logout } = useAuthStore();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userApi.deleteAccount,
    onSuccess: () => {
      logout();
      queryClient.clear();
    },
  });
};