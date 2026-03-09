export type UserRole = "ADMIN" | "USER";

export type AuthUser = {
  username: string;
  role: UserRole;
  token: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  password: string;
};
