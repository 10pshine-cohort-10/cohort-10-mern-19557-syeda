import { useState, type SubmitEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, Moon, Sun, UserRound, Mail, LockKeyhole } from "lucide-react";
import { registerUser } from "@/services/authService";
import { cn } from "@/lib/utils";

type Theme = "dark" | "light";

export default function Register() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();


  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  const [theme, setTheme] = useState<Theme>("dark");
  const isDark = theme === "dark";

  const rise = (delay: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.55,
      delay: reducedMotion ? 0 : delay,
    },
  });

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await registerUser({ name, email, password });
      navigate("/login", {
        replace: true,
        state: { message: "Account created successfully. Please sign in." },
      });
    } catch (err) {
      const apiError = err as {
        response?: {
          data?: {
            message?: string;
            errors?: Record<string, string[]> | Array<{path?: string; message?: string}>;
          };
        };
      };
      const validationErrors = apiError.response?.data?.errors;
      let errorMessage = "";

      if (Array.isArray(validationErrors)) {
        errorMessage = validationErrors
          .map((item) => item.message)
          .filter(Boolean)
          .join(" ");
      } else if (validationErrors && typeof validationErrors === "object") {
        errorMessage = Object.values(validationErrors).flat().join(" ");
      }

      setError(
        apiError.response?.data?.message ||
          errorMessage ||
          (err instanceof Error
            ? err.message
            : "Unable to create your account. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

 return (
    <main
      className={cn(
        "grid min-h-screen grid-cols-1 transition-colors duration-500 lg:grid-cols-2",
        isDark
          ? "bg-[#10110f] text-[#f1f1e9]"
          : "bg-[#f4f4ef] text-[#171914]"
      )}
    >
      {/* Left visual panel */}
      <section
        className={cn(
          "relative flex min-h-[38vh] flex-col justify-between overflow-hidden p-8 sm:p-12 lg:min-h-screen",
          isDark ? "bg-[#151713]" : "bg-[#e8e9df]"
        )}
      >
        <div
          className={cn(
            "absolute inset-0",
            isDark
              ? "bg-[radial-gradient(ellipse_at_35%_45%,rgba(183,237,69,0.19),transparent_50%),radial-gradient(ellipse_at_75%_65%,rgba(180,190,160,0.13),transparent_45%)]"
              : "bg-[radial-gradient(ellipse_at_35%_45%,rgba(119,157,38,0.20),transparent_50%),radial-gradient(ellipse_at_75%_65%,rgba(180,190,160,0.25),transparent_45%)]"
          )}
        />

        <div
          className={cn(
            "pointer-events-none absolute inset-0",
            isDark
              ? "bg-gradient-to-br from-transparent via-transparent to-[#10110f]/80"
              : "bg-gradient-to-br from-white/20 via-transparent to-[#dfe2d4]/80"
          )}
        />

        <div className="relative z-10">
          <span className="text-sm font-semibold uppercase tracking-[0.25em]">
            Notely
          </span>
        </div>

        <motion.div {...rise(0.2)} className="relative z-10 max-w-lg">
          <div className="mb-6 h-[2px] w-16 bg-[#b7ed45]" />

          <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            Make room for your ideas.
          </h2>

          <p
            className={cn(
              "mt-6 max-w-sm text-base leading-7",
              isDark ? "text-white/55" : "text-black/55"
            )}
          >
            Start capturing your thoughts, organizing your plans, and keeping
            everything that matters in one place.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              {["M", "A", "S"].map((letter) => (
                <div
                  key={letter}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#151713] bg-[#b7ed45] text-xs font-bold text-[#171914]"
                >
                  {letter}
                </div>
              ))}
            </div>

            <span
              className={cn(
                "text-xs",
                isDark ? "text-white/45" : "text-black/45"
              )}
            >
              Your ideas deserve a home.
            </span>
          </div>
        </motion.div>

        <p
          className={cn(
            "relative z-10 text-xs tracking-wide",
            isDark ? "text-white/35" : "text-black/40"
          )}
        >
          Your ideas. Your space. All in one place.
        </p>
      </section>

      {/* Registration form */}
      <section className="relative flex min-h-screen items-center justify-center px-6 py-14 sm:px-12">
        <button
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
          className={cn(
            "absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
            isDark
              ? "border-white/10 text-white/70 hover:bg-white/10"
              : "border-black/10 text-black/70 hover:bg-black/5"
          )}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <motion.div {...rise(0.1)} className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <span className="text-sm font-semibold uppercase tracking-[0.25em]">
              Notely
            </span>
          </div>

          <div className="mb-9">
            <p
              className={cn(
                "mb-3 text-xs font-semibold uppercase tracking-[0.2em]",
                isDark ? "text-[#b7ed45]" : "text-[#668c1e]"
              )}
            >
              Get started
            </p>

            <h1 className="text-4xl font-semibold tracking-tight">
              Create your account
            </h1>

            <p
              className={cn(
                "mt-3 text-sm leading-6",
                isDark ? "text-white/50" : "text-black/50"
              )}
            >
              A few details and your workspace is ready.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-xs font-medium tracking-wide"
              >
                Full name
              </label>

              <div className="relative">
                <UserRound
                  size={17}
                  className={cn(
                    "absolute left-4 top-1/2 -translate-y-1/2",
                    isDark ? "text-white/35" : "text-black/35"
                  )}
                />

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  className={cn(
                    "h-12 w-full rounded-xl border pl-11 pr-4 text-sm outline-none transition-all",
                    isDark
                      ? "border-white/10 bg-white/[0.04] text-white placeholder:text-white/25 focus:border-[#b7ed45]"
                      : "border-black/10 bg-white text-black placeholder:text-black/30 focus:border-[#779d26]"
                  )}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-medium tracking-wide"
              >
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className={cn(
                    "absolute left-4 top-1/2 -translate-y-1/2",
                    isDark ? "text-white/35" : "text-black/35"
                  )}
                />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className={cn(
                    "h-12 w-full rounded-xl border pl-11 pr-4 text-sm outline-none transition-all",
                    isDark
                      ? "border-white/10 bg-white/[0.04] text-white placeholder:text-white/25 focus:border-[#b7ed45]"
                      : "border-black/10 bg-white text-black placeholder:text-black/30 focus:border-[#779d26]"
                  )}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-xs font-medium tracking-wide"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={17}
                  className={cn(
                    "absolute left-4 top-1/2 -translate-y-1/2",
                    isDark ? "text-white/35" : "text-black/35"
                  )}
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                  className={cn(
                    "h-12 w-full rounded-xl border pl-11 pr-12 text-sm outline-none transition-all",
                    isDark
                      ? "border-white/10 bg-white/[0.04] text-white placeholder:text-white/25 focus:border-[#b7ed45]"
                      : "border-black/10 bg-white text-black placeholder:text-black/30 focus:border-[#779d26]"
                  )}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className={cn(
                    "absolute right-4 top-1/2 -translate-y-1/2",
                    isDark ? "text-white/45" : "text-black/45"
                  )}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-xs font-medium tracking-wide"
              >
                Confirm password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={17}
                  className={cn(
                    "absolute left-4 top-1/2 -translate-y-1/2",
                    isDark ? "text-white/35" : "text-black/35"
                  )}
                />

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  placeholder="Enter your password again"
                  className={cn(
                    "h-12 w-full rounded-xl border pl-11 pr-12 text-sm outline-none transition-all",
                    isDark
                      ? "border-white/10 bg-white/[0.04] text-white placeholder:text-white/25 focus:border-[#b7ed45]"
                      : "border-black/10 bg-white text-black placeholder:text-black/30 focus:border-[#779d26]"
                  )}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className={cn(
                    "absolute right-4 top-1/2 -translate-y-1/2",
                    isDark ? "text-white/45" : "text-black/45"
                  )}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="alert"
                  className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                >
                  {error}
                </motion.p>
              )}

            </AnimatePresence>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#b7ed45] text-sm font-semibold text-[#171914] transition-all hover:bg-[#c7f66a] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                "Creating account..."
              ) : (
                <>
                  Create account
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

          <p
            className={cn(
              "mt-8 text-center text-sm",
              isDark ? "text-white/45" : "text-black/45"
            )}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              className={cn(
                "font-semibold underline underline-offset-4",
                isDark ? "text-[#b7ed45]" : "text-[#668c1e]"
              )}
            >
              Sign in
            </Link>
          </p>

          <p
            className={cn(
              "mt-8 text-center text-xs",
              isDark ? "text-white/25" : "text-black/35"
            )}
          >
            By creating an account, you agree to use Notely responsibly.
          </p>
        </motion.div>
      </section>
    </main>
  );
}
