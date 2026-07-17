// export type LoginRequest = {
//   email: string;
//   password: string;
// };


// export type LoginResponse = {
//   accessToken: string;
//   refreshToken: string;
//   role: string;
//   userId: string;
//   expiration: string;
//   refreshTokenExpiration: string;
// };

// export type RegisterRequest = {
//   fullName: string;
//   email: string;
//   password: string;
//   confirmPassword: string;
// };

// export type RegisterResponse = {
//   message?: string;
// };
export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  role: string;
  userId: string;
  expiration: string;
  refreshTokenExpiration: string;
};

export type RegisterRequest = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type RegisterResponse = {
  message?: string;
};

export type RefreshTokenResponse = LoginResponse;

export type RevokeTokenResponse = {
  isSuccess?: boolean;
  message?: string;
};