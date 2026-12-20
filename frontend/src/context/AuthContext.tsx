import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { getCurrentUser, loginUser, logoutUser, registerUser, type AuthUser, type LoginData, type RegisterData } from "@/services/authService"

interface AuthContextType {
    user: AuthUser | null;
    loading: boolean;
    isAuthenticated: boolean;
    login: (credential: LoginData) => Promise<void>;
    register: (userData: RegisterData) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);

    const logout = useCallback(() => {
        logoutUser();
        setUser(null);
    }, []);

    useEffect(() => {
        let active = true;
        const verifySession = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                if (active) setLoading(false);
                return;
            }
            try {
                const currentUser = await getCurrentUser();

                if (active) {
                    setUser(currentUser);
                }
            } catch {
                logoutUser();

                if (active) {
                    setUser(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };
        void verifySession();
        const handleUnauthorized = () => {
            if (active) {
                setUser(null);
            }
        }
        window.addEventListener("auth:unauthorized", handleUnauthorized);
        return () => {
            active = false;
            window.removeEventListener("auth:unauthorized", handleUnauthorized);
        };
    }, [])
      const login = async (credentials: LoginData) => {
    const result = await loginUser(credentials);

    localStorage.setItem("token", result.token);
    setUser(result.user);
  };

  const register = async (userData: RegisterData) => {
    await registerUser(userData);
  };

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}  

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within an AuthProvider."
    );
  }

  return context;
}