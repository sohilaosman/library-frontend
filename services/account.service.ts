import { api } from "@/lib/api";
import {
  AccountProfile,
  UpdateProfileRequest,
  AccountActionResponse,
    ChangePasswordRequest,
  PaginatedAccountsResponse,
  RoleRequest,
  ForgetPasswordRequest,
  ResetPasswordRequest,
    AccountUser,

} from "@/types/account";

export const accountService = {
  getProfile: async () => {
    const response = await api.get<AccountProfile>("/Accounts/profile");
    return response.data;
  },

  updateProfile: async (data: UpdateProfileRequest) => {
    const response = await api.put<AccountActionResponse>(
      "/Accounts/profile",
      data
    );

    return response.data;
  },
  changePassword: async (data: ChangePasswordRequest) => {
  const response = await api.post<AccountActionResponse>(
    "/Accounts/change-password",
    data
  );

  return response.data;
},
getPaginatedUsers: async (pageNumber: number, pageSize: number) => {
  const response = await api.get<PaginatedAccountsResponse>(
    `/Accounts/pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );

  return response.data;
  },
getUserById: async (id: string) => {
  const response = await api.get<AccountProfile>(
    `/Accounts/${encodeURIComponent(id)}`
  );

  return response.data;
  },
addRole: async (data: RoleRequest) => {
  const response = await api.post<AccountActionResponse>(
    "/Accounts/add-role",
    data
  );

  return response.data;
  },
removeRole: async (data: RoleRequest) => {
  const response = await api.post<AccountActionResponse>(
    "/Accounts/remove-role",
    data
  );

  return response.data;
  },
forgetPassword: async (data: ForgetPasswordRequest) => {
  const response = await api.post<AccountActionResponse>(
    "/Accounts/forget-password",
    data
  );

  return response.data;
  },
resetPassword: async (data: ResetPasswordRequest) => {
  const response = await api.post<AccountActionResponse>(
    "/Accounts/reset-password",
    data
  );

  return response.data;
  },

getAllUsers: async () => {
  const response = await api.get<AccountUser[]>("/Accounts");
  return response.data;
},
};