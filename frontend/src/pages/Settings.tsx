
// import { useState, type FormEvent } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion } from "motion/react";
// import {
//   ArrowLeft,
//   Check,
//   ChevronRight,
//   CircleHelp,
//   Command,
//   FileText,
//   Keyboard,
//   LogOut,
//   Monitor,
//   Moon,
//   Save,
//   Sun,
//   User,
// } from "lucide-react";
// import { logoutUser } from "@/services/authService";

// type Appearance = "dark" | "light" | "system";

// export default function Settings() {
//   const navigate = useNavigate();

//   const [name, setName] = useState("Demo User");
//   const [email, setEmail] = useState("demo@notely.app");
//   const [appearance, setAppearance] = useState<Appearance>("dark");
//   const [defaultCategory, setDefaultCategory] = useState("Personal");
//   const [autoSave, setAutoSave] = useState(true);
//   const [spellCheck, setSpellCheck] = useState(true);
//   const [saved, setSaved] = useState(false);

//   const handleSave = (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setSaved(true);

//     window.setTimeout(() => {
//       setSaved(false);
//     }, 2500);
//   };

//   return (
//     <div className="min-h-screen bg-[#10110f] text-white">
//       {/* Sidebar */}
//       <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col border-r border-white/[0.07] bg-[#141512] px-5 py-6 lg:flex">
//         <Link to="/dashboard" className="mb-10 flex items-center gap-3">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b7ed45] text-[#171a11]">
//             <Command size={22} strokeWidth={2.5} />
//           </div>
//           <span className="text-xl font-bold tracking-tight">notely</span>
//         </Link>

//         <button
//           onClick={() => navigate("/dashboard")}
//           className="mb-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-4 py-3 text-sm font-semibold text-[#171a11] transition hover:bg-[#c8f76a]"
//         >
//           <FileText size={17} />
//           Back to workspace
//         </button>

//         <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
//           Workspace
//         </p>

//         <Link
//           to="/dashboard"
//           className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/55 transition hover:bg-white/[0.05] hover:text-white"
//         >
//           <FileText size={18} />
//           All notes
//         </Link>

//         <div className="mt-auto border-t border-white/[0.08] pt-5">
//           <div className="mb-4 flex items-center gap-3 rounded-xl px-2 py-2">
//             <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b7ed45]/15 text-sm font-semibold text-[#b7ed45]">
//               DU
//             </div>
//             <div className="min-w-0 flex-1">
//               <p className="truncate text-sm font-medium">{name}</p>
//               <p className="truncate text-xs text-white/40">Free workspace</p>
//             </div>
//           </div>

//           <button
//             onClick={() => {logoutUser(), navigate("/login", {replace: true})}}
//             className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/45 transition hover:bg-white/[0.05] hover:text-white"
//           >
//             <LogOut size={17} />
//             Sign out
//           </button>
//         </div>
//       </aside>

//       {/* Main content */}
//       <main className="min-h-screen lg:ml-[260px]">
//         {/* Top bar */}
//         <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#10110f]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
//           <div className="flex items-center gap-3">
//             <Link
//               to="/dashboard"
//               className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:bg-white/[0.06] hover:text-white"
//               aria-label="Back to dashboard"
//             >
//               <ArrowLeft size={17} />
//             </Link>
//             <div>
//               <p className="text-xs text-white/40">Workspace</p>
//               <h1 className="text-sm font-semibold">Settings</h1>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-2">
//             <div className="h-2 w-2 rounded-full bg-[#b7ed45]" />
//             <span className="text-xs text-white/55">Demo mode</span>
//           </div>
//         </header>

//         <div className="mx-auto max-w-5xl px-5 py-9 sm:px-8 lg:px-10 lg:py-12">
//           <motion.div
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.35 }}
//           >
//             <div className="mb-9">
//               <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b7ed45]">
//                 Preferences
//               </p>
//               <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
//                 Settings
//               </h2>
//               <p className="mt-3 max-w-xl text-sm leading-6 text-white/45">
//                 Manage your profile, customize your workspace, and choose how
//                 you want to use Notely.
//               </p>
//             </div>

//             <form onSubmit={handleSave} className="space-y-7">
//               {/* Profile */}
//               <section
//                 id="profile"
//                 className="rounded-2xl border border-white/[0.08] bg-[#171815] p-5 sm:p-7"
//               >
//                 <SectionHeading
//                   icon={<User size={18} />}
//                   title="Profile"
//                   description="Your personal account information."
//                 />

//                 <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-center">
//                   <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#b7ed45]/15 text-xl font-bold text-[#b7ed45]">
//                     {name.slice(0, 2).toUpperCase() || "DU"}
//                   </div>

//                   <div>
//                     <p className="font-medium">{name}</p>
//                     <p className="mt-1 text-xs text-white/40">
//                       Your workspace profile
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-7 grid gap-5 sm:grid-cols-2">
//                   <div>
//                     <label
//                       htmlFor="name"
//                       className="mb-2 block text-xs font-medium text-white/55"
//                     >
//                       Full name
//                     </label>
//                     <input
//                       id="name"
//                       value={name}
//                       onChange={(e) => setName(e.target.value)}
//                       className="w-full rounded-xl border border-white/[0.09] bg-[#10110f] px-4 py-3 text-sm outline-none transition placeholder:text-white/25 focus:border-[#b7ed45]/60"
//                       placeholder="Your name"
//                     />
//                   </div>

//                   <div>
//                     <label
//                       htmlFor="email"
//                       className="mb-2 block text-xs font-medium text-white/55"
//                     >
//                       Email address
//                     </label>
//                     <input
//                       id="email"
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       className="w-full rounded-xl border border-white/[0.09] bg-[#10110f] px-4 py-3 text-sm outline-none transition placeholder:text-white/25 focus:border-[#b7ed45]/60"
//                       placeholder="you@example.com"
//                     />
//                   </div>
//                 </div>
//               </section>

//               {/* Appearance */}
//               <section
//                 id="appearance"
//                 className="rounded-2xl border border-white/[0.08] bg-[#171815] p-5 sm:p-7"
//               >
//                 <SectionHeading
//                   icon={<Sun size={18} />}
//                   title="Appearance"
//                   description="Choose how Notely looks on your device."
//                 />

//                 <div className="mt-6 grid gap-3 sm:grid-cols-3">
//                   {(
//                     [
//                       {
//                         value: "light",
//                         label: "Light",
//                         icon: <Sun size={20} />,
//                       },
//                       {
//                         value: "dark",
//                         label: "Dark",
//                         icon: <Moon size={20} />,
//                       },
//                       {
//                         value: "system",
//                         label: "System",
//                         icon: <Monitor size={20} />,
//                       },
//                     ] as const
//                   ).map((option) => (
//                     <button
//                       key={option.value}
//                       type="button"
//                       onClick={() => setAppearance(option.value)}
//                       className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
//                         appearance === option.value
//                           ? "border-[#b7ed45]/60 bg-[#b7ed45]/[0.07] text-[#b7ed45]"
//                           : "border-white/[0.08] bg-[#10110f] text-white/55 hover:border-white/20"
//                       }`}
//                     >
//                       {option.icon}
//                       <span className="text-sm font-medium">
//                         {option.label}
//                       </span>
//                       {appearance === option.value && (
//                         <Check size={16} className="ml-auto" />
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               </section>

//               {/* Notes preferences */}
//               <section
//                 id="notes"
//                 className="rounded-2xl border border-white/[0.08] bg-[#171815] p-5 sm:p-7"
//               >
//                 <SectionHeading
//                   icon={<FileText size={18} />}
//                   title="Notes preferences"
//                   description="Customize your note-taking experience."
//                 />

//                 <div className="mt-6">
//                   <label
//                     htmlFor="defaultCategory"
//                     className="mb-2 block text-xs font-medium text-white/55"
//                   >
//                     Default category for new notes
//                   </label>
//                   <select
//                     id="defaultCategory"
//                     value={defaultCategory}
//                     onChange={(e) => setDefaultCategory(e.target.value)}
//                     className="w-full rounded-xl border border-white/[0.09] bg-[#10110f] px-4 py-3 text-sm text-white outline-none transition focus:border-[#b7ed45]/60 sm:max-w-sm"
//                   >
//                     <option value="Personal">Personal</option>
//                     <option value="Work">Work</option>
//                     <option value="Learning">Learning</option>
//                   </select>
//                   <p className="mt-2 text-xs text-white/35">
//                     New notes will use this category by default.
//                   </p>
//                 </div>

//                 <div className="mt-7 divide-y divide-white/[0.07]">
//                   <ToggleRow
//                     icon={<Save size={17} />}
//                     title="Auto-save notes"
//                     description="Automatically save changes while editing."
//                     checked={autoSave}
//                     onChange={setAutoSave}
//                   />
//                   <ToggleRow
//                     icon={<Keyboard size={17} />}
//                     title="Spell check"
//                     description="Check spelling while writing your notes."
//                     checked={spellCheck}
//                     onChange={setSpellCheck}
//                   />
//                 </div>
//               </section>


//               {/* Help */}
//               <section className="rounded-2xl border border-white/[0.08] bg-[#171815] p-5 sm:p-7">
//                 <SectionHeading
//                   icon={<CircleHelp size={18} />}
//                   title="Help & support"
//                   description="Need help using Notely?"
//                 />

//                 <div className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-[#10110f] p-4">
//                   <div>
//                     <p className="text-sm font-medium">Help center</p>
//                     <p className="mt-1 text-xs text-white/40">
//                       Find answers and learn more about Notely.
//                     </p>
//                   </div>
//                   <ChevronRight size={18} className="shrink-0 text-white/35" />
//                 </div>
//               </section>

//               {/* Save actions */}
//               <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
//                 <p className="text-xs text-white/35">
//                   Settings are currently stored in this demo page only.
//                 </p>

//                 <div className="flex items-center gap-3">
//                   {saved && (
//                     <span className="flex items-center gap-1.5 text-xs text-[#b7ed45]">
//                       <Check size={15} />
//                       Changes saved
//                     </span>
//                   )}

//                   <button
//                     type="submit"
//                     className="flex items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-5 py-3 text-sm font-semibold text-[#171a11] transition hover:bg-[#c8f76a]"
//                   >
//                     <Save size={16} />
//                     Save changes
//                   </button>
//                 </div>
//               </div>
//             </form>
//           </motion.div>
//         </div>
//       </main>
//     </div>
//   );
// }

// function SectionHeading({
//   icon,
//   title,
//   description,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div className="flex items-start gap-3">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#b7ed45]/10 text-[#b7ed45]">
//         {icon}
//       </div>
//       <div>
//         <h3 className="text-base font-semibold">{title}</h3>
//         <p className="mt-1 text-xs leading-5 text-white/40">{description}</p>
//       </div>
//     </div>
//   );
// }

// function ToggleRow({
//   icon,
//   title,
//   description,
//   checked,
//   onChange,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
//   checked: boolean;
//   onChange: (value: boolean) => void;
// }) {
//   return (
//     <div className="flex items-center justify-between gap-4 py-5">
//       <div className="flex min-w-0 items-start gap-3">
//         <div className="mt-0.5 text-white/40">{icon}</div>
//         <div>
//           <p className="text-sm font-medium">{title}</p>
//           <p className="mt-1 text-xs leading-5 text-white/40">
//             {description}
//           </p>
//         </div>
//       </div>

//       <button
//         type="button"
//         role="switch"
//         aria-checked={checked}
//         aria-label={title}
//         onClick={() => onChange(!checked)}
//         className={`relative h-6 w-11 shrink-0 rounded-full transition ${
//           checked ? "bg-[#b7ed45]" : "bg-white/15"
//         }`}
//       >
//         <span
//           className={`absolute top-1 h-4 w-4 rounded-full transition ${
//             checked
//               ? "left-6 bg-[#171a11]"
//               : "left-1 bg-white"
//           }`}
//         />
//       </button>
//     </div>
//   );
// }

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  CircleHelp,
  Command,
  FileText,
  Keyboard,
  LogOut,
  Monitor,
  Moon,
  Save,
  Sun,
  User,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useTheme, type Appearance } from "@/context/ThemeContext";

type Category = "Personal" | "Work" | "Learning";

interface SettingsPreferences {
  appearance: Appearance;
  defaultCategory: Category;
  autoSave: boolean;
  spellCheck: boolean;
}

const STORAGE_KEY = "notely-settings";

const DEFAULT_PREFERENCES: SettingsPreferences = {
  appearance: "dark",
  defaultCategory: "Personal",
  autoSave: true,
  spellCheck: true,
};

function readPreferences(): SettingsPreferences {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_PREFERENCES;

    const parsed = JSON.parse(stored) as Partial<SettingsPreferences>;

    return {
      appearance:
        parsed.appearance === "light" || parsed.appearance === "system"
          ? parsed.appearance
          : "dark",
      defaultCategory:
        parsed.defaultCategory === "Work" || parsed.defaultCategory === "Learning"
          ? parsed.defaultCategory
          : "Personal",
      autoSave: typeof parsed.autoSave === "boolean" ? parsed.autoSave : true,
      spellCheck:
        typeof parsed.spellCheck === "boolean" ? parsed.spellCheck : true,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export default function Settings() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { appearance, setAppearance } = useTheme();

  const [preferences, setPreferences] =
    useState<SettingsPreferences>(() => ({ ...DEFAULT_PREFERENCES, appearance }));
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setPreferences({ ...readPreferences(), appearance });
  }, [appearance]);

  const updatePreference = <K extends keyof SettingsPreferences>(
    key: K,
    value: SettingsPreferences[K],
  ) => {
    setPreferences((current) => ({ ...current, [key]: value }));
    if (key === "appearance") setAppearance(value as Appearance);
    setSaved(false);
  };

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...preferences, appearance }),
      );
      setSaved(true);
    } catch {
      setSaved(false);
    }
  };

  const handleSignOut = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const displayName = user?.name?.trim() || "Notely user";
  const displayEmail = user?.email || "";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "N";

  return (
    <div className="min-h-screen bg-[#10110f] text-white">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col border-r border-white/[0.07] bg-[#141512] px-5 py-6 lg:flex">
        <Link to="/dashboard" className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b7ed45] text-[#171a11]">
            <Command size={22} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight">notely</span>
        </Link>

        <Link
          to="/dashboard"
          className="mb-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-4 py-3 text-sm font-semibold text-[#171a11] transition hover:bg-[#c8f76a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7ed45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141512]"
        >
          <FileText size={17} />
          Back to workspace
        </Link>

        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
          Workspace
        </p>

        <Link
          to="/dashboard"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/55 transition hover:bg-white/[0.05] hover:text-white"
        >
          <FileText size={18} />
          All notes
        </Link>

        <div className="mt-auto border-t border-white/[0.08] pt-5">
          <div className="mb-4 flex items-center gap-3 rounded-xl px-2 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b7ed45]/15 text-sm font-semibold text-[#b7ed45]">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{displayName}</p>
              <p className="truncate text-xs text-white/40">{displayEmail}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/45 transition hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7ed45]"
          >
            <LogOut size={17} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-[260px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#10110f]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:bg-white/[0.06] hover:text-white"
              aria-label="Back to dashboard"
            >
              <ArrowLeft size={17} />
            </Link>
            <div>
              <p className="text-xs text-white/40">Workspace</p>
              <h1 className="text-sm font-semibold">Settings</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-2">
            <div className="h-2 w-2 rounded-full bg-[#b7ed45]" />
            <span className="text-xs text-white/55">Account settings</span>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 py-9 sm:px-8 lg:px-10 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-9">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b7ed45]">
                Preferences
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Settings
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/45">
                Manage your account details and customize your Notely
                experience.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-7">
              <section
                id="profile"
                className="rounded-2xl border border-white/[0.08] bg-[#171815] p-5 sm:p-7"
              >
                <SectionHeading
                  icon={<User size={18} />}
                  title="Profile"
                  description="Your account information."
                />

                <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-center">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#b7ed45]/15 text-xl font-bold text-[#b7ed45]">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium">{displayName}</p>
                    <p className="mt-1 break-all text-xs text-white/40">
                      {displayEmail}
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#10110f] p-4">
                  <p className="text-xs leading-5 text-white/45">
                    Your name and email come from your signed-in account.
                    Profile editing is not available because the current
                    backend does not provide an account-update endpoint.
                  </p>
                </div>
              </section>

              <section
                id="appearance"
                className="rounded-2xl border border-white/[0.08] bg-[#171815] p-5 sm:p-7"
              >
                <SectionHeading
                  icon={<Sun size={18} />}
                  title="Appearance"
                  description="Choose your preferred theme."
                />

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      { value: "light", label: "Light", icon: <Sun size={20} /> },
                      { value: "dark", label: "Dark", icon: <Moon size={20} /> },
                      {
                        value: "system",
                        label: "System",
                        icon: <Monitor size={20} />,
                      },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={preferences.appearance === option.value}
                      onClick={() =>
                        updatePreference("appearance", option.value)
                      }
                      className={`flex items-center gap-3 rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7ed45] ${
                        preferences.appearance === option.value
                          ? "border-[#b7ed45]/60 bg-[#b7ed45]/[0.07] text-[#b7ed45]"
                          : "border-white/[0.08] bg-[#10110f] text-white/55 hover:border-white/20"
                      }`}
                    >
                      {option.icon}
                      <span className="text-sm font-medium">{option.label}</span>
                      {preferences.appearance === option.value && (
                        <Check size={16} className="ml-auto" />
                      )}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-5 text-white/35">
                  Your selection is saved on this device. The current Notely
                  interface remains in dark mode until theme switching is
                  implemented across the app.
                </p>
              </section>

              <section
                id="notes"
                className="rounded-2xl border border-white/[0.08] bg-[#171815] p-5 sm:p-7"
              >
                <SectionHeading
                  icon={<FileText size={18} />}
                  title="Notes preferences"
                  description="Customize your note-taking experience."
                />

                <div className="mt-6">
                  <label
                    htmlFor="defaultCategory"
                    className="mb-2 block text-xs font-medium text-white/55"
                  >
                    Default category for new notes
                  </label>
                  <select
                    id="defaultCategory"
                    value={preferences.defaultCategory}
                    onChange={(event) =>
                      updatePreference(
                        "defaultCategory",
                        event.target.value as Category,
                      )
                    }
                    className="w-full rounded-xl border border-white/[0.09] bg-[#10110f] px-4 py-3 text-sm text-white outline-none transition focus:border-[#b7ed45]/60 sm:max-w-sm"
                  >
                    <option value="Personal">Personal</option>
                    <option value="Work">Work</option>
                    <option value="Learning">Learning</option>
                  </select>
                  <p className="mt-2 text-xs text-white/35">
                    This preference is stored on this device. It will need to
                    be connected to the note creation form to apply
                    automatically.
                  </p>
                </div>

                <div className="mt-7 divide-y divide-white/[0.07]">
                  <ToggleRow
                    icon={<Save size={17} />}
                    title="Auto-save notes"
                    description="Preference for automatically saving note changes."
                    checked={preferences.autoSave}
                    onChange={(value) => updatePreference("autoSave", value)}
                  />
                  <ToggleRow
                    icon={<Keyboard size={17} />}
                    title="Spell check"
                    description="Enable browser spell-check in supported text fields."
                    checked={preferences.spellCheck}
                    onChange={(value) => updatePreference("spellCheck", value)}
                  />
                </div>
              </section>

              <section className="rounded-2xl border border-white/[0.08] bg-[#171815] p-5 sm:p-7">
                <SectionHeading
                  icon={<CircleHelp size={18} />}
                  title="Help & support"
                  description="Need help using Notely?"
                />

                <div className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-[#10110f] p-4">
                  <div>
                    <p className="text-sm font-medium">Workspace help</p>
                    <p className="mt-1 text-xs text-white/40">
                      Return to your notes workspace to continue working.
                    </p>
                  </div>
                  <Link
                    to="/dashboard"
                    aria-label="Go to workspace"
                    className="rounded-lg p-2 text-white/45 transition hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7ed45]"
                  >
                    <ChevronRight size={18} />
                  </Link>
                </div>
              </section>

              <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-white/35">
                  Preferences are saved locally in this browser.
                </p>

                <div className="flex items-center gap-3">
                  {saved && (
                    <span
                      role="status"
                      className="flex items-center gap-1.5 text-xs text-[#b7ed45]"
                    >
                      <Check size={15} />
                      Preferences saved
                    </span>
                  )}

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-5 py-3 text-sm font-semibold text-[#171a11] transition hover:bg-[#c8f76a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7ed45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10110f]"
                  >
                    <Save size={16} />
                    Save changes
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#b7ed45]/10 text-[#b7ed45]">
        {icon}
      </div>
      <div>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-white/40">{description}</p>
      </div>
    </div>
  );
}

function ToggleRow({
  icon,
  title,
  description,
  checked,
  onChange,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-5">
      <div className="flex min-w-0 items-start gap-3">
        <div className="mt-0.5 text-white/40">{icon}</div>
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="mt-1 text-xs leading-5 text-white/40">{description}</p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7ed45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171815] ${
          checked ? "bg-[#b7ed45]" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full transition ${
            checked ? "left-6 bg-[#171a11]" : "left-1 bg-white"
          }`}
        />
      </button>
    </div>
  );
}

