// import { useMemo, useState, useEffect, type FormEvent } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import {
//     Archive,
//     ArrowUpRight,
//     Check,
//     Clock3,
//     FileText,
//     LayoutGrid,
//     LogOut,
//     Menu,
//     MoreHorizontal,
//     Pin,
//     Plus,
//     Search,
//     Settings,
//     Sparkles,
//     StickyNote,
//     Trash2,
//     X,
// } from "lucide-react";
// import {
//     getNotes,
//     createNote,
//     updateNote,
//     deleteNote as deleteNoteFromApi,
//     createNoteContent,
//     extractNoteText,
//     type ApiNote,
// } from "@/services/notesService";
// import { Link, useNavigate } from "react-router-dom";
// import { cn } from "@/lib/utils";
// import { useAuth } from "@/context/AuthContext";
// import { getApiErrorMessage } from "@/utils/apiError";


// type Category = "Personal" | "Work" | "Learning";

// type Note = {
//     id: string;
//     title: string;
//     content: string;
//     category: Category;
//     date: string;
//     color: string;
//     pinned: boolean;
//     archived: boolean;
// };

// type Filter = "all" | "pinned" | "archived";

// const mapApiNote = (note: ApiNote): Note => ({
//     id: note._id,
//     title: note.title,
//     content: extractNoteText(note.content),
//     category: note.category,
//     date: new Date(note.updatedAt).toLocaleDateString(),
//     color:
//         note.category === "Work"
//             ? "blue"
//             : note.category === "Learning"
//                 ? "purple"
//                 : "lime",
//     pinned: false,
//     archived: false,
// });




// const colorStyles: Record<string, string> = {
//     lime: "bg-[#b7ed45]/10 text-[#b7ed45] border-[#b7ed45]/15",
//     purple: "bg-purple-400/10 text-purple-300 border-purple-400/15",
//     orange: "bg-orange-400/10 text-orange-300 border-orange-400/15",
//     blue: "bg-sky-400/10 text-sky-300 border-sky-400/15",
//     pink: "bg-pink-400/10 text-pink-300 border-pink-400/15",
// };

// export default function Dashboard() {
//     const navigate = useNavigate();
//     const { user, logout } = useAuth();

//     const [notes, setNotes] = useState<Note[]>([]);
//     const [activeFilter, setActiveFilter] = useState<Filter>("all");
//     const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
//     const [search, setSearch] = useState("");
//     const [showModal, setShowModal] = useState(false);
//     const [editingNote, setEditingNote] = useState<Note | null>(null);
//     const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//     const [title, setTitle] = useState("");
//     const [content, setContent] = useState("");
//     const [category, setCategory] = useState<Category>("Personal");

//     const [loading, setLoading] = useState(true);
//     const [saving, setSaving] = useState(false);
//     const [error, setError] = useState("");

//     useEffect(() => {
//         let active = true;

//         const fetchNotes = async () => {
//             try {
//                 setLoading(true);
//                 setError("");

//                 const response = await getNotes();

//                 if (active) {
//                     setNotes(response.map(mapApiNote));
//                 }
//             } catch (err) {
//                 if (active) {
//                     setError(getApiErrorMessage(err, "Unable to load your notes."));
//                 }
//             } finally {
//                 if (active) {
//                     setLoading(false);
//                 }
//             }
//         };

//         void fetchNotes();

//         return () => {
//             active = false;
//         };
//     }, []);


//     const visibleNotes = useMemo(() => {
//         return notes.filter((note) => {
//             const matchesFilter =
//                 activeFilter === "all"
//                     ? !note.archived
//                     : activeFilter === "pinned"
//                         ? note.pinned && !note.archived
//                         : note.archived;

//             const matchesCategory = selectedCategory === "all" || note.category === selectedCategory;

//             const query = search.toLowerCase().trim();

//             const matchesSearch =
//                 !query ||
//                 note.title.toLowerCase().includes(query) ||
//                 note.content.toLowerCase().includes(query) ||
//                 note.category.toLowerCase().includes(query);

//             return matchesFilter && matchesSearch && matchesCategory;
//         });
//     }, [notes, activeFilter, search, selectedCategory]);

//     const pinnedCount = notes.filter(
//         (note) => note.pinned && !note.archived
//     ).length;

//     const openCreateModal = () => {
//         setEditingNote(null);
//         setTitle("");
//         setContent("");
//         setCategory("Personal");
//         setShowModal(true);
//     };

//     const openEditModal = (note: Note) => {
//         setEditingNote(note);
//         setTitle(note.title);
//         setContent(note.content);
//         setCategory(note.category);
//         setShowModal(true);
//     };

//     const closeModal = () => {
//         setShowModal(false);
//         setEditingNote(null);
//     };

//     const handleSaveNote = async (event: FormEvent<HTMLFormElement>) => {
//         event.preventDefault();
//         if (!title.trim() || !content.trim()) return;

//         try {
//             setSaving(true);
//             setError("");

//             const noteData = {
//                 title: title.trim(),
//                 content: createNoteContent(content.trim()),
//                 category,
//             };
//             if (editingNote) {
//                 const updatedNote = await updateNote(
//                     editingNote.id,
//                     noteData
//                 );

//                 setNotes((current) =>
//                     current.map((note) =>
//                         note.id === editingNote.id
//                             ? {
//                                 ...mapApiNote(updatedNote),
//                                 pinned: note.pinned,
//                                 archived: note.archived,
//                             }
//                             : note
//                     )
//                 );
//             } else {
//                 const createdNote = await createNote(noteData);

//                 setNotes((current) => [
//                     mapApiNote(createdNote),
//                     ...current,
//                 ]);

//                 setActiveFilter("all");
//                 setSelectedCategory("all");
//                 setSearch("");
//             }

//             closeModal();
//         } catch (err) {
//             setError(
//                 getApiErrorMessage(err, "Unable to save your note.")
//             );
//         } finally {
//             setSaving(false);
//         }

//     }

//     const togglePin = (id: string) => {
//         setNotes((current) =>
//             current.map((note) =>
//                 note.id === id ? { ...note, pinned: !note.pinned } : note
//             )
//         );
//     };

//     const toggleArchive = (id: string) => {
//         setNotes((current) =>
//             current.map((note) =>
//                 note.id === id ? { ...note, archived: !note.archived } : note
//             )
//         );
//     };


//     const handleDeleteNote = async (id: string) => {
//         try {
//             setError("");

//             await deleteNoteFromApi(id);

//             setNotes((current) =>
//                 current.filter((note) => note.id !== id)
//             );
//         } catch (err) {
//             setError(
//                 getApiErrorMessage(err, "Unable to delete this note.")
//             );
//         }
//     };


//     const sidebar = (
//         <div className="flex h-full flex-col">
//             <Link to="/dashboard" className="flex items-center gap-3 px-7 py-7">
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b7ed45] text-[#171914]">
//                     <StickyNote size={20} strokeWidth={2.3} />
//                 </div>
//                 <span className="text-lg font-semibold tracking-tight text-[#f1f1e9]">
//                     notely<span className="text-[#b7ed45]">.</span>
//                 </span>
//             </Link>

//             <div className="px-4">
//                 <button
//                     onClick={openCreateModal}
//                     className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#b7ed45] text-sm font-semibold text-[#171914] transition hover:bg-[#c7f66a]"
//                 >
//                     <Plus size={17} />
//                     New note
//                 </button>
//             </div>

//             <div className="mt-9 px-4">
//                 <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
//                     Workspace
//                 </p>

//                 <nav className="space-y-1">
//                     <SidebarItem
//                         active={activeFilter === "all"}
//                         icon={<LayoutGrid size={18} />}
//                         label="All notes"
//                         count={notes.filter((note) => !note.archived).length}
//                         onClick={() => {
//                             setActiveFilter("all");
//                             setSelectedCategory("all");
//                             setSearch("");
//                             setMobileMenuOpen(false);
//                         }}
//                     />

//                     <SidebarItem
//                         active={activeFilter === "pinned"}
//                         icon={<Pin size={18} />}
//                         label="Pinned"
//                         count={pinnedCount}
//                         onClick={() => {
//                             setActiveFilter("pinned");
//                             setMobileMenuOpen(false);
//                         }}
//                     />

//                     <SidebarItem
//                         active={activeFilter === "archived"}
//                         icon={<Archive size={18} />}
//                         label="Archive"
//                         count={notes.filter((note) => note.archived).length}
//                         onClick={() => {
//                             setActiveFilter("archived");
//                             setMobileMenuOpen(false);
//                         }}
//                     />
//                 </nav>
//             </div>

//             <div className="mt-9 px-4">
//                 <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
//                     Categories
//                 </p>

//                 <div className="space-y-1">
//                     {[
//                         { name: "Personal", color: "bg-orange-300" },
//                         { name: "Work", color: "bg-sky-300" },
//                         { name: "Learning", color: "bg-purple-300" },
//                     ].map((item) => (
//                         <button
//                             key={item.name}
//                             onClick={() => {
//                                 setSelectedCategory(item.name as Category);
//                                 setSearch("");
//                                 setActiveFilter("all");
//                                 setMobileMenuOpen(false);
//                             }}
//                             className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white"
//                         >
//                             <span className={cn("h-2 w-2 rounded-full", item.color)} />
//                             {item.name}
//                         </button>
//                     ))}
//                 </div>
//             </div>


//             <div className="mt-auto border-t border-white/[0.07] p-4">
//                 <button
//                     onClick={() => {
//                         navigate("/settings");
//                         setMobileMenuOpen(false);
//                     }}
//                     className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white"
//                 >
//                     <Settings size={18} />
//                     Settings
//                 </button>

//                 <button
//                     onClick={() => { logout(), navigate("/login", { replace: true }) }}
//                     className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white"
//                 >
//                     <LogOut size={18} />
//                     Sign out
//                 </button>

//                 <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
//                     <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#b7ed45]/15 text-xs font-semibold text-[#b7ed45]">
//                         SM
//                     </div>
//                     <div className="min-w-0 flex-1">
//                         <p className="truncate text-xs font-medium text-white/85">
//                             {user?.name || "User"}
//                         </p>
//                         <p className="truncate text-[10px] text-white/35">
//                             {user?.email || ""}
//                         </p>
//                     </div>
//                     <MoreHorizontal size={17} className="text-white/35" />
//                 </div>
//             </div>

//         </div>
//     );

//     return (
//         <div className="min-h-screen bg-[#10110f] text-[#f1f1e9]">
//             {/* Desktop sidebar */}
//             <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] border-r border-white/[0.07] bg-[#151713] lg:block">
//                 {sidebar}
//             </aside>

//             {/* Mobile sidebar */}
//             <AnimatePresence>
//                 {mobileMenuOpen && (
//                     <>
//                         <motion.button
//                             initial={{ opacity: 0 }}
//                             animate={{ opacity: 1 }}
//                             exit={{ opacity: 0 }}
//                             onClick={() => setMobileMenuOpen(false)}
//                             aria-label="Close navigation"
//                             className="fixed inset-0 z-40 bg-black/60 lg:hidden"
//                         />

//                         <motion.aside
//                             initial={{ x: -280 }}
//                             animate={{ x: 0 }}
//                             exit={{ x: -280 }}
//                             transition={{ duration: 0.25 }}
//                             className="fixed inset-y-0 left-0 z-50 w-[280px] border-r border-white/10 bg-[#151713] lg:hidden"
//                         >
//                             <button
//                                 onClick={() => setMobileMenuOpen(false)}
//                                 aria-label="Close menu"
//                                 className="absolute right-4 top-7 text-white/50 hover:text-white"
//                             >
//                                 <X size={20} />
//                             </button>
//                             {sidebar}
//                         </motion.aside>
//                     </>
//                 )}
//             </AnimatePresence>

//             {/* Main content */}
//             <main className="min-h-screen lg:ml-[260px]">
//                 {/* Top bar */}
//                 <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#10110f]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
//                     <div className="flex items-center gap-3">
//                         <button
//                             onClick={() => setMobileMenuOpen(true)}
//                             aria-label="Open navigation"
//                             className="rounded-lg p-2 text-white/60 hover:bg-white/5 lg:hidden"
//                         >
//                             <Menu size={21} />
//                         </button>

//                         <div>
//                             <p className="text-xs text-white/35">Workspace</p>
//                             <p className="text-sm font-medium">My notes</p>
//                         </div>
//                     </div>

//                     <div className="flex items-center gap-3 sm:gap-5">
//                         <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 sm:flex">
//                             <span className="h-1.5 w-1.5 rounded-full bg-[#b7ed45]" />
//                             <span className="text-[11px] text-white/45">
//                                 Synced with your workspace
//                             </span>
//                         </div>

//                         <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b7ed45]/20 bg-[#b7ed45]/10 text-xs font-semibold text-[#b7ed45]">
//                             SM
//                         </div>
//                     </div>
//                 </header>

//                 <div className="mx-auto max-w-[1400px] px-5 py-9 sm:px-8 sm:py-11 lg:px-10">
//                     {/* Welcome */}
//                     <motion.section
//                         initial={{ opacity: 0, y: 12 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.45 }}
//                         className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
//                     >
//                         <div>
//                             <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#b7ed45]">
//                                 <Sparkles size={14} />
//                                 YOUR PERSONAL WORKSPACE
//                             </div>

//                             <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
//                                 Good to see you again.
//                             </h1>

//                             <p className="mt-2 text-sm text-white/40">
//                                 Keep your thoughts organized and your ideas moving.
//                             </p>
//                         </div>

//                         <button
//                             onClick={openCreateModal}
//                             className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-5 text-sm font-semibold text-[#171914] transition hover:bg-[#c7f66a]"
//                         >
//                             <Plus size={17} />
//                             Create a note
//                         </button>
//                     </motion.section>

//                     {/* Overview cards */}
//                     <section className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
//                         <StatCard
//                             label="Total notes"
//                             value={notes.filter((note) => !note.archived).length}
//                             icon={<FileText size={18} />}
//                             description="In your workspace"
//                         />

//                         <StatCard
//                             label="Pinned notes"
//                             value={pinnedCount}
//                             icon={<Pin size={18} />}
//                             description="Your important notes"
//                         />

//                         <StatCard
//                             label="Archived"
//                             value={notes.filter((note) => note.archived).length}
//                             icon={<Archive size={18} />}
//                             description="Kept for later"
//                         />
//                     </section>

//                     {/* Notes toolbar */}
//                     <section className="mt-12">
//                         <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//                             <div>
//                                 <h2 className="text-xl font-semibold tracking-tight">
//                                     {activeFilter === "all"
//                                         ? "All notes"
//                                         : activeFilter === "pinned"
//                                             ? "Pinned notes"
//                                             : "Archived notes"}
//                                 </h2>
//                                 <p className="mt-1 text-xs text-white/35">
//                                     {visibleNotes.length}{" "}
//                                     {visibleNotes.length === 1 ? "note" : "notes"} found
//                                 </p>
//                             </div>

//                             <div className="relative w-full sm:max-w-[280px]">
//                                 <Search
//                                     size={17}
//                                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30"
//                                 />
//                                 <input
//                                     type="search"
//                                     value={search}
//                                     onChange={(event) => setSearch(event.target.value)}
//                                     placeholder="Search your notes..."
//                                     aria-label="Search notes"
//                                     className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.035] pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#b7ed45]/50"
//                                 />
//                             </div>
//                         </div>

//                         {/* Filter tabs */}
//                         <div className="mt-6 flex gap-2 overflow-x-auto border-b border-white/[0.07]">
//                             {[
//                                 { id: "all", label: "All notes" },
//                                 { id: "pinned", label: "Pinned" },
//                                 { id: "archived", label: "Archived" },
//                             ].map((filter) => (
//                                 <button
//                                     key={filter.id}
//                                     onClick={() => setActiveFilter(filter.id as Filter)}
//                                     className={cn(
//                                         "relative whitespace-nowrap px-4 pb-3 text-xs font-medium transition",
//                                         activeFilter === filter.id
//                                             ? "text-[#b7ed45]"
//                                             : "text-white/40 hover:text-white/75"
//                                     )}
//                                 >
//                                     {filter.label}
//                                     {activeFilter === filter.id && (
//                                         <motion.span
//                                             layoutId="activeTab"
//                                             className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#b7ed45]"
//                                         />
//                                     )}
//                                 </button>
//                             ))}
//                         </div>

//                         {/* Notes grid */}
//                         {visibleNotes.length > 0 ? (
//                             <motion.div
//                                 layout
//                                 className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
//                             >
//                                 <AnimatePresence mode="popLayout">
//                                     {visibleNotes.map((note) => (
//                                         <motion.article
//                                             layout
//                                             key={note.id}
//                                             initial={{ opacity: 0, y: 12 }}
//                                             animate={{ opacity: 1, y: 0 }}
//                                             exit={{ opacity: 0, scale: 0.96 }}
//                                             transition={{ duration: 0.2 }}
//                                             className="group flex min-h-[235px] flex-col rounded-2xl border border-white/[0.08] bg-[#171914] p-5 transition hover:-translate-y-1 hover:border-white/15 hover:bg-[#1b1e17]"
//                                         >
//                                             <div className="flex items-center justify-between">
//                                                 <span
//                                                     className={cn(
//                                                         "rounded-md border px-2.5 py-1 text-[10px] font-medium",
//                                                         colorStyles[note.color] || colorStyles.lime
//                                                     )}
//                                                 >
//                                                     {note.category}
//                                                 </span>

//                                                 <div className="flex items-center gap-1">
//                                                     <button
//                                                         onClick={() => togglePin(note.id)}
//                                                         aria-label={
//                                                             note.pinned ? "Unpin note" : "Pin note"
//                                                         }
//                                                         title={note.pinned ? "Unpin note" : "Pin note"}
//                                                         className={cn(
//                                                             "rounded-lg p-2 transition hover:bg-white/10",
//                                                             note.pinned
//                                                                 ? "text-[#b7ed45]"
//                                                                 : "text-white/30 hover:text-white"
//                                                         )}
//                                                     >
//                                                         <Pin size={15} />
//                                                     </button>

//                                                     <button
//                                                         onClick={() => openEditModal(note)}
//                                                         aria-label="Edit note"
//                                                         title="Edit note"
//                                                         className="rounded-lg p-2 text-white/30 transition hover:bg-white/10 hover:text-white"
//                                                     >
//                                                         <MoreHorizontal size={17} />
//                                                     </button>
//                                                 </div>
//                                             </div>

//                                             <button
//                                                 onClick={() => openEditModal(note)}
//                                                 className="mt-5 text-left"
//                                             >
//                                                 <h3 className="text-base font-semibold leading-6 text-white/90 transition group-hover:text-[#b7ed45]">
//                                                     {note.title}
//                                                 </h3>

//                                                 <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/40">
//                                                     {note.content}
//                                                 </p>
//                                             </button>

//                                             <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-4">
//                                                 <span className="flex items-center gap-1.5 text-[11px] text-white/30">
//                                                     <Clock3 size={13} />
//                                                     {note.date}
//                                                 </span>

//                                                 <div className="flex items-center gap-1">
//                                                     <button
//                                                         onClick={() => toggleArchive(note.id)}
//                                                         title={note.archived ? "Restore note" : "Archive note"}
//                                                         aria-label={note.archived ? "Restore note" : "Archive note"}
//                                                         className="rounded-lg p-2 text-white/30 transition hover:bg-white/10 hover:text-white"
//                                                     >
//                                                         {note.archived ? (
//                                                             <ArrowUpRight size={15} />
//                                                         ) : (
//                                                             <Archive size={15} />
//                                                         )}
//                                                     </button>

//                                                     <button
//                                                         onClick={() => handleDeleteNote(note.id)}
//                                                         title="Delete note"
//                                                         aria-label="Delete note"
//                                                         className="rounded-lg p-2 text-white/30 transition hover:bg-red-500/10 hover:text-red-400"
//                                                     >
//                                                         <Trash2 size={15} />
//                                                     </button>
//                                                 </div>
//                                             </div>
//                                         </motion.article>
//                                     ))}
//                                 </AnimatePresence>
//                             </motion.div>
//                         ) : (
//                             <div className="mt-6 flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-6 text-center">
//                                 <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] text-white/40">
//                                     <StickyNote size={25} />
//                                 </div>

//                                 <h3 className="text-base font-semibold">
//                                     No notes found
//                                 </h3>

//                                 <p className="mt-2 max-w-xs text-sm leading-6 text-white/35">
//                                     {search
//                                         ? "Try a different search term."
//                                         : "This space is waiting for your next idea."}
//                                 </p>

//                                 {!search && (
//                                     <button
//                                         onClick={openCreateModal}
//                                         className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#b7ed45] hover:text-[#c7f66a]"
//                                     >
//                                         <Plus size={16} />
//                                         Create your first note
//                                     </button>
//                                 )}
//                             </div>
//                         )}
//                     </section>

//                     <footer className="mt-16 border-t border-white/[0.07] py-6 text-center text-[11px] text-white/25">
//                         Made for your thoughts. © 2026 Notely.
//                     </footer>
//                 </div>
//             </main>

//             {/* Create / Edit modal */}
//             <AnimatePresence>
//                 {showModal && (
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
//                         onMouseDown={(event) => {
//                             if (event.target === event.currentTarget) closeModal();
//                         }}
//                     >
//                         <motion.div
//                             initial={{ opacity: 0, y: 18, scale: 0.98 }}
//                             animate={{ opacity: 1, y: 0, scale: 1 }}
//                             exit={{ opacity: 0, y: 12, scale: 0.98 }}
//                             className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#191c16] p-6 shadow-2xl sm:p-7"
//                         >
//                             <div className="mb-6 flex items-start justify-between">
//                                 <div>
//                                     <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b7ed45]">
//                                         Your workspace
//                                     </p>
//                                     <h2 className="mt-2 text-xl font-semibold">
//                                         {editingNote ? "Edit note" : "Create a new note"}
//                                     </h2>
//                                     <p className="mt-1 text-xs text-white/35">
//                                         Capture a thought before it gets away.
//                                     </p>
//                                 </div>

//                                 <button
//                                     onClick={closeModal}
//                                     aria-label="Close dialog"
//                                     className="rounded-lg p-2 text-white/40 transition hover:bg-white/10 hover:text-white"
//                                 >
//                                     <X size={19} />
//                                 </button>
//                             </div>

//                             <form onSubmit={handleSaveNote} className="space-y-5">
//                                 <div>
//                                     <label
//                                         htmlFor="note-title"
//                                         className="mb-2 block text-xs font-medium text-white/65"
//                                     >
//                                         Note title
//                                     </label>
//                                     <input
//                                         id="note-title"
//                                         autoFocus
//                                         required
//                                         maxLength={100}
//                                         value={title}
//                                         onChange={(event) => setTitle(event.target.value)}
//                                         placeholder="Give your note a title"
//                                         className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#b7ed45]/60"
//                                     />
//                                 </div>

//                                 <div>
//                                     <label
//                                         htmlFor="note-category"
//                                         className="mb-2 block text-xs font-medium text-white/65"
//                                     >
//                                         Category
//                                     </label>
//                                     <select
//                                         id="note-category"
//                                         value={category}
//                                         onChange={(event) => setCategory(event.target.value as Category)}
//                                         className="h-12 w-full rounded-xl border border-white/10 bg-[#20231c] px-4 text-sm text-white outline-none focus:border-[#b7ed45]/60"
//                                     >
//                                         <option value="Personal">Personal</option>
//                                         <option value="Work">Work</option>
//                                         <option value="Learning">Learning</option>
//                                     </select>
//                                 </div>

//                                 <div>
//                                     <label
//                                         htmlFor="note-content"
//                                         className="mb-2 block text-xs font-medium text-white/65"
//                                     >
//                                         Your thoughts
//                                     </label>
//                                     <textarea
//                                         id="note-content"
//                                         required
//                                         rows={6}
//                                         maxLength={5000}
//                                         value={content}
//                                         onChange={(event) => setContent(event.target.value)}
//                                         placeholder="Start writing..."
//                                         className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-white outline-none placeholder:text-white/25 focus:border-[#b7ed45]/60"
//                                     />
//                                 </div>

//                                 <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
//                                     <button
//                                         type="button"
//                                         onClick={closeModal}
//                                         className="h-11 rounded-xl border border-white/10 px-5 text-sm font-medium text-white/60 transition hover:bg-white/5 hover:text-white"
//                                     >
//                                         Cancel
//                                     </button>

//                                     <button
//                                         type="submit"
//                                         disabled={saving}
//                                         className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-5 text-sm font-semibold text-[#171914] transition hover:bg-[#c7f66a] disabled:cursor-not-allowed disabled:opacity-60"
//                                     >
//                                         <Check size={16} />
//                                         {saving
//                                             ? "Saving..."
//                                             : editingNote
//                                                 ? "Save changes"
//                                                 : "Create note"}
//                                     </button>
//                                 </div>
//                             </form>
//                         </motion.div>
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </div>
//     );
// }

// function SidebarItem({
//     icon,
//     label,
//     count,
//     active,
//     onClick,
// }: {
//     icon: React.ReactNode;
//     label: string;
//     count: number;
//     active: boolean;
//     onClick: () => void;
// }) {
//     return (
//         <button
//             onClick={onClick}
//             className={cn(
//                 "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
//                 active
//                     ? "bg-[#b7ed45]/10 font-medium text-[#b7ed45]"
//                     : "text-white/50 hover:bg-white/[0.05] hover:text-white"
//             )}
//         >
//             {icon}
//             <span className="flex-1 text-left">{label}</span>
//             <span
//                 className={cn(
//                     "text-[11px]",
//                     active ? "text-[#b7ed45]/70" : "text-white/25"
//                 )}
//             >
//                 {count}
//             </span>
//         </button>
//     );
// }

// function StatCard({
//     label,
//     value,
//     icon,
//     description,
// }: {
//     label: string;
//     value: number;
//     icon: React.ReactNode;
//     description: string;
// }) {
//     return (
//         <div className="rounded-2xl border border-white/[0.08] bg-[#171914] p-5 transition hover:border-white/15">
//             <div className="flex items-center justify-between">
//                 <p className="text-xs font-medium text-white/45">{label}</p>
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b7ed45]/10 text-[#b7ed45]">
//                     {icon}
//                 </div>
//             </div>

//             <div className="mt-5 flex items-end justify-between">
//                 <p className="text-3xl font-semibold tracking-tight">{value}</p>
//                 <p className="text-[11px] text-white/30">{description}</p>
//             </div>
//         </div>
//     );
// }

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Archive,
  ArrowUpRight,
  Bold,
  Check,
  Clock3,
  FileText,
  Heading1,
  Heading2,
  Italic,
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
  Underline as UnderlineIcon,
  X,
} from "lucide-react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import type { JSONContent } from "@tiptap/core";
import { Link, useNavigate } from "react-router-dom";

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote as deleteNoteFromApi,
  extractNoteText,
  type ApiNote,
  type CreateNoteData,
} from "@/services/notesService";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { getApiErrorMessage } from "@/utils/apiError";

type Category = "Personal" | "Work" | "Learning";
type Filter = "all" | "pinned" | "archived";

type Note = {
  id: string;
  title: string;
  content: JSONContent;
  contentText: string;
  category: Category;
  date: string;
  color: string;
  pinned: boolean;
  archived: boolean;
};

const EMPTY_DOCUMENT: JSONContent = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

const categoryColor: Record<Category, string> = {
  Personal: "lime",
  Work: "blue",
  Learning: "purple",
};

const colorStyles: Record<string, string> = {
  lime: "bg-[#b7ed45]/10 text-[#b7ed45] border-[#b7ed45]/15",
  purple: "bg-purple-400/10 text-purple-300 border-purple-400/15",
  blue: "bg-sky-400/10 text-sky-300 border-sky-400/15",
};

function normalizeContent(content: Record<string, unknown> | JSONContent): JSONContent {
  const value = content as JSONContent;

  // Existing notes created with the old textarea already use a ProseMirror-like
  // document structure. Convert older { text: "..." } values as well.
  if (value.type === "doc" && Array.isArray(value.content)) {
    return value;
  }

  const legacyText = typeof (content as Record<string, unknown>).text === "string"
    ? String((content as Record<string, unknown>).text)
    : extractNoteText(content as Record<string, unknown>);

  return {
    type: "doc",
    content: legacyText
      ? [{ type: "paragraph", content: [{ type: "text", text: legacyText }] }]
      : [{ type: "paragraph" }],
  };
}

function mapApiNote(note: ApiNote): Note {
  const richContent = normalizeContent(note.content);

  return {
    id: note._id,
    title: note.title,
    content: richContent,
    contentText: extractNoteText(note.content),
    category: note.category,
    date: new Date(note.updatedAt).toLocaleDateString(),
    color: categoryColor[note.category],
    pinned: false,
    archived: false,
  };
}

function getInitials(name?: string) {
  if (!name?.trim()) return "U";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [notes, setNotes] = useState<Note[]>([]);
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [editorContent, setEditorContent] = useState<JSONContent>(EMPTY_DOCUMENT);
  const [category, setCategory] = useState<Category>("Personal");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadNotes() {
      try {
        setLoading(true);
        setError("");
        const result = await getNotes();
        if (isActive) setNotes(result.map(mapApiNote));
      } catch (err) {
        if (isActive) setError(getApiErrorMessage(err, "Unable to load your notes."));
      } finally {
        if (isActive) setLoading(false);
      }
    }

    void loadNotes();
    return () => {
      isActive = false;
    };
  }, []);

  const visibleNotes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return notes.filter((note) => {
      const matchesFilter =
        activeFilter === "all"
          ? !note.archived
          : activeFilter === "pinned"
            ? note.pinned && !note.archived
            : note.archived;

      const matchesCategory =
        selectedCategory === "all" || note.category === selectedCategory;

      const matchesSearch =
        !query ||
        note.title.toLowerCase().includes(query) ||
        note.contentText.toLowerCase().includes(query) ||
        note.category.toLowerCase().includes(query);

      return matchesFilter && matchesCategory && matchesSearch;
    });
  }, [notes, activeFilter, selectedCategory, search]);

  const pinnedCount = notes.filter((note) => note.pinned && !note.archived).length;
  const activeCount = notes.filter((note) => !note.archived).length;
  const archivedCount = notes.filter((note) => note.archived).length;

  const openCreateModal = useCallback(() => {
    setEditingNote(null);
    setTitle("");
    setEditorContent(EMPTY_DOCUMENT);
    setCategory("Personal");
    setError("");
    setShowModal(true);
  }, []);

  const openEditModal = useCallback((note: Note) => {
    setEditingNote(note);
    setTitle(note.title);
    setEditorContent(note.content);
    setCategory(note.category);
    setError("");
    setShowModal(true);
  }, []);

  const closeModal = () => {
    if (saving) return;
    setShowModal(false);
    setEditingNote(null);
  };

  const handleEditorChange = useCallback((content: JSONContent) => {
    setEditorContent(content);
  }, []);

  const handleSaveNote = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const plainText = extractNoteText(editorContent as Record<string, unknown>).trim();
    if (!title.trim() || !plainText) {
      setError("Please add a title and some note content.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      // The API stores content as MongoDB Mixed, so TipTap's JSON document
      // (including marks and heading nodes) is persisted without flattening.
      const noteData = {
        title: title.trim(),
        content: editorContent,
        category,
      } as CreateNoteData;

      if (editingNote) {
        const updated = await updateNote(editingNote.id, noteData);
        setNotes((current) =>
          current.map((note) =>
            note.id === editingNote.id
              ? {
                  ...mapApiNote(updated),
                  pinned: note.pinned,
                  archived: note.archived,
                }
              : note,
          ),
        );
      } else {
        const created = await createNote(noteData);
        setNotes((current) => [mapApiNote(created), ...current]);
        setActiveFilter("all");
        setSelectedCategory("all");
        setSearch("");
      }

      setShowModal(false);
      setEditingNote(null);
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to save your note."));
    } finally {
      setSaving(false);
    }
  };

  // Pin and archive are currently client-side only because the existing API
  // does not expose persistent fields/endpoints for these actions.
  const togglePin = (id: string) => {
    setNotes((current) =>
      current.map((note) => note.id === id ? { ...note, pinned: !note.pinned } : note),
    );
  };

  const toggleArchive = (id: string) => {
    setNotes((current) =>
      current.map((note) => note.id === id ? { ...note, archived: !note.archived } : note),
    );
  };

  const handleDeleteNote = async (id: string) => {
    const confirmed = window.confirm("Delete this note? This action cannot be undone.");
    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      await deleteNoteFromApi(id);
      setNotes((current) => current.filter((note) => note.id !== id));
    } catch (err) {
      setError(getApiErrorMessage(err, "Unable to delete this note."));
    } finally {
      setDeletingId(null);
    }
  };

  const signOut = async () => {
    await logout();
    navigate("/login", { replace: true });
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
          type="button"
          onClick={() => { openCreateModal(); setMobileMenuOpen(false); }}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#b7ed45] text-sm font-semibold text-[#171914] transition hover:bg-[#c7f66a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7ed45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151713]"
        >
          <Plus size={17} /> New note
        </button>
      </div>

      <div className="mt-9 px-4">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
          Workspace
        </p>
        <nav aria-label="Workspace filters" className="space-y-1">
          <SidebarItem
            active={activeFilter === "all" && selectedCategory === "all"}
            icon={<LayoutGrid size={18} />}
            label="All notes"
            count={activeCount}
            onClick={() => {
              setActiveFilter("all");
              setSelectedCategory("all");
              setSearch("");
              setMobileMenuOpen(false);
            }}
          />
          <SidebarItem
            active={activeFilter === "pinned"}
            icon={<Pin size={18} />}
            label="Pinned"
            count={pinnedCount}
            onClick={() => { setActiveFilter("pinned"); setMobileMenuOpen(false); }}
          />
          <SidebarItem
            active={activeFilter === "archived"}
            icon={<Archive size={18} />}
            label="Archive"
            count={archivedCount}
            onClick={() => { setActiveFilter("archived"); setMobileMenuOpen(false); }}
          />
        </nav>
      </div>

      <div className="mt-9 px-4">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
          Categories
        </p>
        <div className="space-y-1">
          {([
            { name: "Personal" as const, color: "bg-orange-300" },
            { name: "Work" as const, color: "bg-sky-300" },
            { name: "Learning" as const, color: "bg-purple-300" },
          ]).map((item) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={selectedCategory === item.name}
              onClick={() => {
                setSelectedCategory(item.name);
                setSearch("");
                setActiveFilter("all");
                setMobileMenuOpen(false);
              }}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition hover:bg-white/[0.05] hover:text-white",
                selectedCategory === item.name ? "bg-white/[0.05] text-white" : "text-white/50",
              )}
            >
              <span className={cn("h-2 w-2 rounded-full", item.color)} />
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto border-t border-white/[0.07] p-4">
        <button
          type="button"
          onClick={() => { navigate("/settings"); setMobileMenuOpen(false); }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white"
        >
          <Settings size={18} /> Settings
        </button>
        <button
          type="button"
          onClick={() => void signOut()}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/50 transition hover:bg-white/[0.05] hover:text-white"
        >
          <LogOut size={18} /> Sign out
        </button>

        <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
          <Avatar name={user?.name} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-white/85">{user?.name || "User"}</p>
            <p className="truncate text-[10px] text-white/35">{user?.email || ""}</p>
          </div>
          <MoreHorizontal size={17} className="text-white/35" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#10110f] text-[#f1f1e9]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] border-r border-white/[0.07] bg-[#151713] lg:block">
        {sidebar}
      </aside>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.button
              type="button"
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
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="absolute right-4 top-7 z-10 text-white/50 hover:text-white"
              >
                <X size={20} />
              </button>
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="min-h-screen lg:ml-[260px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#10110f]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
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
              <span className={cn("h-1.5 w-1.5 rounded-full", loading ? "bg-amber-400" : "bg-[#b7ed45]")} />
              <span className="text-[11px] text-white/45">
                {loading ? "Loading workspace..." : "Workspace connected"}
              </span>
            </div>
            <Avatar name={user?.name} />
          </div>
        </header>

        <div className="mx-auto max-w-[1400px] px-5 py-9 sm:px-8 sm:py-11 lg:px-10">
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
          >
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#b7ed45]">
                <Sparkles size={14} /> YOUR PERSONAL WORKSPACE
              </div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Good to see you{user?.name ? `, ${user.name.split(" ")[0]}` : " again"}.
              </h1>
              <p className="mt-2 text-sm text-white/40">
                Keep your thoughts organized and your ideas moving.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateModal}
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-5 text-sm font-semibold text-[#171914] transition hover:bg-[#c7f66a]"
            >
              <Plus size={17} /> Create a note
            </button>
          </motion.section>

          {error && (
            <div role="alert" className="mt-6 flex items-start justify-between gap-4 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              <span>{error}</span>
              <button type="button" onClick={() => setError("")} aria-label="Dismiss error">
                <X size={17} />
              </button>
            </div>
          )}

          <section className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard label="Total notes" value={activeCount} icon={<FileText size={18} />} description="In your workspace" />
            <StatCard label="Pinned notes" value={pinnedCount} icon={<Pin size={18} />} description="Your important notes" />
            <StatCard label="Archived" value={archivedCount} icon={<Archive size={18} />} description="Kept for later" />
          </section>

          <section className="mt-12">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  {activeFilter === "all" ? (selectedCategory === "all" ? "All notes" : `${selectedCategory} notes`) : activeFilter === "pinned" ? "Pinned notes" : "Archived notes"}
                </h2>
                <p className="mt-1 text-xs text-white/35">
                  {visibleNotes.length} {visibleNotes.length === 1 ? "note" : "notes"} found
                </p>
              </div>
              <div className="relative w-full sm:max-w-[280px]">
                <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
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

            <div className="mt-6 flex gap-2 overflow-x-auto border-b border-white/[0.07]">
              {([
                { id: "all", label: "All notes" },
                { id: "pinned", label: "Pinned" },
                { id: "archived", label: "Archived" },
              ] as const).map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "relative whitespace-nowrap px-4 pb-3 text-xs font-medium transition",
                    activeFilter === filter.id ? "text-[#b7ed45]" : "text-white/40 hover:text-white/75",
                  )}
                >
                  {filter.label}
                  {activeFilter === filter.id && (
                    <motion.span layoutId="activeTab" className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#b7ed45]" />
                  )}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="Loading notes">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="min-h-[235px] animate-pulse rounded-2xl border border-white/[0.06] bg-[#171914] p-5">
                    <div className="h-5 w-20 rounded bg-white/10" />
                    <div className="mt-8 h-4 w-2/3 rounded bg-white/10" />
                    <div className="mt-4 h-3 w-full rounded bg-white/[0.06]" />
                    <div className="mt-2 h-3 w-4/5 rounded bg-white/[0.06]" />
                  </div>
                ))}
              </div>
            ) : visibleNotes.length > 0 ? (
              <motion.div layout className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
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
                        <span className={cn("rounded-md border px-2.5 py-1 text-[10px] font-medium", colorStyles[note.color])}>
                          {note.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => togglePin(note.id)}
                            aria-label={note.pinned ? "Unpin note" : "Pin note"}
                            title={note.pinned ? "Unpin note" : "Pin note"}
                            className={cn("rounded-lg p-2 transition hover:bg-white/10", note.pinned ? "text-[#b7ed45]" : "text-white/30 hover:text-white")}
                          >
                            <Pin size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(note)}
                            aria-label="Edit note"
                            title="Edit note"
                            className="rounded-lg p-2 text-white/30 transition hover:bg-white/10 hover:text-white"
                          >
                            <MoreHorizontal size={17} />
                          </button>
                        </div>
                      </div>

                      <button type="button" onClick={() => openEditModal(note)} className="mt-5 text-left">
                        <h3 className="text-base font-semibold leading-6 text-white/90 transition group-hover:text-[#b7ed45]">
                          {note.title}
                        </h3>
                        <p className="mt-3 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-white/40">
                          {note.contentText || "No text content"}
                        </p>
                      </button>

                      <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-4">
                        <span className="flex items-center gap-1.5 text-[11px] text-white/30">
                          <Clock3 size={13} /> {note.date}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => toggleArchive(note.id)}
                            title={note.archived ? "Restore note" : "Archive note"}
                            aria-label={note.archived ? "Restore note" : "Archive note"}
                            className="rounded-lg p-2 text-white/30 transition hover:bg-white/10 hover:text-white"
                          >
                            {note.archived ? <ArrowUpRight size={15} /> : <Archive size={15} />}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteNote(note.id)}
                            disabled={deletingId === note.id}
                            title="Delete note"
                            aria-label="Delete note"
                            className="rounded-lg p-2 text-white/30 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
                          >
                            {deletingId === note.id ? <span className="text-xs">...</span> : <Trash2 size={15} />}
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
                  {search ? "No matching notes" : "No notes found"}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-white/35">
                  {search ? "Try a different search term." : "This space is waiting for your next idea."}
                </p>
                {!search && activeFilter !== "archived" && (
                  <button type="button" onClick={openCreateModal} className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#b7ed45] hover:text-[#c7f66a]">
                    <Plus size={16} /> Create your first note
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
              role="dialog"
              aria-modal="true"
              aria-labelledby="note-dialog-title"
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#191c16] p-6 shadow-2xl sm:p-7"
            >
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b7ed45]">Your workspace</p>
                  <h2 id="note-dialog-title" className="mt-2 text-xl font-semibold">
                    {editingNote ? "Edit note" : "Create a new note"}
                  </h2>
                  <p className="mt-1 text-xs text-white/35">Format your thoughts and keep everything organized.</p>
                </div>
                <button type="button" onClick={closeModal} aria-label="Close dialog" className="rounded-lg p-2 text-white/40 transition hover:bg-white/10 hover:text-white">
                  <X size={19} />
                </button>
              </div>

              <form onSubmit={handleSaveNote} className="space-y-5">
                <div>
                  <label htmlFor="note-title" className="mb-2 block text-xs font-medium text-white/65">Note title</label>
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
                  <label htmlFor="note-category" className="mb-2 block text-xs font-medium text-white/65">Category</label>
                  <select
                    id="note-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value as Category)}
                    className="h-12 w-full rounded-xl border border-white/10 bg-[#20231c] px-4 text-sm text-white outline-none focus:border-[#b7ed45]/60"
                  >
                    <option value="Personal">Personal</option>
                    <option value="Work">Work</option>
                    <option value="Learning">Learning</option>
                  </select>
                </div>

                <div>
                  <span className="mb-2 block text-xs font-medium text-white/65">Your thoughts</span>
                  <RichTextEditor
                    key={editingNote?.id ?? "new-note"}
                    initialContent={editorContent}
                    onChange={handleEditorChange}
                  />
                  <p className="mt-2 text-[11px] text-white/30">
                    Select text to apply formatting. Use headings to structure longer notes.
                  </p>
                </div>

                {error && <p role="alert" className="rounded-lg bg-red-400/10 px-3 py-2 text-xs text-red-200">{error}</p>}

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                  <button type="button" onClick={closeModal} disabled={saving} className="h-11 rounded-xl border border-white/10 px-5 text-sm font-medium text-white/60 transition hover:bg-white/5 hover:text-white disabled:opacity-50">
                    Cancel
                  </button>
                  <button type="submit" disabled={saving || !title.trim()} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#b7ed45] px-5 text-sm font-semibold text-[#171914] transition hover:bg-[#c7f66a] disabled:cursor-not-allowed disabled:opacity-60">
                    <Check size={16} /> {saving ? "Saving..." : editingNote ? "Save changes" : "Create note"}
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

function RichTextEditor({
  initialContent,
  onChange,
}: {
  initialContent: JSONContent;
  onChange: (content: JSONContent) => void;
}) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2] },
      }),
      Underline,
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        class: "min-h-[220px] max-h-[42vh] overflow-y-auto px-4 py-3 text-sm leading-7 text-white/85 outline-none [&_h1]:mb-3 [&_h1]:mt-4 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mb-2 [&_h2]:mt-3 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-6",
        "aria-label": "Note content editor",
      },
    },
    onUpdate: ({ editor: currentEditor }) => onChange(currentEditor.getJSON()),
  });

  if (!editor) {
    return <div className="min-h-[260px] animate-pulse rounded-xl border border-white/10 bg-white/[0.03]" />;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.035] focus-within:border-[#b7ed45]/60">
      <div className="flex flex-wrap items-center gap-1 border-b border-white/10 p-2" role="toolbar" aria-label="Text formatting">
        <ToolbarButton editor={editor} label="Bold" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold size={16} />
        </ToolbarButton>
        <ToolbarButton editor={editor} label="Italic" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic size={16} />
        </ToolbarButton>
        <ToolbarButton editor={editor} label="Underline" active={editor.isActive("underline")} onClick={() => editor.chain().focus().toggleUnderline().run()}>
          <UnderlineIcon size={16} />
        </ToolbarButton>
        <span className="mx-1 h-5 w-px bg-white/10" />
        <ToolbarButton editor={editor} label="Heading 1" active={editor.isActive("heading", { level: 1 })} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
          <Heading1 size={17} />
        </ToolbarButton>
        <ToolbarButton editor={editor} label="Heading 2" active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
          <Heading2 size={17} />
        </ToolbarButton>
        <span className="mx-1 h-5 w-px bg-white/10" />
        <ToolbarButton editor={editor} label="Paragraph" active={editor.isActive("paragraph")} onClick={() => editor.chain().focus().setParagraph().run()}>
          <span className="px-1 text-xs font-semibold">P</span>
        </ToolbarButton>
        <ToolbarButton editor={editor} label="Bullet list" active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()}>
          <span className="px-1 text-xs font-semibold">• List</span>
        </ToolbarButton>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}

function ToolbarButton({
  label,
  active,
  onClick,
  children,
}: {
  editor: Editor;
  label: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex h-8 min-w-8 items-center justify-center rounded-md px-2 transition",
        active ? "bg-[#b7ed45]/15 text-[#b7ed45]" : "text-white/55 hover:bg-white/10 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}

function Avatar({ name }: { name?: string }) {
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#b7ed45]/20 bg-[#b7ed45]/10 text-xs font-semibold text-[#b7ed45]">
      {getInitials(name)}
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
  icon: ReactNode;
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
        active ? "bg-[#b7ed45]/10 font-medium text-[#b7ed45]" : "text-white/50 hover:bg-white/[0.05] hover:text-white",
      )}
    >
      {icon}
      <span className="flex-1 text-left">{label}</span>
      <span className={cn("text-[11px]", active ? "text-[#b7ed45]/70" : "text-white/25")}>{count}</span>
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
  icon: ReactNode;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#171914] p-5 transition hover:border-white/15">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-white/45">{label}</p>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b7ed45]/10 text-[#b7ed45]">{icon}</div>
      </div>
      <div className="mt-5 flex items-end justify-between">
        <p className="text-3xl font-semibold tracking-tight">{value}</p>
        <p className="text-[11px] text-white/30">{description}</p>
      </div>
    </div>
  );
}
