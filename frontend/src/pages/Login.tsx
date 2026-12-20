import { useNavigate, useLocation } from "react-router-dom";
import { SmokeLogin } from "@/components/ui/smoke-login";
import { useAuth } from "@/context/AuthContext";
import type { LoginData } from "@/services/authService";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const registrationMessage = (location.state as { message?: string })?.message;

  const handleLogin = async (values: LoginData) => {
    await login(values);

    const destination = (
      location.state as { from?: { pathname?: string } } | null
    )?.from?.pathname;
    navigate(destination || "/dashboard", { replace: true });
  };

  return (
    <SmokeLogin
      brand="Notely"
      title="Welcome back"
      subtitle="Sign in to return to your ideas, notes, and workspace."
      defaultTheme="dark"
      signUpHref="/register"
      onSubmit={handleLogin}
      footer="Your ideas. Your space. All in one place."
      successMessage={registrationMessage}
    />
  );
}
