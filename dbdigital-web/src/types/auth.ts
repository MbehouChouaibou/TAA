export type AuthRole =
  | "ADMINISTRATEUR"
  | "AGENT"
  | "CLIENT"
  | "CHAUFFEUR";

export type AuthUser = {
  email: string;
  roles: AuthRole[];
};

export type AuthenticatedUser = {
  email: string;
  roles: string[];
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  email: string;
  password: string;
  roles: AuthRole[];
};

export type BackendLoginResponse = {
  accessToken?: string;
  refreshToken?: string;
  access_token?: string;
  refresh_token?: string;
  email?: string;
  username?: string;
  roles?: string[] | string;
  role?: string[] | string;
  authorities?: string[] | string;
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

export type ActionSuccessResponse = {
  success: true;
  message?: string;
};

export type ActionFailureResponse = {
  success: false;
  error: string;
};

export type ActionResponse = ActionSuccessResponse | ActionFailureResponse;

export type LoginActionResponse = {
  error?: string;
  success: boolean;
  redirectTo: string;
  user: AuthenticatedUser;
};

export type RefreshActionResponse = {
  success: boolean;
  accessToken?: string;
  user?: AuthenticatedUser;
  error?: string;
};

export type RefreshedSession = {
  accessToken: string;
  refreshToken: string;
  roles: AuthRole[];
};
