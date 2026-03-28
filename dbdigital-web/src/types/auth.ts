export type AuthRole =
  | "ADMINISTRATEUR"
  | "AGENT"
  | "CLIENT"
  | "CHAUFFEUR";

export type AuthUser = {
  email: string;
  roles: AuthRole[];
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type BackendLoginResponse = {
  accessToken: string;
  refreshToken: string;
  email: string;
  roles: string[];
};

export type LoginSuccessResponse = {
  success: true;
  redirectTo: string;
  user: AuthUser;
};

export type LoginFailureResponse = {
  success: false;
  error: string;
};

export type LoginResponse = LoginSuccessResponse | LoginFailureResponse;
