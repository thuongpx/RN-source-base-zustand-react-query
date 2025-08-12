import * as SecureStore from "expo-secure-store";
import { create } from "zustand";
import { User } from "../types/auth";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  login: (
    user: User,
    accessToken: string,
    refreshToken: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  setUser: (user) => {
    set({
      user,
      isAuthenticated: !!user,
      error: null,
    });
  },

  setLoading: (isLoading) => {
    set({ isLoading });
  },

  setError: (error) => {
    set({ error });
  },

  login: async (user, accessToken, refreshToken) => {
    try {
      // Lưu tokens vào secure store
      await SecureStore.setItemAsync("access_token", accessToken);
      await SecureStore.setItemAsync("refresh_token", refreshToken);

      set({
        user,
        isAuthenticated: true,
        error: null,
        isLoading: false,
      });
    } catch (error) {
      console.error("Lỗi khi lưu tokens:", error);
      set({ error: "Không thể lưu thông tin đăng nhập" });
    }
  },

  logout: async () => {
    try {
      // Xóa tokens khỏi secure store
      await SecureStore.deleteItemAsync("access_token");
      await SecureStore.deleteItemAsync("refresh_token");

      set({
        user: null,
        isAuthenticated: false,
        error: null,
        isLoading: false,
      });
    } catch (error) {
      console.error("Lỗi khi đăng xuất:", error);
    }
  },

  updateUser: (userData) => {
    const { user } = get();
    if (user) {
      set({
        user: { ...user, ...userData },
        error: null,
      });
    }
  },

  initializeAuth: async () => {
    try {
      set({ isLoading: true });

      const accessToken = await SecureStore.getItemAsync("access_token");

      if (accessToken) {
        // Ở đây bạn có thể gọi API để lấy thông tin user hiện tại
        // Tạm thời set isAuthenticated = true
        set({
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } catch (error) {
      console.error("Lỗi khi khởi tạo auth:", error);
      set({
        isAuthenticated: false,
        isLoading: false,
        error: "Không thể khởi tạo xác thực",
      });
    }
  },
}));
