export type AccountProfile = {
  id: string;
  fullName: string;
  email: string;
  gender: string;
  role: string;
};

export type UpdateProfileRequest = {
  fullName: string;
  gender: string;
};

export type AccountActionResponse = {
  isSuccess: boolean;
  message: string;
};
export type ChangePasswordRequest = {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};
export type AccountUser = {
  id: string;
  fullName: string;
  email: string;
  gender: string;
  role: string;
};

export type PaginatedAccountsResponse = {
  items: AccountUser[];
  totalCount: number;
  pageSize: number;
  currentPage: number;
  totalPages: number;
  nextPageUrl: string | null;
  prevPageUrl: string | null;
};

export type RoleRequest = {
  userId: string;
  role: string;
};
export type ForgetPasswordRequest = {
  email: string;
};
export type ResetPasswordRequest = {
  email: string;
  token: string;
  newPassword: string;
  confirmPassword: string;
};