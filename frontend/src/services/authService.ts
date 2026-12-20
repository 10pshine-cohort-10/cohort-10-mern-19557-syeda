import api from "./api";

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

interface LoginResponse {
  user: AuthUser;
  token: string;
}

interface UserResponse {
  user: AuthUser;
}

export const loginUser = async (credentials: LoginData): Promise<LoginResponse> =>  {
  const response = await api.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    credentials
  );

  const result = response.data.data;

  if (!result.token || !result.user) {
    throw new Error("Invalid login Response from server");
  }

  return result;
};

export const registerUser = async (userData: RegisterData): Promise<AuthUser> => {
  const response = await api.post<ApiResponse<UserResponse>>(
    "/auth/register",
    userData
  );
  const user = response.data.data?.user;

  if(!user){
    throw new Error("Invalid registration response from server")
  }
  return user
};

export const getCurrentUser = async (): Promise<AuthUser> => {
  const response = await api.get<ApiResponse<UserResponse>>("/auth/me");

  const user = response.data.data?.user;

  if (!user) {
    throw new Error("Unable to retrieve authenticated user.");
  }

  return user;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};
