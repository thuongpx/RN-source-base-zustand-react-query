import api from "@/config/apis";
import {
    ApiResponse,
    AuthResponse,
    ChangePasswordRequest,
    LoginRequest,
    RegisterRequest,
    UpdateUserRequest,
    User,
} from "@/types/auth";

// Auth API calls
export const authApi = {
  // Đăng nhập
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>(
      "/auth/login",
      data
    );
    return response.data.data;
  },

  // Đăng ký
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>(
      "/auth/register",
      data
    );
    return response.data.data;
  },

  // Lấy thông tin user hiện tại
  getProfile: async (): Promise<User> => {
    const response = await api.get<ApiResponse<User>>("/auth/profile");
    return response.data.data;
  },

  // Refresh token
  refreshToken: async (
    refreshToken: string
  ): Promise<{ access_token: string }> => {
    const response = await api.post<ApiResponse<{ access_token: string }>>(
      "/auth/refresh",
      {
        refresh_token: refreshToken,
      }
    );
    return response.data.data;
  },

  // Đăng xuất
  logout: async (): Promise<void> => {
    await api.post("/auth/logout");
  },

  // Quên mật khẩu
  forgotPassword: async (email: string): Promise<void> => {
    await api.post("/auth/forgot-password", { email });
  },

  // Reset mật khẩu
  resetPassword: async (token: string, password: string): Promise<void> => {
    await api.post("/auth/reset-password", { token, password });
  },
};

// User API calls
export const userApi = {
  // Cập nhật thông tin user
  updateProfile: async (data: UpdateUserRequest): Promise<User> => {
    const response = await api.put<ApiResponse<User>>("/user/profile", data);
    return response.data.data;
  },

  // Đổi mật khẩu
  changePassword: async (data: ChangePasswordRequest): Promise<void> => {
    await api.put("/user/change-password", data);
  },

  // Upload avatar
  uploadAvatar: async (formData: FormData): Promise<{ avatar_url: string }> => {
    const response = await api.post<ApiResponse<{ avatar_url: string }>>(
      "/user/avatar",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data.data;
  },

  // Xóa tài khoản
  deleteAccount: async (): Promise<void> => {
    await api.delete("/user/account");
  },
};
