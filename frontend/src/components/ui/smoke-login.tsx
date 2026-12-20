import {
    useEffect,
    useRef,
    useState,
    type FormEvent,
    type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
    ArrowRight,
    Eye,
    EyeOff,
    LoaderCircle,
    Moon,
    Sun,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useTheme } from "@/context/ThemeContext";

type Theme = "light" | "dark";

export type SmokeLoginProps = {
    brand?: string;
    title?: string;
    subtitle?: string;
    onSubmit: (values: {
        email: string;
        password: string;
    }) => void | Promise<void>;
    signUpHref?: string;
    defaultTheme?: Theme;
    className?: string;
    footer?: ReactNode;
    successMessage?: string;
};

export function SmokeLogin({
    brand = "Notely",
    title = "Welcome back",
    subtitle = "Sign in to continue to your workspace.",
    onSubmit,
    signUpHref = "/register",
    // defaultTheme = "dark",
    className,
    footer = "Your ideas. Your space. All in one place.",
    successMessage,
}: SmokeLoginProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const { theme, setAppearance } = useTheme();


    const reducedMotion = useReducedMotion();
    const isDark = theme === "dark";

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (busy) return;

        setError("");
        setBusy(true);

        try {
            await onSubmit({ email, password });
        } catch (err) {
            const apiError = err as {
                response?: {
                    data?: {
                        message?: string;
                    };
                };
            };

            setError(
                apiError.response?.data?.message ||
                (err instanceof Error
                    ? err.message
                    : "Unable to sign in. Please try again.")
            );
        } finally {
            setBusy(false);
        }
    };

    const rise = (delay: number) => ({
        initial: reducedMotion ? false : { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, delay: reducedMotion ? 0 : delay },
    });

    return (
        <main
            className={cn(
                "grid min-h-screen grid-cols-1 transition-colors duration-500 lg:grid-cols-2",
                isDark
                    ? "bg-[#10110f] text-[#f1f1e9]"
                    : "bg-[#f4f4ef] text-[#171914]",
                className
            )}
        >
            {/* Animated smoke panel */}
            <section
                className={cn(
                    "relative flex min-h-[42vh] flex-col justify-between overflow-hidden p-8 sm:p-12 lg:min-h-screen",
                    isDark ? "bg-[#151713]" : "bg-[#e8e9df]"
                )}
            >
                <div className="absolute inset-0">
                    <SmokeCanvas dark={isDark} />
                </div>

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
                        {brand}
                    </span>
                </div>

                <motion.div
                    {...rise(0.2)}
                    className="relative z-10 max-w-lg"
                >
                    <div className="mb-6 h-[2px] w-16 bg-[#b7ed45]" />

                    <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
                        Thoughts become things.
                    </h2>

                    <p
                        className={cn(
                            "mt-6 max-w-sm text-base leading-7",
                            isDark ? "text-white/55" : "text-black/55"
                        )}
                    >
                        A quiet space for your ideas, plans, and everything worth
                        remembering.
                    </p>
                </motion.div>

                <p
                    className={cn(
                        "relative z-10 text-xs tracking-wide",
                        isDark ? "text-white/35" : "text-black/40"
                    )}
                >
                    {footer}
                </p>
            </section>

            {/* Login form panel */}
            <section className="relative flex min-h-screen items-center justify-center px-6 py-12 sm:px-12">
                <button
                    type="button"
                    onClick={() => setAppearance(isDark ? "light" : "dark")}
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

                <motion.div
                    {...rise(0.1)}
                    className="w-full max-w-md"
                >
                    <div className="mb-12 lg:hidden">
                        <span className="text-sm font-semibold uppercase tracking-[0.25em]">
                            {brand}
                        </span>
                    </div>

                    <div className="mb-10">
                        <h1 className="text-4xl font-semibold tracking-tight">
                            {title}
                        </h1>

                        <p
                            className={cn(
                                "mt-3 text-sm leading-6",
                                isDark ? "text-white/50" : "text-black/50"
                            )}
                        >
                            {subtitle}
                        </p>
                    </div>

                    {successMessage && (
                        <div
                            role="status"
                            className={cn(
                                "mb-6 rounded-lg border px-4 py-3 text-sm",
                                isDark
                                    ? "border-[#b7ed45]/20 bg-[#b7ed45]/10 text-[#b7ed45]"
                                    : "border-[#779d26]/20 bg-[#779d26]/10 text-[#526f1b]"
                            )}
                        >
                            {successMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-xs font-medium tracking-wide"
                            >
                                Email address
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                placeholder="you@example.com"
                                className={cn(
                                    "h-12 w-full rounded-xl border px-4 text-sm outline-none transition-all",
                                    isDark
                                        ? "border-white/10 bg-white/[0.04] text-white placeholder:text-white/25 focus:border-[#b7ed45]"
                                        : "border-black/10 bg-white text-black placeholder:text-black/30 focus:border-[#779d26]"
                                )}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-xs font-medium tracking-wide"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    placeholder="Enter your password"
                                    className={cn(
                                        "h-12 w-full rounded-xl border px-4 pr-12 text-sm outline-none transition-all",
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
                                    {showPassword ? (
                                        <EyeOff size={17} />
                                    ) : (
                                        <Eye size={17} />
                                    )}
                                </button>
                            </div>
                        </div>

                        <AnimatePresence>
                            {error && (
                                <motion.p
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    role="alert"
                                    className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                                >
                                    {error}
                                </motion.p>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={busy}
                            className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#b7ed45] text-sm font-semibold text-[#171914] transition-all hover:bg-[#c7f66a] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {busy ? (
                                <>
                                    <LoaderCircle size={17} className="animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign in
                                    <ArrowRight
                                        size={17}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </>
                            )}
                        </button>
                    </form>

                    <motion.p
                        {...rise(0.3)}
                        className={cn(
                            "mt-8 text-center text-sm",
                            isDark ? "text-white/45" : "text-black/45"
                        )}
                    >
                        Don't have an account?{" "}
                        <Link
                            to={signUpHref}
                            className={cn(
                                "font-semibold underline underline-offset-4",
                                isDark ? "text-[#b7ed45]" : "text-[#668c1e]"
                            )}
                        >
                            Create an account
                        </Link>
                    </motion.p>
                </motion.div>
            </section>
        </main>
    );
}

/* -------------------------------------------------------
   Animated WebGL smoke background
------------------------------------------------------- */

const VERT = `
  attribute vec2 a_position;

  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAG = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_pointer;
  uniform float u_dark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv * 3.0;

    float time = u_time * 0.12;

    vec2 pointer = u_pointer;
    float pointerDistance = distance(uv, pointer);

    float influence = exp(-pointerDistance * 5.0) * 0.22;

    p.x += sin(p.y * 1.8 + time) * 0.25;
    p.y += cos(p.x * 1.4 - time) * 0.2;

    p += vec2(
      sin(time + p.y * 2.0),
      cos(time * 0.8 + p.x * 1.5)
    ) * 0.18;

    p += (uv - pointer) * influence;

    vec2 warp;
    warp.x = fbm(p + vec2(time, 0.0));
    warp.y = fbm(p + vec2(5.2, time * 0.8));

    float smoke = fbm(p + warp * 1.7 + time * 0.4);

    float wisps = fbm(
      p * 1.8 + warp * 2.2 - time * 0.25
    );

    float density = smoothstep(0.32, 0.78, smoke);
    density *= smoothstep(0.2, 0.85, wisps);

    float edge = smoothstep(0.0, 0.25, uv.x)
               * smoothstep(0.0, 0.2, uv.y)
               * smoothstep(0.0, 0.2, 1.0 - uv.y);

    density *= edge;

    vec3 darkBase = vec3(0.075, 0.09, 0.065);
    vec3 darkSmoke = vec3(0.42, 0.48, 0.34);
    vec3 darkAccent = vec3(0.72, 0.93, 0.27);

    vec3 lightBase = vec3(0.88, 0.90, 0.84);
    vec3 lightSmoke = vec3(0.52, 0.57, 0.43);
    vec3 lightAccent = vec3(0.38, 0.53, 0.16);

    vec3 base = mix(lightBase, darkBase, u_dark);
    vec3 smokeColor = mix(lightSmoke, darkSmoke, u_dark);
    vec3 accent = mix(lightAccent, darkAccent, u_dark);

    float vein = smoothstep(
      0.94,
      0.99,
      fbm(p * 2.8 + warp * 3.0 + time)
    );

    vec3 color = base;
    color = mix(color, smokeColor, density * 0.75);
    color = mix(color, accent, vein * density * 0.8);

    float glow = exp(-pointerDistance * 3.0) * 0.08;
    color += accent * glow;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const RENDER_SCALE = 0.75;

function createShader(
    gl: WebGLRenderingContext,
    type: number,
    source: string
) {
    const shader = gl.createShader(type);

    if (!shader) {
        throw new Error("Unable to create WebGL shader.");
    }

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const message = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(message || "Shader compilation failed.");
    }

    return shader;
}

function SmokeCanvas({ dark }: { dark: boolean }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) return;

        const gl = canvas.getContext("webgl", {
            alpha: false,
            antialias: false,
            powerPreference: "low-power",
        });

        if (!gl) {
            return;
        }

        let animationFrame = 0;
        let startTime = performance.now();
        let pointerX = 0.5;
        let pointerY = 0.5;

        let program: WebGLProgram | null = null;
        let buffer: WebGLBuffer | null = null;

        try {
            const vertexShader = createShader(
                gl,
                gl.VERTEX_SHADER,
                VERT
            );

            const fragmentShader = createShader(
                gl,
                gl.FRAGMENT_SHADER,
                FRAG
            );

            program = gl.createProgram();

            if (!program) {
                throw new Error("Unable to create WebGL program.");
            }

            gl.attachShader(program, vertexShader);
            gl.attachShader(program, fragmentShader);
            gl.linkProgram(program);

            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
                throw new Error(
                    gl.getProgramInfoLog(program) || "WebGL linking failed."
                );
            }

            gl.useProgram(program);

            buffer = gl.createBuffer();

            if (!buffer) {
                throw new Error("Unable to create WebGL buffer.");
            }

            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

            gl.bufferData(
                gl.ARRAY_BUFFER,
                new Float32Array([
                    -1, -1,
                    1, -1,
                    -1, 1,
                    -1, 1,
                    1, -1,
                    1, 1,
                ]),
                gl.STATIC_DRAW
            );

            const positionLocation = gl.getAttribLocation(
                program,
                "a_position"
            );

            gl.enableVertexAttribArray(positionLocation);
            gl.vertexAttribPointer(
                positionLocation,
                2,
                gl.FLOAT,
                false,
                0,
                0
            );

            const resolutionLocation = gl.getUniformLocation(
                program,
                "u_resolution"
            );

            const timeLocation = gl.getUniformLocation(
                program,
                "u_time"
            );

            const pointerLocation = gl.getUniformLocation(
                program,
                "u_pointer"
            );

            const darkLocation = gl.getUniformLocation(
                program,
                "u_dark"
            );


            const resize = () => {
                const rect = canvas.getBoundingClientRect();
                const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

                const width = Math.max(
                    1,
                    Math.floor(rect.width * pixelRatio * RENDER_SCALE)
                );

                const height = Math.max(
                    1,
                    Math.floor(rect.height * pixelRatio * RENDER_SCALE)
                );

                if (canvas.width !== width || canvas.height !== height) {
                    canvas.width = width;
                    canvas.height = height;
                    gl.viewport(0, 0, width, height);
                }

                gl.uniform2f(resolutionLocation, width, height);

                // Redraw a single static frame when reduced motion is enabled.
                if (reducedMotion) {
                    gl.useProgram(program);
                    gl.uniform1f(timeLocation, 0);
                    gl.uniform2f(pointerLocation, pointerX, pointerY);
                    gl.uniform1f(darkLocation, dark ? 1 : 0);
                    gl.drawArrays(gl.TRIANGLES, 0, 6);
                }
            };


            const observer = new ResizeObserver(resize);
            observer.observe(canvas);
            resize();

            const handlePointerMove = (event: PointerEvent) => {
                const rect = canvas.getBoundingClientRect();

                pointerX = (event.clientX - rect.left) / rect.width;
                pointerY = 1 - (event.clientY - rect.top) / rect.height;
            };

            canvas.addEventListener("pointermove", handlePointerMove);

            const render = (now: number) => {
                const elapsed = reducedMotion
                    ? 0
                    : (now - startTime) / 1000;

                gl.useProgram(program);

                gl.uniform1f(timeLocation, elapsed);
                gl.uniform2f(pointerLocation, pointerX, pointerY);
                gl.uniform1f(darkLocation, dark ? 1 : 0);

                gl.drawArrays(gl.TRIANGLES, 0, 6);

                if (!reducedMotion) {
                    animationFrame = requestAnimationFrame(render);
                }
            };

            render(performance.now());

            return () => {
                cancelAnimationFrame(animationFrame);
                observer.disconnect();
                canvas.removeEventListener("pointermove", handlePointerMove);

                if (program) gl.deleteProgram(program);
                if (buffer) gl.deleteBuffer(buffer);

                gl.deleteShader(vertexShader);
                gl.deleteShader(fragmentShader);
            };
        } catch (error) {
            console.error("Smoke background error:", error);
        }
    }, [dark, reducedMotion]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
        />
    );
}
