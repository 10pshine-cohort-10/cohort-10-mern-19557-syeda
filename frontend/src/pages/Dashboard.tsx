import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
    Archive,
    ArrowUpRight,
    Check,
    Clock3,
    FileText,
    LayoutGrid,
    LogOut,
    Menu,
    MoreHorizontal,
    Pin,
    Plus,
    Search,
    Settings,
    Sparkles,
    StickyNote,
    Trash2,
    X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { logoutUser } from "@/services/authService";

type Note = {
    id: number;
    title: string;
    content: string;
    category: string;
    date: string;
    color: string;
    pinned: boolean;
    archived: boolean;
};

type Filter = "all" | "pinned" | "archived";

const initialNotes: Note[] = [
    {
        id: 1,
        title: "Ideas for the new project",
        content:
            "Explore a cleaner dashboard experience, improve the onboarding flow, and make the note editor feel more natural.",
        category: "Work",
        date: "Today",
        color: "lime",
        pinned: true,
        archived: false,
    },
    {
        id: 2,
        title: "Things to learn",
        content:
            "React patterns, TypeScript generics, API design, and getting more comfortable with system architecture.",
        category: "Learning",
        date: "Today",
        color: "purple",
        pinned: true,
        archived: false,
    },
    {
        id: 3,
        title: "Weekly goals",
        content:
            "Finish the frontend dashboard, review the project structure, and make time for reading and learning.",
        category: "Personal",
        date: "Yesterday",
        color: "orange",
        pinned: false,
        archived: false,
    },
    {
        id: 4,
        title: "Meeting notes",
        content:
            "Discuss project milestones, divide the upcoming tasks, and review the feedback from the previous sprint.",
        category: "Work",
        date: "Dec 8",
        color: "blue",
        pinned: false,
        archived: false,
    },
    {
        id: 5,
        title: "Books to read",
        content:
            "Atomic Habits, Deep Work, The Psychology of Money, and a few books on software engineering.",
        category: "Personal",
        date: "Dec 7",
        color: "pink",
        pinned: false,
        archived: false,
    },
    {
        id: 6,
        title: "Useful resources",
        content:
            "Save useful documentation, tutorials, GitHub repositories, and references for future projects.",
        category: "Learning",
        date: "Dec 5",
        color: "purple",
        pinned: false,
        archived: true,
    },
];

const colorStyles: Record<string, string> = {
    lime: "bg-[#b7ed45]/10 text-[#b7ed45] border-[#b7ed45]/15",
    purple: "bg-purple-400/10 text-purple-300 border-purple-400/15",
    orange: "bg-orange-400/10 text-orange-300 border-orange-400/15",
    blue: "bg-sky-400/10 text-sky-300 border-sky-400/15",
    pink: "bg-pink-400/10 text-pink-300 border-pink-400/15",
};

export default function Dashboard() {
    const navigate = useNavigate();
    const [notes, setNotes] = useState<Note[]>(initialNotes);
    const [activeFilter, setActiveFilter] = useState<Filter>("all");
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("Personal");

    const visibleNotes = useMemo(() => {
        return notes.filter((note) => {
            const matchesFilter =
                activeFilter === "all"
                    ? !note.archived
                    : activeFilter === "pinned"
                        ? note.pinned && !note.archived
                        : note.archived;

            const query = search.toLowerCase().trim();

            const matchesSearch =
                !query ||
                note.title.toLowerCase().includes(query) ||
                note.content.toLowerCase().includes(query) ||
                note.category.toLowerCase().includes(query);

            return matchesFilter && matchesSearch;
        });
    }, [notes, activeFilter, search]);

    const pinnedCount = notes.filter(
        (note) => note.pinned && !note.archived
    ).length;

    const openCreateModal = () => {
        setEditingNote(null);
        setTitle("");
        setContent("");
        setCategory("Personal");
        setShowModal(true);
    };

    const openEditModal = (note: Note) => {
        setEditingNote(note);
        setTitle(note.title);
        setContent(note.content);
        setCategory(note.category);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingNote(null);
    };

    const handleSaveNote = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!title.trim() || !content.trim()) return;

        if (editingNote) {
            setNotes((current) =>
                current.map((note) =>
                    note.id === editingNote.id
                        ? { ...note, title: title.trim(), content: content.trim(), category }
                        : note
                )
            );
        } else {
            const newNote: Note = {
                id: Date.now(),
                title: title.trim(),
                content: content.trim(),
                category,
                date: "Just now",
                color:
                    category === "Work"
                        ? "blue"
                        : category === "Learning"
                            ? "purple"
                            : "lime",
                pinned: false,
                archived: false,
            };

            setNotes((current) => [newNote, ...current]);
            setActiveFilter("all");
        }

        closeModal();
    };

    const togglePin = (id: number) => {
        setNotes((current) =>
            current.map((note) =>
                note.id === id ? { ...note, pinned: !note.pinned } : note
            )
        );
    };

    const toggleArchive = (id: number) => {
        setNotes((current) =>
            current.map((note) =>
                note.id === id ? { ...note, archived: !note.archived } : note
            )
        );
    };

    const deleteNote = (id: number) => {
        setNotes((current) => current.filter((note) => note.id !== id));
    };

    const sidebar = (
        <div className="flex h-full flex-col">
            <Link to="/dashboard" className="flex items-center gap-3 px-7 py-7">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b7ed45] text-[#171914]">
                    <StickyNote size={20} strokeWidth={2.3} />
                </div>
                <span className="text-lg font-semibold tracking-tight text-[#f1f1e9]">
                    notely<span className="text-[#b7ed45]">.</span>
                </span>
            </Link>

            <div className="px-4">
                <button
                    onClick={openCreateModal}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#b7ed45] text-sm font-semibold text-[#171914] transition hover:bg-[#c7f66a]"
                >
                    <Plus size={17} />
                    New note
                </button>
            </div>

            <div className="mt-9 px-4">
                <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                    Workspace
                </p>

                <nav className="space-y-1">
                    <SidebarItem
                        active={activeFilter === "all"}
                        icon={<LayoutGrid size={18} />}
                        label="All notes"
                        count={notes.filter((note) => !note.archived).length}
                        onClick={() => {
                            setActiveFilter("all");
                            setMobileMenuOpen(false);
                        }}
                    />

                    <SidebarItem
                        active={activeFilter === "pinned"}
                        icon={<Pin size={18} />}
                        label="Pinned"
                        count={pinnedCount}
                        onClick={() => {
                            setActiveFilter("pinned");
                            setMobileMenuOpen(false);
                        }}
                    />

                    <SidebarItem
                        active={activeFilter === "archived"}
                        icon={<Archive size={18} />}
                        label="Archive"
                        count={notes.filter((note) => note.archived).length}
                        onClick={() => {
                            setActiveFilter("archived");
                            setMobileMenuOpen(false);
                        }}
                    />
                </nav>
            </div>

            <div className="mt-9 px-4">
                <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                    Categories
                </p>

                <div className="space-y-1">
                    {[
                        { name: "Personal", color: "bg-orange-300" },
                        { name: "Work", color: "bg-sky-300" },
                        { name: "Learning", color: "bg-purple-300" },
                    ].map((item) => (
                        <button
                            key={item.name}
                            onClick={() => {
                                setSearch(item.name);
                                setActiveFilter("all");
                                setMobileMenuOpen(false);
                            }}
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white"
                        >
                            <span className={cn("h-2 w-2 rounded-full", item.color)} />
                            {item.name}
                        </button>
                    ))}
                </div>
            </div>


            <div className="mt-auto border-t border-white/[0.07] p-4">
                <button
                    onClick={() => {
                        navigate("/settings");
                        setMobileMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white"
                >
                    <Settings size={18} />
                    Settings
                </button>

                <button
                    onClick={() => {logoutUser(), navigate("/login", {replace: true})}}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white"
                >
                    <LogOut size={18} />
                    Sign out
                </button>

                <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#b7ed45]/15 text-xs font-semibold text-[#b7ed45]">
                        SM
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-white/85">
                            Demo User
                        </p>
                        <p className="truncate text-[10px] text-white/35">
                            demo@notely.app
                        </p>
                    </div>
                    <MoreHorizontal size={17} className="text-white/35" />
                </div>
            </div>

        </div>
    );

    return (
        <div className="min-h-screen bg-[#10110f] text-[#f1f1e9]">
            {/* Desktop sidebar */}
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] border-r border-white/[0.07] bg-[#151713] lg:block">
                {sidebar}
            </aside>

            {/* Mobile sidebar */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            aria-label="Close navigation"
                            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                        />

                        <motion.aside
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            transition={{ duration: 0.25 }}
                            className="fixed inset-y-0 left-0 z-50 w-[280px] border-r border-white/10 bg-[#151713] lg:hidden"
                        >
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                aria-label="Close menu"
                                className="absolute right-4 top-7 text-white/50 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                            {sidebar}
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main content */}
            <main className="min-h-screen lg:ml-[260px]">
                {/* Top bar */}
                <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#10110f]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            aria-label="Open navigation"
                            className="rounded-lg p-2 text-white/60 hover:bg-white/5 lg:hidden"
                        >
                            <Menu size={21} />
                        </button>

                        <div>
                            <p className="text-xs text-white/35">Workspace</p>
                            <p className="text-sm font-medium">My notes</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-5">
                        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 sm:flex">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#b7ed45]" />
                            <span className="text-[11px] text-white/45">
                                All changes saved locally
                            </span>
                        </div>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b7ed45]/20 bg-[#b7ed45]/10 text-xs font-semibold text-[#b7ed45]">
                            SM
                        </div>
                    </div>
                </header>

                <div className="mx-auto max-w-[1400px] px-5 py-9 sm:px-8 sm:py-11 lg:px-10">
                    {/* Welcome */}
                    <motion.section
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
                    >
                        <div>
                            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#b7ed45]">
                                <Sparkles size={14} />
                                YOUR PERSONAL WORKSPACE
                            </div>

                            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                Good to see you again.
                            </h1>

                            <p className="mt-2 text-sm text-white/40">
                                Keep your thoughts organized and your ideas moving.
                            </p>
                        </div>

                        <button
                            onClick={openCreateModal}
                            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-5 text-sm font-semibold text-[#171914] transition hover:bg-[#c7f66a]"
                        >
                            <Plus size={17} />
                            Create a note
                        </button>
                    </motion.section>

                    {/* Overview cards */}
                    <section className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <StatCard
                            label="Total notes"
                            value={notes.filter((note) => !note.archived).length}
                            icon={<FileText size={18} />}
                            description="In your workspace"
                        />

                        <StatCard
                            label="Pinned notes"
                            value={pinnedCount}
                            icon={<Pin size={18} />}
                            description="Your important notes"
                        />

                        <StatCard
                            label="Archived"
                            value={notes.filter((note) => note.archived).length}
                            icon={<Archive size={18} />}
                            description="Kept for later"
                        />
                    </section>

                    {/* Notes toolbar */}
                    <section className="mt-12">
                        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-xl font-semibold tracking-tight">
                                    {activeFilter === "all"
                                        ? "All notes"
                                        : activeFilter === "pinned"
                                            ? "Pinned notes"
                                            : "Archived notes"}
                                </h2>
                                <p className="mt-1 text-xs text-white/35">
                                    {visibleNotes.length}{" "}
                                    {visibleNotes.length === 1 ? "note" : "notes"} found
                                </p>
                            </div>

                            <div className="relative w-full sm:max-w-[280px]">
                                <Search
                                    size={17}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30"
                                />
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Search your notes..."
                                    aria-label="Search notes"
                                    className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.035] pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#b7ed45]/50"
                                />
                            </div>
                        </div>

                        {/* Filter tabs */}
                        <div className="mt-6 flex gap-2 overflow-x-auto border-b border-white/[0.07]">
                            {[
                                { id: "all", label: "All notes" },
                                { id: "pinned", label: "Pinned" },
                                { id: "archived", label: "Archived" },
                            ].map((filter) => (
                                <button
                                    key={filter.id}
                                    onClick={() => setActiveFilter(filter.id as Filter)}
                                    className={cn(
                                        "relative whitespace-nowrap px-4 pb-3 text-xs font-medium transition",
                                        activeFilter === filter.id
                                            ? "text-[#b7ed45]"
                                            : "text-white/40 hover:text-white/75"
                                    )}
                                >
                                    {filter.label}
                                    {activeFilter === filter.id && (
                                        <motion.span
                                            layoutId="activeTab"
                                            className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#b7ed45]"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Notes grid */}
                        {visibleNotes.length > 0 ? (
                            <motion.div
                                layout
                                className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
                            >
                                <AnimatePresence mode="popLayout">
                                    {visibleNotes.map((note) => (
                                        <motion.article
                                            layout
                                            key={note.id}
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.96 }}
                                            transition={{ duration: 0.2 }}
                                            className="group flex min-h-[235px] flex-col rounded-2xl border border-white/[0.08] bg-[#171914] p-5 transition hover:-translate-y-1 hover:border-white/15 hover:bg-[#1b1e17]"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span
                                                    className={cn(
                                                        "rounded-md border px-2.5 py-1 text-[10px] font-medium",
                                                        colorStyles[note.color] || colorStyles.lime
                                                    )}
                                                >
                                                    {note.category}
                                                </span>

                                                <div className="flex items-center gap-1">
                                                    <button
                                                        onClick={() => togglePin(note.id)}
                                                        aria-label={
                                                            note.pinned ? "Unpin note" : "Pin note"
                                                        }
                                                        title={note.pinned ? "Unpin note" : "Pin note"}
                                                        className={cn(
                                                            "rounded-lg p-2 transition hover:bg-white/10",
                                                            note.pinned
                                                                ? "text-[#b7ed45]"
                                                                : "text-white/30 hover:text-white"
                                                        )}
                                                    >
                                                        <Pin size={15} />
                                                    </button>

                                                    <button
                                                        onClick={() => openEditModal(note)}
                                                        aria-label="Edit note"
                                                        title="Edit note"
                                                        className="rounded-lg p-2 text-white/30 transition hover:bg-white/10 hover:text-white"
                                                    >
                                                        <MoreHorizontal size={17} />
                                                    </button>
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => openEditModal(note)}
                                                className="mt-5 text-left"
                                            >
                                                <h3 className="text-base font-semibold leading-6 text-white/90 transition group-hover:text-[#b7ed45]">
                                                    {note.title}
                                                </h3>

                                                <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/40">
                                                    {note.content}
                                                </p>
                                            </button>

                                            <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-4">
                                                <span className="flex items-center gap-1.5 text-[11px] text-white/30">
                                                    <Clock3 size={13} />
                                                    {note.date}
                                                </span>

                                                <div className="flex items-center gap-1">
                                                    <button
                                                        onClick={() => toggleArchive(note.id)}
                                                        title={note.archived ? "Restore note" : "Archive note"}
                                                        aria-label={note.archived ? "Restore note" : "Archive note"}
                                                        className="rounded-lg p-2 text-white/30 transition hover:bg-white/10 hover:text-white"
                                                    >
                                                        {note.archived ? (
                                                            <ArrowUpRight size={15} />
                                                        ) : (
                                                            <Archive size={15} />
                                                        )}
                                                    </button>

                                                    <button
                                                        onClick={() => deleteNote(note.id)}
                                                        title="Delete note"
                                                        aria-label="Delete note"
                                                        className="rounded-lg p-2 text-white/30 transition hover:bg-red-500/10 hover:text-red-400"
                                                    >
                                                        <Trash2 size={15} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.article>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        ) : (
                            <div className="mt-6 flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-6 text-center">
                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] text-white/40">
                                    <StickyNote size={25} />
                                </div>

                                <h3 className="text-base font-semibold">
                                    No notes found
                                </h3>

                                <p className="mt-2 max-w-xs text-sm leading-6 text-white/35">
                                    {search
                                        ? "Try a different search term."
                                        : "This space is waiting for your next idea."}
                                </p>

                                {!search && (
                                    <button
                                        onClick={openCreateModal}
                                        className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#b7ed45] hover:text-[#c7f66a]"
                                    >
                                        <Plus size={16} />
                                        Create your first note
                                    </button>
                                )}
                            </div>
                        )}
                    </section>

                    <footer className="mt-16 border-t border-white/[0.07] py-6 text-center text-[11px] text-white/25">
                        Made for your thoughts. © 2026 Notely.
                    </footer>
                </div>
            </main>

            {/* Create / Edit modal */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) closeModal();
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 18, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.98 }}
                            className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#191c16] p-6 shadow-2xl sm:p-7"
                        >
                            <div className="mb-6 flex items-start justify-between">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b7ed45]">
                                        Your workspace
                                    </p>
                                    <h2 className="mt-2 text-xl font-semibold">
                                        {editingNote ? "Edit note" : "Create a new note"}
                                    </h2>
                                    <p className="mt-1 text-xs text-white/35">
                                        Capture a thought before it gets away.
                                    </p>
                                </div>

                                <button
                                    onClick={closeModal}
                                    aria-label="Close dialog"
                                    className="rounded-lg p-2 text-white/40 transition hover:bg-white/10 hover:text-white"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            <form onSubmit={handleSaveNote} className="space-y-5">
                                <div>
                                    <label
                                        htmlFor="note-title"
                                        className="mb-2 block text-xs font-medium text-white/65"
                                    >
                                        Note title
                                    </label>
                                    <input
                                        id="note-title"
                                        autoFocus
                                        required
                                        maxLength={100}
                                        value={title}
                                        onChange={(event) => setTitle(event.target.value)}
                                        placeholder="Give your note a title"
                                        className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#b7ed45]/60"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="note-category"
                                        className="mb-2 block text-xs font-medium text-white/65"
                                    >
                                        Category
                                    </label>
                                    <select
                                        id="note-category"
                                        value={category}
                                        onChange={(event) => setCategory(event.target.value)}
                                        className="h-12 w-full rounded-xl border border-white/10 bg-[#20231c] px-4 text-sm text-white outline-none focus:border-[#b7ed45]/60"
                                    >
                                        <option value="Personal">Personal</option>
                                        <option value="Work">Work</option>
                                        <option value="Learning">Learning</option>
                                    </select>
                                </div>

                                <div>
                                    <label
                                        htmlFor="note-content"
                                        className="mb-2 block text-xs font-medium text-white/65"
                                    >
                                        Your thoughts
                                    </label>
                                    <textarea
                                        id="note-content"
                                        required
                                        rows={6}
                                        maxLength={5000}
                                        value={content}
                                        onChange={(event) => setContent(event.target.value)}
                                        placeholder="Start writing..."
                                        className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-white outline-none placeholder:text-white/25 focus:border-[#b7ed45]/60"
                                    />
                                </div>

                                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        className="h-11 rounded-xl border border-white/10 px-5 text-sm font-medium text-white/60 transition hover:bg-white/5 hover:text-white"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-5 text-sm font-semibold text-[#171914] transition hover:bg-[#c7f66a]"
                                    >
                                        <Check size={16} />
                                        {editingNote ? "Save changes" : "Create note"}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function SidebarItem({
    icon,
    label,
    count,
    active,
    onClick,
}: {
    icon: React.ReactNode;
    label: string;
    count: number;
    active: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
                active
                    ? "bg-[#b7ed45]/10 font-medium text-[#b7ed45]"
                    : "text-white/50 hover:bg-white/[0.05] hover:text-white"
            )}
        >
            {icon}
            <span className="flex-1 text-left">{label}</span>
            <span
                className={cn(
                    "text-[11px]",
                    active ? "text-[#b7ed45]/70" : "text-white/25"
                )}
            >
                {count}
            </span>
        </button>
    );
}

function StatCard({
    label,
    value,
    icon,
    description,
}: {
    label: string;
    value: number;
    icon: React.ReactNode;
    description: string;
}) {
    return (
        <div className="rounded-2xl border border-white/[0.08] bg-[#171914] p-5 transition hover:border-white/15">
            <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-white/45">{label}</p>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b7ed45]/10 text-[#b7ed45]">
                    {icon}
                </div>
            </div>

            <div className="mt-5 flex items-end justify-between">
                <p className="text-3xl font-semibold tracking-tight">{value}</p>
                <p className="text-[11px] text-white/30">{description}</p>
            </div>
        </div>
    );
}
