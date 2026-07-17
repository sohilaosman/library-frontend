// // import { api } from "@/lib/api";
// // import {
// //   LoginRequest,
// //   LoginResponse,
// //   RefreshTokenResponse,
// //   RegisterRequest,
// //   RegisterResponse,
// // } from "@/types/auth";

// // export const authService = {
// //   login: async (data: LoginRequest) => {
// //     const response = await api.post<LoginResponse>("/Auth/login", data);
// //     return response.data;
// //   },

// //   register: async (data: RegisterRequest) => {
// //     const response = await api.post<RegisterResponse>("/Auth/register", data);
// //     return response.data;
// //   },

// //   logout: async () => {
// //     const response = await api.post("/Auth/logout");
// //     return response.data;
// //   },
// //    refreshToken: async () => {
// //     const response = await api.post<RefreshTokenResponse>(
// //       "/Auth/refresh-token"
// //     );

// //     return response.data;
// //   },
// // };

// import { api } from "@/lib/api";
// import {
//   LoginRequest,
//   LoginResponse,
//   RegisterRequest,
//   RegisterResponse,
//   RefreshTokenResponse,
//   RevokeTokenResponse,
// } from "@/types/auth";

// export const authService = {
//   login: async (data: LoginRequest) => {
//     const response = await api.post<LoginResponse>("/Auth/login", data);
//     return response.data;
//   },

//   register: async (data: RegisterRequest) => {
//     const response = await api.post<RegisterResponse>("/Auth/register", data);
//     return response.data;
//   },

//   logout: async () => {
//     const response = await api.post("/Auth/logout");
//     return response.data;
//   },

//   refreshToken: async () => {
//     const response = await api.post<RefreshTokenResponse>(
//       "/Auth/refresh-token"
//     );

//     return response.data;
//   },

//   revokeToken: async () => {
//     const response = await api.post<RevokeTokenResponse>(
//       "/Auth/revoke-token"
//     );

//     return response.data;
//   },
// };

import { api } from "@/lib/api";
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  RefreshTokenResponse,
  RevokeTokenResponse,
} from "@/types/auth";

export const authService = {
  login: async (data: LoginRequest) => {
    const response = await api.post<LoginResponse>("/Auth/login", data);
    return response.data;
  },

  register: async (data: RegisterRequest) => {
    const response = await api.post<RegisterResponse>("/Auth/register", data);
    return response.data;
  },

  logout: async () => {
    const response = await api.post("/Auth/logout");
    return response.data;
  },

  refreshToken: async () => {
    const response = await api.post<RefreshTokenResponse>(
      "/Auth/refresh-token"
    );

    return response.data;
  },

  revokeToken: async () => {
    const response = await api.post<RevokeTokenResponse>(
      "/Auth/revoke-token"
    );

    return response.data;
  },
};