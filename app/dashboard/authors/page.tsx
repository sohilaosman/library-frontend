// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   PenTool,
//   Search,
//   BookOpen,
//   UsersRound,
//   Eye,
//   Plus,
//   Pencil,
//   Trash2,
//   X,
//   Save,
//   ExternalLink,
//   XCircle,
//   Calendar,
//   Library,
//   CheckCircle,
//   AlertCircle,
//   ArrowRight,
//   Sparkles,
//   Feather,
//   Clock,
// } from "lucide-react";

// import { authorService } from "@/services/author.service";
// import { bookService } from "@/services/book.service";
// import { Author } from "@/types/author";
// import { Book } from "@/types/book";

// export default function AuthorsPage() {
//   const [authors, setAuthors] = useState<Author[]>([]);
//   const [filteredAuthors, setFilteredAuthors] = useState<Author[]>([]);

//   const [role, setRole] = useState("");
//   const isAdmin = role === "Admin";

//   const [searchTerm, setSearchTerm] = useState("");

//   const [pageNumber, setPageNumber] = useState(1);
//   const [pageSize, setPageSize] = useState(5);
//   const [totalCount, setTotalCount] = useState(0);
//   const [totalPages, setTotalPages] = useState(1);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [showAddForm, setShowAddForm] = useState(false);
//   const [creating, setCreating] = useState(false);
//   const [name, setName] = useState("");

//   const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
//   const [editName, setEditName] = useState("");
//   const [updating, setUpdating] = useState(false);

//   const [deletingId, setDeletingId] = useState<number | null>(null);

//   const [selectedAuthorName, setSelectedAuthorName] = useState("");
//   const [authorBooks, setAuthorBooks] = useState<Book[]>([]);
//   const [booksLoading, setBooksLoading] = useState(false);
//   const [booksError, setBooksError] = useState("");
//   const [showAuthorBooks, setShowAuthorBooks] = useState(false);

//   const fetchAuthors = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const data = await authorService.getPaginated(pageNumber, pageSize);

//       console.log("PAGINATED AUTHORS RESPONSE:", data);

//       setAuthors(data.items || []);
//       setFilteredAuthors(data.items || []);
//       setTotalCount(data.totalCount || 0);
//       setTotalPages(data.totalPages || 1);
//     } catch (err: any) {
//       console.log("AUTHORS PAGINATION ERROR:", err);

//       if (err?.response?.status === 401) {
//         localStorage.clear();
//         window.location.href = "/login";
//         return;
//       }

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         "Failed to load authors.";

//       setError(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreateAuthor = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!isAdmin) {
//       alert("Only admin users can create authors.");
//       return;
//     }

//     if (!name.trim()) {
//       alert("Author name is required.");
//       return;
//     }

//     try {
//       setCreating(true);

//       await authorService.create({
//         name,
//       });

//       setName("");
//       setShowAddForm(false);

//       await fetchAuthors();
//     } catch (err: any) {
//       console.log("CREATE AUTHOR ERROR:", err);

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Failed to create author.";

//       alert(typeof message === "string" ? message : "Failed to create author.");
//     } finally {
//       setCreating(false);
//     }
//   };

//   const startEdit = (author: Author) => {
//     if (!isAdmin) return;

//     setEditingAuthor(author);
//     setEditName(author.name);
//     setShowAddForm(false);
//   };

//   const cancelEdit = () => {
//     setEditingAuthor(null);
//     setEditName("");
//   };

//   const handleUpdateAuthor = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!isAdmin) {
//       alert("Only admin users can update authors.");
//       return;
//     }

//     if (!editingAuthor) return;

//     if (!editName.trim()) {
//       alert("Author name is required.");
//       return;
//     }

//     try {
//       setUpdating(true);

//       await authorService.update(editingAuthor.id, {
//         authorId: editingAuthor.id,
//         name: editName,
//       });

//       cancelEdit();
//       await fetchAuthors();
//     } catch (err: any) {
//       console.log("UPDATE AUTHOR ERROR:", err);

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Failed to update author.";

//       alert(typeof message === "string" ? message : "Failed to update author.");
//     } finally {
//       setUpdating(false);
//     }
//   };

//   const handleDeleteAuthor = async (id: number) => {
//     if (!isAdmin) {
//       alert("Only admin users can delete authors.");
//       return;
//     }

//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this author?"
//     );

//     if (!confirmDelete) return;

//     try {
//       setDeletingId(id);

//       await authorService.delete(id);
//       await fetchAuthors();
//     } catch (err: any) {
//       console.log("DELETE AUTHOR ERROR:", err);

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Failed to delete author.";

//       alert(typeof message === "string" ? message : "Failed to delete author.");
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   // const handleViewBooks = async (authorName: string) => {
//   //   try {
//   //     setBooksLoading(true);
//   //     setBooksError("");
//   //     setSelectedAuthorName(authorName);
//   //     setShowAuthorBooks(true);
//   //     setAuthorBooks([]);

//   //     const allBooks = await bookService.getAll();

//   //     console.log("ALL BOOKS RESPONSE:", allBooks);

//   //     const filteredBooks = allBooks.filter((book) => {
//   //       return (
//   //         book.authorName?.trim().toLowerCase() ===
//   //         authorName.trim().toLowerCase()
//   //       );
//   //     });

//   //     console.log("FILTERED AUTHOR BOOKS:", filteredBooks);

//   //     setAuthorBooks(filteredBooks);
//   //   } catch (err: any) {
//   //     console.log("AUTHOR BOOKS FILTER ERROR:", err);

//   //     if (err?.response?.status === 401) {
//   //       localStorage.clear();
//   //       window.location.href = "/login";
//   //       return;
//   //     }

//   //     const message =
//   //       err?.response?.data?.message ||
//   //       err?.response?.data?.title ||
//   //       "Failed to load author books.";

//   //     setBooksError(message);
//   //   } finally {
//   //     setBooksLoading(false);
//   //   }
//   // };


// const handleViewBooks = async (authorName: string) => {
//   try {
//     setBooksLoading(true);
//     setBooksError("");
//     setSelectedAuthorName(authorName);
//     setShowAuthorBooks(true);
//     setAuthorBooks([]);

//     const isValidForAuthorEndpoint = /^[A-Za-z]*$/.test(authorName);

//     if (isValidForAuthorEndpoint) {
//       try {
//         const data = await authorService.getBooksByAuthor(authorName);

//         console.log("AUTHOR BOOKS RESPONSE:", data);

//         setAuthorBooks(data || []);
//         return;
//       } catch (apiErr: any) {
//         console.log("AUTHOR BOOKS ENDPOINT ERROR:", apiErr);

//         if (apiErr?.response?.status !== 404) {
//           throw apiErr;
//         }

//         console.log(
//           "Author books endpoint returned 404. Using frontend fallback."
//         );
//       }
//     } else {
//       console.log(
//         "Author name does not match endpoint pattern. Using frontend fallback."
//       );
//     }

//     const allBooks = await bookService.getAll();

//     const filteredBooks = (allBooks || []).filter((book) => {
//       return (
//         book.authorName?.trim().toLowerCase() ===
//         authorName.trim().toLowerCase()
//       );
//     });

//     console.log("FILTERED AUTHOR BOOKS FALLBACK:", filteredBooks);

//     setAuthorBooks(filteredBooks);
//   } catch (err: any) {
//     console.log("AUTHOR BOOKS FILTER ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       "Failed to load author books.";

//     setBooksError(
//       typeof message === "string" ? message : "Failed to load author books."
//     );
//   } finally {
//     setBooksLoading(false);
//   }
// };


//   const closeAuthorBooks = () => {
//     setShowAuthorBooks(false);
//     setAuthorBooks([]);
//     setSelectedAuthorName("");
//     setBooksError("");
//   };

//   useEffect(() => {
//     fetchAuthors();
//   }, [pageNumber, pageSize]);

//   useEffect(() => {
//     const storedRole = localStorage.getItem("role");
//     setRole(storedRole || "");
//   }, []);

//   useEffect(() => {
//     const filtered = authors.filter((author) => {
//       const authorName = author.name?.toLowerCase() || "";
//       return authorName.includes(searchTerm.toLowerCase());
//     });

//     setFilteredAuthors(filtered);
//   }, [searchTerm, authors]);

//   useEffect(() => {
//     const handleEscape = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         closeAuthorBooks();
//       }
//     };

//     if (showAuthorBooks) {
//       window.addEventListener("keydown", handleEscape);
//       document.body.style.overflow = "hidden";
//     }

//     return () => {
//       window.removeEventListener("keydown", handleEscape);
//       document.body.style.overflow = "auto";
//     };
//   }, [showAuthorBooks]);

//   const booksOnThisPage = authors.reduce(
//     (total, author) => total + (author.numberOfBooks || 0),
//     0
//   );

//   return (
//     <main className="min-h-screen bg-[#f7efe2] pt-32 text-[#10231f]">
//       <style jsx global>{`
//         @keyframes fadeUp {
//           0% {
//             opacity: 0;
//             transform: translateY(22px);
//           }
//           100% {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes floatSoft {
//           0% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-10px);
//           }
//           100% {
//             transform: translateY(0px);
//           }
//         }

//         @keyframes modalIn {
//           0% {
//             opacity: 0;
//             transform: scale(0.96) translateY(18px);
//           }
//           100% {
//             opacity: 1;
//             transform: scale(1) translateY(0);
//           }
//         }

//         .fade-up {
//           animation: fadeUp 0.75s ease-out both;
//         }

//         .float-soft {
//           animation: floatSoft 5s ease-in-out infinite;
//         }

//         .modal-in {
//           animation: modalIn 0.25s ease-out both;
//         }
//       `}</style>

//       <section className="relative overflow-hidden px-6 pb-16">
//         <div className="absolute left-[-160px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
//         <div className="absolute right-[-180px] top-24 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
//         <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl">
//           <section className="fade-up grid items-center gap-8 rounded-[2.5rem] border border-[#10231f]/10 bg-white/55 p-6 shadow-2xl shadow-[#10231f]/10 backdrop-blur md:grid-cols-[1.05fr_0.95fr] md:p-8">
//             <div className="p-2 md:p-4">
//               <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-[#f7efe2]/80 px-4 py-2 text-sm font-black text-[#3a2a1d]">
//                 <Sparkles size={17} className="text-[#c89b5b]" />
//                 Authors Directory
//               </div>

//               <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
//                 Explore authors and their connected books.
//               </h1>

//               <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5f6b64]">
//                 Browse writers, search by name, use pagination, and instantly
//                 preview books related to each author from the library database.
//               </p>

//               <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//                 <Link
//                   href="/dashboard"
//                   className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#10231f] px-6 py-3.5 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d]"
//                 >
//                   Back to Dashboard
//                   <ArrowRight
//                     size={18}
//                     className="transition group-hover:translate-x-1"
//                   />
//                 </Link>

//                 {isAdmin && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setShowAddForm((prev) => !prev);
//                       cancelEdit();
//                     }}
//                     className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c89b5b] px-6 py-3.5 text-sm font-black text-white shadow-xl shadow-[#c89b5b]/20 transition hover:-translate-y-1 hover:bg-[#b88746]"
//                   >
//                     {showAddForm ? <X size={18} /> : <Plus size={18} />}
//                     {showAddForm ? "Close Form" : "Add Author"}
//                   </button>
//                 )}
//               </div>
//             </div>

//             <div className="relative">
//               <div className="absolute -left-4 top-8 z-10 hidden rounded-3xl bg-white/85 p-4 shadow-xl backdrop-blur md:block float-soft">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
//                     <Feather size={21} />
//                   </div>
//                   <div>
//                     <p className="text-sm font-black">Author Insights</p>
//                     <p className="text-xs text-[#68756d]">
//                       Writers and books
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <img
//                 src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1000&q=80"
//                 alt="Books and authors"
//                 className="h-[340px] w-full rounded-[2rem] object-cover shadow-2xl shadow-[#10231f]/15"
//               />
//             </div>
//           </section>

//           {isAdmin && showAddForm && (
//             <AuthorFormSection
//               title="Add New Author"
//               description="Create a new author record for the library system."
//               name={name}
//               setName={setName}
//               onSubmit={handleCreateAuthor}
//               submitLabel={creating ? "Creating..." : "Create Author"}
//               disabled={creating}
//               onCancel={() => {
//                 setShowAddForm(false);
//                 setName("");
//               }}
//             />
//           )}

//           {isAdmin && editingAuthor !== null && (
//             <AuthorFormSection
//               title={`Edit Author #${editingAuthor.id}`}
//               description="Update the selected author name."
//               name={editName}
//               setName={setEditName}
//               onSubmit={handleUpdateAuthor}
//               submitLabel={updating ? "Saving..." : "Save Changes"}
//               disabled={updating}
//               onCancel={cancelEdit}
//             />
//           )}

//           <section className="mt-8 grid gap-5 md:grid-cols-3">
//             <StatCard
//               title="Total Authors"
//               value={loading ? "..." : totalCount}
//               icon={<UsersRound size={25} />}
//               color="dark"
//             />

//             <StatCard
//               title="Books on Page"
//               value={loading ? "..." : booksOnThisPage}
//               icon={<BookOpen size={25} />}
//               color="gold"
//             />

//             <StatCard
//               title="Search Results"
//               value={loading ? "..." : filteredAuthors.length}
//               icon={<Search size={25} />}
//               color="sage"
//             />
//           </section>

//           <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
//             <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
//               <div>
//                 <h2 className="text-2xl font-black text-[#10231f]">
//                   Author List
//                 </h2>

//                 <p className="mt-1 text-sm font-medium text-[#68756d]">
//                   View, search, and paginate library authors.
//                   {isAdmin && " Admin actions are enabled for this account."}
//                 </p>
//               </div>

//               <div className="relative w-full md:w-96">
//                 <Search
//                   size={18}
//                   className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
//                 />

//                 <input
//                   type="text"
//                   placeholder="Search authors..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3 pl-11 pr-4 text-sm font-semibold text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//                 />
//               </div>
//             </div>

//             {loading && (
//               <div className="p-6">
//                 <div className="animate-pulse space-y-4">
//                   <div className="h-24 rounded-3xl bg-[#f7efe2]" />
//                   <div className="h-24 rounded-3xl bg-[#f7efe2]" />
//                   <div className="h-24 rounded-3xl bg-[#f7efe2]" />
//                 </div>
//               </div>
//             )}

//             {error && (
//               <div className="p-6">
//                 <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
//                   {error}
//                 </div>
//               </div>
//             )}

//             {!loading && !error && (
//               <>
//                 <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
//                   {filteredAuthors.length === 0 ? (
//                     <div className="col-span-full flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-14 text-center">
//                       <UsersRound size={38} className="text-[#c89b5b]" />
//                       <h3 className="mt-4 text-xl font-black">
//                         No authors found
//                       </h3>
//                       <p className="mt-2 text-sm text-[#68756d]">
//                         Try changing your search term.
//                       </p>
//                     </div>
//                   ) : (
//                     filteredAuthors.map((author) => (
//                       <article
//                         key={author.id}
//                         className="group rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/65 p-6 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-[#10231f]/10"
//                       >
//                         <div className="mb-5 flex items-start justify-between gap-4">
//                           <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition group-hover:bg-[#c89b5b]">
//                             <PenTool size={25} />
//                           </div>

//                           <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">
//                             {author.numberOfBooks} books
//                           </span>
//                         </div>

//                         <div className="mb-4 inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-black text-[#68756d]">
//                           Author ID #{author.id}
//                         </div>

//                         <h3 className="text-2xl font-black text-[#10231f]">
//                           {author.name}
//                         </h3>

//                         <p className="mt-3 min-h-[56px] leading-7 text-[#68756d]">
//                           Library author with{" "}
//                           <span className="font-black text-[#10231f]">
//                             {author.numberOfBooks}
//                           </span>{" "}
//                           related books in the system.
//                         </p>

//                         <div className="mt-6 flex flex-wrap gap-2">
//                           <button
//                             type="button"
//                             onClick={() => handleViewBooks(author.name)}
//                             className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//                           >
//                             <Eye size={16} />
//                             View Books
//                           </button>

//                           {isAdmin && (
//                             <>
//                               <button
//                                 type="button"
//                                 onClick={() => startEdit(author)}
//                                 className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#10231f] transition hover:bg-[#f7efe2]"
//                               >
//                                 <Pencil size={16} />
//                                 Edit
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() => handleDeleteAuthor(author.id)}
//                                 disabled={deletingId === author.id}
//                                 className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
//                               >
//                                 <Trash2 size={16} />
//                                 Delete
//                               </button>
//                             </>
//                           )}
//                         </div>
//                       </article>
//                     ))
//                   )}
//                 </div>

//                 <PaginationFooter
//                   pageNumber={pageNumber}
//                   totalPages={totalPages}
//                   totalCount={totalCount}
//                   pageSize={pageSize}
//                   setPageSize={setPageSize}
//                   setPageNumber={setPageNumber}
//                 />
//               </>
//             )}
//           </section>
//         </div>
//       </section>

//       {showAuthorBooks && (
//         <div
//           className="fixed inset-0 z-[80] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
//           onClick={closeAuthorBooks}
//         >
//           <div
//             // className="modal-in relative max-h-[85vh] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
          
//           className={`modal-in relative max-h-[85vh] w-full overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30 ${
//   authorBooks.length <= 1
//     ? "max-w-2xl"
//     : authorBooks.length === 2
//     ? "max-w-4xl"
//     : "max-w-5xl"
// }`}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
//               <div>
//                 <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
//                   Author Books
//                 </p>

//                 <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
//                   Books by {selectedAuthorName}
//                 </h2>

//                 <p className="mt-1 text-sm font-medium text-[#68756d]">
//  Books related to this author.      
//            </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={closeAuthorBooks}
//                 className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//               >
//                 <XCircle size={18} />
//                 Close
//               </button>
//             </div>

//             <div className="max-h-[65vh] overflow-y-auto p-6">
//               {booksLoading && (
//                 <div className="animate-pulse space-y-4">
//                   <div className="h-32 rounded-3xl bg-white/70" />
//                   <div className="h-32 rounded-3xl bg-white/70" />
//                 </div>
//               )}

//               {booksError && (
//                 <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
//                   {booksError}
//                 </div>
//               )}

//               {!booksLoading && !booksError && (
//                 <>
//                   {authorBooks.length === 0 ? (
//                     <div className="flex flex-col items-center justify-center rounded-3xl bg-white/60 px-6 py-14 text-center">
//                       <BookOpen size={40} className="text-[#c89b5b]" />

//                       <h3 className="mt-4 text-xl font-black text-[#10231f]">
//                         No books found
//                       </h3>

//                       <p className="mt-2 text-sm text-[#68756d]">
//                         No books match this author name in the books list.
//                       </p>
//                     </div>
//                   ) : (
//                     // <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
//                     <div
//   className={`mx-auto grid justify-center gap-4 ${
//     authorBooks.length === 1
//       ? "max-w-xl grid-cols-1"
//       : authorBooks.length === 2
//       ? "max-w-3xl grid-cols-1 md:grid-cols-2"
//       : "max-w-5xl grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
//   }`}
// >
//                       {authorBooks.map((book) => (
//                         <BookCard key={book.id} book={book} />
//                       ))}
//                     </div>
//                   )}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }

// function AuthorFormSection({
//   title,
//   description,
//   name,
//   setName,
//   onSubmit,
//   submitLabel,
//   disabled,
//   onCancel,
// }: {
//   title: string;
//   description: string;
//   name: string;
//   setName: (value: string) => void;
//   onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
//   submitLabel: string;
//   disabled: boolean;
//   onCancel: () => void;
// }) {
//   return (
//     <section className="mt-8 rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5 backdrop-blur">
//       <div>
//         <h2 className="text-2xl font-black text-[#10231f]">{title}</h2>
//         <p className="mt-1 text-sm font-medium text-[#68756d]">{description}</p>
//       </div>

//       <form onSubmit={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
//         <div>
//           <label className="mb-2 block text-sm font-black text-[#10231f]">
//             Author Name
//           </label>

//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Example: Stephen King"
//             className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//           />
//         </div>

//         <div className="flex items-end gap-3">
//           <button
//             type="submit"
//             disabled={disabled}
//             className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-6 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             <Save size={17} />
//             {submitLabel}
//           </button>

//           <button
//             type="button"
//             onClick={onCancel}
//             className="rounded-full bg-[#f7efe2] px-6 py-3 text-sm font-black text-[#10231f] transition hover:bg-white"
//           >
//             Cancel
//           </button>
//         </div>
//       </form>
//     </section>
//   );
// }

// function StatCard({
//   title,
//   value,
//   icon,
//   color,
// }: {
//   title: string;
//   value: number | string;
//   icon: React.ReactNode;
//   color: "dark" | "gold" | "sage";
// }) {
//   const styles = {
//     dark: "bg-[#10231f] text-[#f7efe2]",
//     gold: "bg-[#c89b5b] text-white",
//     sage: "bg-[#d8e3d5] text-[#10231f]",
//   };

//   return (
//     <article className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-2 hover:bg-white">
//       <div className="flex items-start justify-between">
//         <div>
//           <p className="text-sm font-black uppercase tracking-[0.18em] text-[#68756d]">
//             {title}
//           </p>

//           <h2 className="mt-4 text-5xl font-black text-[#10231f]">{value}</h2>
//         </div>

//         <div
//           className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ${styles[color]}`}
//         >
//           {icon}
//         </div>
//       </div>
//     </article>
//   );
// }

// function BookCard({ book }: { book: Book }) {
//   return (
//     <article className="rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/70 p-5 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl">
//       <div className="mb-4 flex items-start justify-between gap-3">
//         <div>
//           <h3 className="text-xl font-black text-[#10231f]">{book.name}</h3>
//           <p className="mt-1 text-sm font-semibold text-[#68756d]">
//             {book.categoryName || "No category"}
//           </p>
//         </div>

//         {book.isAvailable ? (
//           <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">
//             <CheckCircle size={14} />
//             Available
//           </span>
//         ) : (
//           <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-700">
//             <AlertCircle size={14} />
//             Unavailable
//           </span>
//         )}
//       </div>

//       <p className="line-clamp-3 text-sm leading-6 text-[#68756d]">
//         {book.description || "No description available."}
//       </p>

//       <div className="mt-5 grid gap-3 text-sm font-medium text-[#68756d]">
//         <div className="flex items-center gap-2">
//           <Calendar size={17} className="text-[#c89b5b]" />
//           <span>Publication Year: {book.publicationYear}</span>
//         </div>

//         <div className="flex items-center gap-2">
//           <Library size={17} className="text-[#c89b5b]" />
//           <span>Available Copies: {book.numberOfAvailableBook}</span>
//         </div>

//         <div className="flex items-center gap-2">
//           <Clock size={17} className="text-[#c89b5b]" />
//           <span>Borrow Records: {book.numberOfBorrowRecords}</span>
//         </div>
//       </div>

//       {book.bookFileUrl && book.bookFileUrl !== "string" && (
//         <a
//           href={book.bookFileUrl}
//           target="_blank"
//           rel="noreferrer"
//           className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//         >
//           <ExternalLink size={16} />
//           Open File
//         </a>
//       )}
//     </article>
//   );
// }

// function PaginationFooter({
//   pageNumber,
//   totalPages,
//   totalCount,
//   pageSize,
//   setPageSize,
//   setPageNumber,
// }: {
//   pageNumber: number;
//   totalPages: number;
//   totalCount: number;
//   pageSize: number;
//   setPageSize: (value: number) => void;
//   setPageNumber: React.Dispatch<React.SetStateAction<number>>;
// }) {
//   return (
//     <div className="flex flex-col gap-4 border-t border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
//       <div className="text-sm font-semibold text-[#68756d]">
//         Page{" "}
//         <span className="font-black text-[#10231f]">{pageNumber}</span> of{" "}
//         <span className="font-black text-[#10231f]">{totalPages}</span> — Total
//         Authors:{" "}
//         <span className="font-black text-[#10231f]">{totalCount}</span>
//       </div>

//       <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
//         <select
//           value={pageSize}
//           onChange={(e) => {
//             setPageSize(Number(e.target.value));
//             setPageNumber(1);
//           }}
//           className="rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//         >
//           <option value={5}>5 per page</option>
//           <option value={10}>10 per page</option>
//           <option value={20}>20 per page</option>
//         </select>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={() => setPageNumber((prev) => Math.max(prev - 1, 1))}
//             disabled={pageNumber === 1}
//             className="rounded-full bg-[#f7efe2] px-5 py-3 text-sm font-black text-[#10231f] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Previous
//           </button>

//           <button
//             type="button"
//             onClick={() =>
//               setPageNumber((prev) => Math.min(prev + 1, totalPages))
//             }
//             disabled={pageNumber === totalPages}
//             className="rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useMemo, useState } from "react";
import type { Dispatch, FormEvent, ReactNode, SetStateAction } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  ExternalLink,
  Eye,
  Feather,
  Library,
  Pencil,
  PenTool,
  Plus,
  Save,
  Search,
  Sparkles,
  Trash2,
  UsersRound,
  X,
  XCircle,
} from "lucide-react";

import { authorService } from "@/services/author.service";
import { bookService } from "@/services/book.service";
import { Author } from "@/types/author";
import { Book } from "@/types/book";

type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

export default function AuthorsPage() {
  const [authors, setAuthors] = useState<Author[]>([]);

  const [role, setRole] = useState("");
  const isAdmin = role === "Admin";

  const [searchTerm, setSearchTerm] = useState("");

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");

  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
  const [editName, setEditName] = useState("");
  const [updating, setUpdating] = useState(false);

  const [confirmDeleteAuthor, setConfirmDeleteAuthor] =
    useState<Author | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [selectedAuthorName, setSelectedAuthorName] = useState("");
  const [authorBooks, setAuthorBooks] = useState<Book[]>([]);
  const [booksLoading, setBooksLoading] = useState(false);
  const [booksError, setBooksError] = useState("");
  const [showAuthorBooks, setShowAuthorBooks] = useState(false);

  const [toast, setToast] = useState<ToastState>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
  };

  const fetchAuthors = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await authorService.getPaginated(pageNumber, pageSize);

      console.log("PAGINATED AUTHORS RESPONSE:", data);

      setAuthors(data.items || []);
      setTotalCount(data.totalCount || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err: any) {
      console.log("AUTHORS PAGINATION ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Failed to load authors.";

      setError(typeof message === "string" ? message : "Failed to load authors.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAuthor = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isAdmin) {
      showToast("error", "Only admin users can create authors.");
      return;
    }

    if (!name.trim()) {
      showToast("error", "Author name is required.");
      return;
    }

    try {
      setCreating(true);

      await authorService.create({
        name: name.trim(),
      });

      setName("");
      setShowAddModal(false);

      await fetchAuthors();

      showToast("success", "Author added successfully 🎉");
    } catch (err: any) {
      console.log("CREATE AUTHOR ERROR:", err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to create author.";

      showToast(
        "error",
        typeof message === "string" ? message : "Failed to create author."
      );
    } finally {
      setCreating(false);
    }
  };

  const startEdit = (author: Author) => {
    if (!isAdmin) return;

    setEditingAuthor(author);
    setEditName(author.name);
    setShowAddModal(false);
  };

  const cancelEdit = () => {
    setEditingAuthor(null);
    setEditName("");
  };

  const handleUpdateAuthor = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isAdmin) {
      showToast("error", "Only admin users can update authors.");
      return;
    }

    if (!editingAuthor) return;

    if (!editName.trim()) {
      showToast("error", "Author name is required.");
      return;
    }

    try {
      setUpdating(true);

      await authorService.update(editingAuthor.id, {
        authorId: editingAuthor.id,
        name: editName.trim(),
      });

      cancelEdit();
      await fetchAuthors();

      showToast("success", "Author updated successfully 🎉");
    } catch (err: any) {
      console.log("UPDATE AUTHOR ERROR:", err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to update author.";

      showToast(
        "error",
        typeof message === "string" ? message : "Failed to update author."
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteAuthor = async (author: Author) => {
    if (!isAdmin) {
      showToast("error", "Only admin users can delete authors.");
      return;
    }

    try {
      setDeletingId(author.id);

      await authorService.delete(author.id);

      setConfirmDeleteAuthor(null);

      await fetchAuthors();

      showToast("success", "Author deleted successfully 🎉");
    } catch (err: any) {
      console.log("DELETE AUTHOR ERROR:", err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to delete author.";

      showToast(
        "error",
        typeof message === "string" ? message : "Failed to delete author."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleViewBooks = async (authorName: string) => {
    try {
      setBooksLoading(true);
      setBooksError("");
      setSelectedAuthorName(authorName);
      setShowAuthorBooks(true);
      setAuthorBooks([]);

      const isValidForAuthorEndpoint = /^[A-Za-z]*$/.test(authorName);

      if (isValidForAuthorEndpoint) {
        try {
          const data = await authorService.getBooksByAuthor(authorName);

          console.log("AUTHOR BOOKS RESPONSE:", data);

          setAuthorBooks(data || []);
          return;
        } catch (apiErr: any) {
          console.log("AUTHOR BOOKS ENDPOINT ERROR:", apiErr);

          if (apiErr?.response?.status !== 404) {
            throw apiErr;
          }

          console.log("Author books endpoint returned 404. Using fallback.");
        }
      } else {
        console.log("Author name has spaces. Using frontend fallback.");
      }

      const allBooks = await bookService.getAll();

      const filteredBooks = (allBooks || []).filter((book) => {
        return (
          book.authorName?.trim().toLowerCase() ===
          authorName.trim().toLowerCase()
        );
      });

      console.log("FILTERED AUTHOR BOOKS FALLBACK:", filteredBooks);

      setAuthorBooks(filteredBooks);
    } catch (err: any) {
      console.log("AUTHOR BOOKS FILTER ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Failed to load author books.";

      setBooksError(
        typeof message === "string" ? message : "Failed to load author books."
      );
    } finally {
      setBooksLoading(false);
    }
  };

  const closeAuthorBooks = () => {
    setShowAuthorBooks(false);
    setAuthorBooks([]);
    setSelectedAuthorName("");
    setBooksError("");
  };

  useEffect(() => {
    fetchAuthors();
  }, [pageNumber, pageSize]);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole || "");
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const anyModalOpen =
      showAddModal ||
      editingAuthor !== null ||
      confirmDeleteAuthor !== null ||
      showAuthorBooks;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (confirmDeleteAuthor) {
        setConfirmDeleteAuthor(null);
        return;
      }

      if (editingAuthor) {
        cancelEdit();
        return;
      }

      if (showAddModal) {
        setShowAddModal(false);
        setName("");
        return;
      }

      if (showAuthorBooks) {
        closeAuthorBooks();
      }
    };

    if (anyModalOpen) {
      window.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "auto";
    };
  }, [showAddModal, editingAuthor, confirmDeleteAuthor, showAuthorBooks]);

  const filteredAuthors = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return authors;

    return authors.filter((author) => {
      return author.name?.toLowerCase().includes(term);
    });
  }, [searchTerm, authors]);

  const booksOnThisPage = authors.reduce(
    (total, author) => total + (author.numberOfBooks || 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#f7efe2] pt-32 text-[#10231f]">
      <style jsx global>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(22px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes floatSoft {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        @keyframes modalIn {
          0% {
            opacity: 0;
            transform: scale(0.96) translateY(18px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .fade-up {
          animation: fadeUp 0.75s ease-out both;
        }

        .float-soft {
          animation: floatSoft 5s ease-in-out infinite;
        }

        .modal-in {
          animation: modalIn 0.25s ease-out both;
        }
      `}</style>

      {toast && <Toast toast={toast} />}

      <section className="relative overflow-hidden px-6 pb-16">
        <div className="absolute left-[-160px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
        <div className="absolute right-[-180px] top-24 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
        <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <section className="fade-up grid items-center gap-8 rounded-[2.5rem] border border-[#10231f]/10 bg-white/55 p-6 shadow-2xl shadow-[#10231f]/10 backdrop-blur md:grid-cols-[1.05fr_0.95fr] md:p-8">
            <div className="p-2 md:p-4">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-[#f7efe2]/80 px-4 py-2 text-sm font-black text-[#3a2a1d]">
                <Sparkles size={17} className="text-[#c89b5b]" />
                Authors Directory
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
                Explore authors and their connected books.
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5f6b64]">
                Browse writers, search by name, use pagination, and instantly
                preview books related to each author from the library database.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/dashboard"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#10231f] px-6 py-3.5 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d]"
                >
                  Back to Dashboard
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(true);
                      cancelEdit();
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c89b5b] px-6 py-3.5 text-sm font-black text-white shadow-xl shadow-[#c89b5b]/20 transition hover:-translate-y-1 hover:bg-[#b88746]"
                  >
                    <Plus size={18} />
                    Add Author
                  </button>
                )}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 top-8 z-10 hidden rounded-3xl bg-white/85 p-4 shadow-xl backdrop-blur md:block float-soft">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                    <Feather size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-black">Author Insights</p>
                    <p className="text-xs text-[#68756d]">Writers and books</p>
                  </div>
                </div>
              </div>

              <img
                src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1000&q=80"
                alt="Books and authors"
                className="h-[340px] w-full rounded-[2rem] object-cover shadow-2xl shadow-[#10231f]/15"
              />
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-3">
            <StatCard
              title="Total Authors"
              value={loading ? "..." : totalCount}
              icon={<UsersRound size={25} />}
              color="dark"
            />

            <StatCard
              title="Books on Page"
              value={loading ? "..." : booksOnThisPage}
              icon={<BookOpen size={25} />}
              color="gold"
            />

            <StatCard
              title="Search Results"
              value={loading ? "..." : filteredAuthors.length}
              icon={<Search size={25} />}
              color="sage"
            />
          </section>

          <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
            <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#10231f]">
                  Author List
                </h2>

                <p className="mt-1 text-sm font-medium text-[#68756d]">
                  View, search, and paginate library authors.
                  {isAdmin && " Admin actions are enabled for this account."}
                </p>
              </div>

              <div className="relative w-full md:w-96">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
                />

                <input
                  type="text"
                  placeholder="Search authors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3 pl-11 pr-4 text-sm font-semibold text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />
              </div>
            </div>

            {loading && (
              <div className="p-6">
                <div className="animate-pulse space-y-4">
                  <div className="h-24 rounded-3xl bg-[#f7efe2]" />
                  <div className="h-24 rounded-3xl bg-[#f7efe2]" />
                  <div className="h-24 rounded-3xl bg-[#f7efe2]" />
                </div>
              </div>
            )}

            {error && (
              <div className="p-6">
                <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
                  {error}
                </div>
              </div>
            )}

            {!loading && !error && (
              <>
                <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredAuthors.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-14 text-center">
                      <UsersRound size={38} className="text-[#c89b5b]" />
                      <h3 className="mt-4 text-xl font-black">
                        No authors found
                      </h3>
                      <p className="mt-2 text-sm text-[#68756d]">
                        Try changing your search term.
                      </p>
                    </div>
                  ) : (
                    filteredAuthors.map((author) => (
                      <AuthorCard
                        key={author.id}
                        author={author}
                        isAdmin={isAdmin}
                        deletingId={deletingId}
                        onViewBooks={handleViewBooks}
                        onEdit={startEdit}
                        onAskDelete={setConfirmDeleteAuthor}
                      />
                    ))
                  )}
                </div>

                <PaginationFooter
                  pageNumber={pageNumber}
                  totalPages={totalPages}
                  totalCount={totalCount}
                  pageSize={pageSize}
                  setPageSize={setPageSize}
                  setPageNumber={setPageNumber}
                />
              </>
            )}
          </section>
        </div>
      </section>

      {showAddModal && (
        <AuthorFormModal
          mode="add"
          title="Add New Author"
          description="Create a new author record for the library system."
          name={name}
          setName={setName}
          onSubmit={handleCreateAuthor}
          submitLabel={creating ? "Creating..." : "Create Author"}
          disabled={creating}
          onCancel={() => {
            setShowAddModal(false);
            setName("");
          }}
        />
      )}

      {editingAuthor !== null && (
        <AuthorFormModal
          mode="edit"
          title={`Edit Author`}
          description={`Update "${editingAuthor.name}" information.`}
          name={editName}
          setName={setEditName}
          onSubmit={handleUpdateAuthor}
          submitLabel={updating ? "Saving..." : "Save Changes"}
          disabled={updating}
          onCancel={cancelEdit}
        />
      )}

      {confirmDeleteAuthor && (
        <DeleteAuthorConfirmModal
          author={confirmDeleteAuthor}
          loading={deletingId === confirmDeleteAuthor.id}
          onClose={() => setConfirmDeleteAuthor(null)}
          onConfirm={() => handleDeleteAuthor(confirmDeleteAuthor)}
        />
      )}

      {showAuthorBooks && (
        <AuthorBooksModal
          selectedAuthorName={selectedAuthorName}
          authorBooks={authorBooks}
          booksLoading={booksLoading}
          booksError={booksError}
          onClose={closeAuthorBooks}
        />
      )}
    </main>
  );
}

function AuthorCard({
  author,
  isAdmin,
  deletingId,
  onViewBooks,
  onEdit,
  onAskDelete,
}: {
  author: Author;
  isAdmin: boolean;
  deletingId: number | null;
  onViewBooks: (authorName: string) => void;
  onEdit: (author: Author) => void;
  onAskDelete: (author: Author) => void;
}) {
  return (
    <article className="group rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/65 p-6 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-[#10231f]/10">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition group-hover:bg-[#c89b5b]">
          <PenTool size={25} />
        </div>

        <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">
          {author.numberOfBooks} books
        </span>
      </div>

      <div className="mb-4 inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-black text-[#68756d]">
        Author ID #{author.id}
      </div>

      <h3 className="text-2xl font-black text-[#10231f]">{author.name}</h3>

      <p className="mt-3 min-h-[56px] leading-7 text-[#68756d]">
        Library author with{" "}
        <span className="font-black text-[#10231f]">
          {author.numberOfBooks}
        </span>{" "}
        related books in the system.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onViewBooks(author.name)}
          className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <Eye size={16} />
          View Books
        </button>

        {isAdmin && (
          <>
            <button
              type="button"
              onClick={() => onEdit(author)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#10231f] transition hover:bg-[#f7efe2]"
            >
              <Pencil size={16} />
              Edit
            </button>

            <button
              type="button"
              onClick={() => onAskDelete(author)}
              disabled={deletingId === author.id}
              className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={16} />
              {deletingId === author.id ? "Deleting..." : "Delete"}
            </button>
          </>
        )}
      </div>
    </article>
  );
}

function AuthorFormModal({
  mode,
  title,
  description,
  name,
  setName,
  onSubmit,
  submitLabel,
  disabled,
  onCancel,
}: {
  mode: "add" | "edit";
  title: string;
  description: string;
  name: string;
  setName: (value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  submitLabel: string;
  disabled: boolean;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10231f]/50 px-4 py-8 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onCancel} />

      <div className="modal-in relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30">
        <div className="flex items-center justify-between border-b border-[#10231f]/10 bg-white/60 p-6">
          <div>
            <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#c89b5b]">
              {mode === "add" ? "New Author" : "Edit Author"}
            </p>

            <h2 className="text-3xl font-black text-[#10231f]">{title}</h2>

            <p className="mt-1 text-sm font-semibold text-[#68756d]">
              {description}
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10231f] text-[#f7efe2] transition hover:bg-[#183d3d]"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-6">
          <label className="mb-2 block text-sm font-black text-[#10231f]">
            Author Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Example: Stephen King"
            className="w-full rounded-2xl border border-[#10231f]/10 bg-white/70 px-4 py-4 text-sm font-black text-[#10231f] outline-none transition placeholder:text-[#68756d]/65 focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
          />

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onCancel}
              disabled={disabled}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={disabled}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DeleteAuthorConfirmModal({
  author,
  loading,
  onClose,
  onConfirm,
}: {
  author: Author;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-[#10231f]/55 px-4 py-8 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="modal-in relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30">
        <div className="p-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <Trash2 size={30} />
          </div>

          <h3 className="mt-5 text-2xl font-black text-[#10231f]">
            Delete Author?
          </h3>

          <p className="mx-auto mt-3 max-w-sm text-sm font-semibold leading-6 text-[#68756d]">
            Are you sure you want to delete{" "}
            <span className="font-black text-[#10231f]">{author.name}</span>?
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-black text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Deleting..." : "Yes, Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthorBooksModal({
  selectedAuthorName,
  authorBooks,
  booksLoading,
  booksError,
  onClose,
}: {
  selectedAuthorName: string;
  authorBooks: Book[];
  booksLoading: boolean;
  booksError: string;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`modal-in relative max-h-[85vh] w-full overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30 ${
          authorBooks.length <= 1
            ? "max-w-2xl"
            : authorBooks.length === 2
            ? "max-w-4xl"
            : "max-w-5xl"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
              Author Books
            </p>

            <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
              Books by {selectedAuthorName}
            </h2>

            <p className="mt-1 text-sm font-medium text-[#68756d]">
              Books related to this author.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
          >
            <XCircle size={18} />
            Close
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-6">
          {booksLoading && (
            <div className="animate-pulse space-y-4">
              <div className="h-32 rounded-3xl bg-white/70" />
              <div className="h-32 rounded-3xl bg-white/70" />
            </div>
          )}

          {booksError && (
            <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
              {booksError}
            </div>
          )}

          {!booksLoading && !booksError && (
            <>
              {authorBooks.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-3xl bg-white/60 px-6 py-14 text-center">
                  <BookOpen size={40} className="text-[#c89b5b]" />

                  <h3 className="mt-4 text-xl font-black text-[#10231f]">
                    No books found
                  </h3>

                  <p className="mt-2 text-sm text-[#68756d]">
                    No books match this author name in the books list.
                  </p>
                </div>
              ) : (
                <div
                  className={`mx-auto grid justify-center gap-4 ${
                    authorBooks.length === 1
                      ? "max-w-xl grid-cols-1"
                      : authorBooks.length === 2
                      ? "max-w-3xl grid-cols-1 md:grid-cols-2"
                      : "max-w-5xl grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                  }`}
                >
                  {authorBooks.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Toast({ toast }: { toast: NonNullable<ToastState> }) {
  const isSuccess = toast.type === "success";

  return (
    <div
      className={`fixed right-6 top-28 z-[150] flex max-w-sm items-start gap-3 rounded-2xl px-5 py-4 text-sm font-black shadow-xl ring-1 ${
        isSuccess
          ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
          : "bg-red-50 text-red-600 ring-red-100"
      }`}
    >
      {isSuccess ? (
        <CheckCircle size={18} className="mt-0.5 shrink-0" />
      ) : (
        <AlertCircle size={18} className="mt-0.5 shrink-0" />
      )}
      <span>{toast.message}</span>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number | string;
  icon: ReactNode;
  color: "dark" | "gold" | "sage";
}) {
  const styles = {
    dark: "bg-[#10231f] text-[#f7efe2]",
    gold: "bg-[#c89b5b] text-white",
    sage: "bg-[#d8e3d5] text-[#10231f]",
  };

  return (
    <article className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-2 hover:bg-white">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#68756d]">
            {title}
          </p>

          <h2 className="mt-4 text-5xl font-black text-[#10231f]">{value}</h2>
        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ${styles[color]}`}
        >
          {icon}
        </div>
      </div>
    </article>
  );
}

function BookCard({ book }: { book: Book }) {
  return (
    <article className="rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/70 p-5 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-black text-[#10231f]">{book.name}</h3>
          <p className="mt-1 text-sm font-semibold text-[#68756d]">
            {book.categoryName || "No category"}
          </p>
        </div>

        {book.isAvailable ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">
            <CheckCircle size={14} />
            Available
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-700">
            <AlertCircle size={14} />
            Unavailable
          </span>
        )}
      </div>

      <p className="line-clamp-3 text-sm leading-6 text-[#68756d]">
        {book.description || "No description available."}
      </p>

      <div className="mt-5 grid gap-3 text-sm font-medium text-[#68756d]">
        <div className="flex items-center gap-2">
          <Calendar size={17} className="text-[#c89b5b]" />
          <span>Publication Year: {book.publicationYear}</span>
        </div>

        <div className="flex items-center gap-2">
          <Library size={17} className="text-[#c89b5b]" />
          <span>Available Copies: {book.numberOfAvailableBook}</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock size={17} className="text-[#c89b5b]" />
          <span>Borrow Records: {book.numberOfBorrowRecords}</span>
        </div>
      </div>

      {book.bookFileUrl && book.bookFileUrl !== "string" && (
        <a
          href={book.bookFileUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <ExternalLink size={16} />
          Open File
        </a>
      )}
    </article>
  );
}

function PaginationFooter({
  pageNumber,
  totalPages,
  totalCount,
  pageSize,
  setPageSize,
  setPageNumber,
}: {
  pageNumber: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  setPageSize: (value: number) => void;
  setPageNumber: Dispatch<SetStateAction<number>>;
}) {
  return (
    <div className="flex flex-col gap-4 border-t border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
      <div className="text-sm font-semibold text-[#68756d]">
        Page <span className="font-black text-[#10231f]">{pageNumber}</span> of{" "}
        <span className="font-black text-[#10231f]">{totalPages}</span> — Total
        Authors: <span className="font-black text-[#10231f]">{totalCount}</span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPageNumber(1);
          }}
          className="rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
          <option value={20}>20 per page</option>
        </select>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPageNumber((prev) => Math.max(prev - 1, 1))}
            disabled={pageNumber === 1}
            className="rounded-full bg-[#f7efe2] px-5 py-3 text-sm font-black text-[#10231f] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>

          <button
            type="button"
            onClick={() =>
              setPageNumber((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={pageNumber === totalPages}
            className="rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}