export const API_END_POINTS = {
  AUTH_LOGIN: "/auth/sign-in",
  AUTH_REGISTER: "/auth/sign-up",
  AUTH_REFRESH_TOKEN: "/auth/refresh-token",
  FORGOT_PASSWORD: "/auth/forgot-password",
  CHANGE_PASSWORD: "/auth/change-password",

  // api types for user
  GET_USERS: "/user/getAll",
  GET_USER_BY_ID: (id: string) => `/user/${id}`,
  UPDATE_USER: (id: string) => `/user/${id}`,
  DELETE_USER: (id: string) => `/user/${id}`,
};
