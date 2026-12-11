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

interface AuthResponse {
  success?: boolean;
  message?: string;
  data?: {
    token?: string;
    user?: {
      _id?: string;
      name?: string;
      email?: string;
    };
  };
}

export const loginUser = async (credentials: LoginData) => {
  const response = await api.post<AuthResponse>(
    "/auth/login",
    credentials
  );

  const token = response.data.data?.token;

  if (!token) {
    throw new Error("Authentication token was not returned.");
  }

  localStorage.setItem("token", token);

  return response.data;
};

export const registerUser = async (userData: RegisterData) => {
  const response = await api.post<AuthResponse>(
    "/auth/register",
    userData
  );

  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};
