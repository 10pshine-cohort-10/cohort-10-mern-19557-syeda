import { useNavigate, useLocation } from "react-router-dom";
import { SmokeLogin } from "@/components/ui/smoke-login";
import { loginUser } from "@/services/authService";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const registrationMessage = (location.state as { message?: string })?.message;

  const handleLogin = async (values: {
    email: string;
    password: string;
  }) => {
    await loginUser(values);
    navigate("/dashboard", { replace: true });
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
