// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   Layers,
//   Search,
//   BookOpen,
//   Plus,
//   X,
//   Save,
//   Pencil,
//   Trash2,
//   Eye,
//   XCircle,
//   CheckCircle,
//   AlertCircle,
//   Calendar,
//   Library,
//   ExternalLink,
//   ArrowRight,
//   Sparkles,
//   UsersRound,
// } from "lucide-react";

// import { categoryService } from "@/services/category.service";
// import { bookService } from "@/services/book.service";
// import { Author } from "@/types/author";
// import { Category } from "@/types/category";
// import { Book } from "@/types/book";

// export default function CategoriesPage() {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);

//   const [role, setRole] = useState("");
//   const isAdmin = role === "Admin";

//   const [searchTerm, setSearchTerm] = useState("");


//   const [pageNumber, setPageNumber] = useState(1);
// const [pageSize, setPageSize] = useState(5);
// const [totalCount, setTotalCount] = useState(0);
//   const [totalPages, setTotalPages] = useState(1);
  

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [showAddForm, setShowAddForm] = useState(false);
//   const [creating, setCreating] = useState(false);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");

//   const [editingCategory, setEditingCategory] = useState<Category | null>(null);
//   const [editName, setEditName] = useState("");
//   const [editDescription, setEditDescription] = useState("");
//   const [updating, setUpdating] = useState(false);

//   const [deletingId, setDeletingId] = useState<number | null>(null);

//   const [selectedCategoryName, setSelectedCategoryName] = useState("");
//   const [categoryBooks, setCategoryBooks] = useState<Book[]>([]);
//   const [booksLoading, setBooksLoading] = useState(false);
//   const [booksError, setBooksError] = useState("");
//   const [showCategoryBooks, setShowCategoryBooks] = useState(false);



//   // get categoryby authors
//   const [selectedAuthorsCategoryName, setSelectedAuthorsCategoryName] = useState("");
// const [categoryAuthors, setCategoryAuthors] = useState<Author[]>([]);
// const [authorsLoading, setAuthorsLoading] = useState(false);
// const [authorsError, setAuthorsError] = useState("");
// const [showCategoryAuthors, setShowCategoryAuthors] = useState(false);

  

//   // const fetchCategories = async () => {
//   //   try {
//   //     setLoading(true);
//   //     setError("");

//   //     const data = await categoryService.getAll();

//   //     console.log("CATEGORIES RESPONSE:", data);

//   //     setCategories(data || []);
//   //     setFilteredCategories(data || []);
//   //   } catch (err: any) {
//   //     console.log("CATEGORIES ERROR:", err);

//   //     if (err?.response?.status === 401) {
//   //       localStorage.clear();
//   //       window.location.href = "/login";
//   //       return;
//   //     }

//   //     const message =
//   //       err?.response?.data?.message ||
//   //       err?.response?.data?.title ||
//   //       "Failed to load categories.";

//   //     setError(message);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };



// const fetchCategories = async (
//   currentPage: number = pageNumber,
//   currentPageSize: number = pageSize
// ) => {
//   try {
//     setLoading(true);
//     setError("");

//     const data = await categoryService.getPaginated(
//       currentPage,
//       currentPageSize
//     );

//     console.log("PAGINATED CATEGORIES RESPONSE:", data);

//     setCategories(data.items || []);
//     setFilteredCategories(data.items || []);
//     setTotalCount(data.totalCount || 0);
//     setTotalPages(data.totalPages || 1);
//   } catch (err: any) {
//     console.log("CATEGORIES PAGINATION ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       "Failed to load categories.";

//     setError(message);
//   } finally {
//     setLoading(false);
//   }
// };


//   const handleCreateCategory = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!isAdmin) {
//       alert("Only admin users can create categories.");
//       return;
//     }

//     if (!name.trim()) {
//       alert("Category name is required.");
//       return;
//     }

//     try {
//       setCreating(true);

//       await categoryService.create({
//         name,
//         description,
//       });

//       setName("");
//       setDescription("");
//       setShowAddForm(false);

//       // await fetchCategories();
// setPageNumber(1);
// await fetchCategories(1, pageSize);


//     } catch (err: any) {
//       console.log("CREATE CATEGORY ERROR:", err);

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Failed to create category.";

//       alert(
//         typeof message === "string" ? message : "Failed to create category."
//       );
//     } finally {
//       setCreating(false);
//     }
//   };

//   const startEdit = (category: Category) => {
//     if (!isAdmin) return;

//     setEditingCategory(category);
//     setEditName(category.name);
//     setEditDescription(category.description || "");
//     setShowAddForm(false);
//   };

//   const cancelEdit = () => {
//     setEditingCategory(null);
//     setEditName("");
//     setEditDescription("");
//   };

//   const handleUpdateCategory = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!isAdmin) {
//       alert("Only admin users can update categories.");
//       return;
//     }

//     if (!editingCategory) return;

//     if (!editName.trim()) {
//       alert("Category name is required.");
//       return;
//     }

//     try {
//       setUpdating(true);

//       await categoryService.update(editingCategory.id, {
//         categoryId: editingCategory.id,
//         name: editName,
//         description: editDescription,
//       });

//       cancelEdit();
//       // await fetchCategories();
//       await fetchCategories(pageNumber, pageSize);


//     } catch (err: any) {
//       console.log("UPDATE CATEGORY ERROR:", err);

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Failed to update category.";

//       alert(
//         typeof message === "string" ? message : "Failed to update category."
//       );
//     } finally {
//       setUpdating(false);
//     }
//   };

//   const handleDeleteCategory = async (id: number) => {
//     if (!isAdmin) {
//       alert("Only admin users can delete categories.");
//       return;
//     }

//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this category?"
//     );

//     if (!confirmDelete) return;

//     try {
//       setDeletingId(id);

//       await categoryService.delete(id);

//       // await fetchCategories();
// await fetchCategories(pageNumber, pageSize);


//     } catch (err: any) {
//       console.log("DELETE CATEGORY ERROR:", err);

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Failed to delete category.";

//       alert(
//         typeof message === "string" ? message : "Failed to delete category."
//       );
//     } finally {
//       setDeletingId(null);
//     }
//   };

// //   const handleViewBooks = async (categoryName: string) => {
// //     try {
// //       setBooksLoading(true);
// //       setBooksError("");
// //       setSelectedCategoryName(categoryName);
// //       setShowCategoryBooks(true);
// //       setCategoryBooks([]);

// //       // const allBooks = await bookService.getAll();

// //       // console.log("ALL BOOKS RESPONSE:", allBooks);

// //       // const filteredBooks = allBooks.filter((book) => {
// //       //   return (
// //       //     book.categoryName?.trim().toLowerCase() ===
// //       //     categoryName.trim().toLowerCase()
// //       //   );
// //       // });

// //       // console.log("FILTERED CATEGORY BOOKS:", filteredBooks);

// //       // setCategoryBooks(filteredBooks);

// //    const data = await categoryService.getBooksByCategory(categoryName);

// // console.log("CATEGORY BOOKS RESPONSE:", data);

// // setCategoryBooks(data || []);
// //     } catch (err: any) {
// //       console.log("CATEGORY BOOKS FILTER ERROR:", err);

// //       if (err?.response?.status === 401) {
// //         localStorage.clear();
// //         window.location.href = "/login";
// //         return;
// //       }

// //       const message =
// //         err?.response?.data?.message ||
// //         err?.response?.data?.title ||
// //         "Failed to load category books.";

// //       setBooksError(message);
// //     } finally {
// //       setBooksLoading(false);
// //     }
// //   };


// // const handleViewBooks = async (categoryName: string) => {
// //   try {
// //     setBooksLoading(true);
// //     setBooksError("");
// //     setSelectedCategoryName(categoryName);
// //     setShowCategoryBooks(true);
// //     setCategoryBooks([]);

// //     try {
// //       const data = await categoryService.getBooksByCategory(categoryName);

// //       console.log("CATEGORY BOOKS RESPONSE:", data);

// //       setCategoryBooks(data || []);
// //       return;
// //     } catch (apiErr: any) {
// //       console.log("CATEGORY BOOKS ENDPOINT ERROR:", apiErr);

// //       if (apiErr?.response?.status !== 404) {
// //         throw apiErr;
// //       }

// //       console.log(
// //         "Category books endpoint returned 404. Using frontend fallback."
// //       );

// //       const allBooks = await bookService.getAll();

// //       const filteredBooks = (allBooks || []).filter((book) => {
// //         return (
// //           book.categoryName?.trim().toLowerCase() ===
// //           categoryName.trim().toLowerCase()
// //         );
// //       });

// //       console.log("FILTERED CATEGORY BOOKS FALLBACK:", filteredBooks);

// //       setCategoryBooks(filteredBooks);
// //     }
// //   } catch (err: any) {
// //     console.log("CATEGORY BOOKS FILTER ERROR:", err);

// //     if (err?.response?.status === 401) {
// //       localStorage.clear();
// //       window.location.href = "/login";
// //       return;
// //     }

// //     const message =
// //       err?.response?.data?.message ||
// //       err?.response?.data?.title ||
// //       "Failed to load category books.";

// //     setBooksError(
// //       typeof message === "string" ? message : "Failed to load category books."
// //     );
// //   } finally {
// //     setBooksLoading(false);
// //   }
// // };

//   const handleViewBooks = async (categoryName: string) => {
//   try {
//     setBooksLoading(true);
//     setBooksError("");
//     setSelectedCategoryName(categoryName);
//     setShowCategoryBooks(true);
//     setCategoryBooks([]);

//     const isValidForCategoryEndpoint = /^[A-Za-z]*$/.test(categoryName);

//     if (isValidForCategoryEndpoint) {
//       try {
//         const data = await categoryService.getBooksByCategory(categoryName);

//         console.log("CATEGORY BOOKS RESPONSE:", data);

//         setCategoryBooks(data || []);
//         return;
//       } catch (apiErr: any) {
//         console.log("CATEGORY BOOKS ENDPOINT ERROR:", apiErr);

//         if (apiErr?.response?.status !== 404) {
//           throw apiErr;
//         }

//         console.log(
//           "Category books endpoint returned 404. Using frontend fallback."
//         );
//       }
//     } else {
//       console.log(
//         "Category name does not match endpoint pattern. Using frontend fallback."
//       );
//     }

//     const allBooks = await bookService.getAll();

//     const filteredBooks = (allBooks || []).filter((book) => {
//       return (
//         book.categoryName?.trim().toLowerCase() ===
//         categoryName.trim().toLowerCase()
//       );
//     });

//     console.log("FILTERED CATEGORY BOOKS FALLBACK:", filteredBooks);

//     setCategoryBooks(filteredBooks);
//   } catch (err: any) {
//     console.log("CATEGORY BOOKS FILTER ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       "Failed to load category books.";

//     setBooksError(
//       typeof message === "string" ? message : "Failed to load category books."
//     );
//   } finally {
//     setBooksLoading(false);
//   }
// };



// // get gategory by author
// const handleViewAuthors = async (categoryName: string) => {
//   try {
//     setAuthorsLoading(true);
//     setAuthorsError("");
//     setSelectedAuthorsCategoryName(categoryName);
//     setShowCategoryAuthors(true);
//     setCategoryAuthors([]);

//     const isValidForCategoryEndpoint = /^[A-Za-z]*$/.test(categoryName);

//     if (isValidForCategoryEndpoint) {
//       try {
//         const data = await categoryService.getAuthorsByCategory(categoryName);

//         console.log("CATEGORY AUTHORS RESPONSE:", data);

//         setCategoryAuthors(data || []);
//         return;
//       } catch (apiErr: any) {
//         console.log("CATEGORY AUTHORS ENDPOINT ERROR:", apiErr);

//         if (apiErr?.response?.status !== 404) {
//           throw apiErr;
//         }

//         console.log(
//           "Category authors endpoint returned 404. Using frontend fallback."
//         );
//       }
//     } else {
//       console.log(
//         "Category name does not match endpoint pattern. Using frontend fallback for authors."
//       );
//     }

//     const allBooks = await bookService.getAll();

//     const booksInCategory = (allBooks || []).filter((book) => {
//       return (
//         book.categoryName?.trim().toLowerCase() ===
//         categoryName.trim().toLowerCase()
//       );
//     });

//     const authorsMap = new Map<string, Author>();

//     booksInCategory.forEach((book) => {
//       const authorName = book.authorName?.trim();

//       if (!authorName) return;

//       if (!authorsMap.has(authorName.toLowerCase())) {
//         authorsMap.set(authorName.toLowerCase(), {
//           id: book.id,
//           name: authorName,
//           numberOfBooks: 1,
//         });
//       } else {
//         const currentAuthor = authorsMap.get(authorName.toLowerCase());

//         if (currentAuthor) {
//           authorsMap.set(authorName.toLowerCase(), {
//             ...currentAuthor,
//             numberOfBooks: currentAuthor.numberOfBooks + 1,
//           });
//         }
//       }
//     });

//     const fallbackAuthors = Array.from(authorsMap.values());

//     console.log("FILTERED CATEGORY AUTHORS FALLBACK:", fallbackAuthors);

//     setCategoryAuthors(fallbackAuthors);
//   } catch (err: any) {
//     console.log("CATEGORY AUTHORS ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       "Failed to load category authors.";

//     setAuthorsError(
//       typeof message === "string"
//         ? message
//         : "Failed to load category authors."
//     );
//   } finally {
//     setAuthorsLoading(false);
//   }
// };
  

//   const closeCategoryBooks = () => {
//     setShowCategoryBooks(false);
//     setCategoryBooks([]);
//     setSelectedCategoryName("");
//     setBooksError("");
//   };
//   const closeCategoryAuthors = () => {
//   setShowCategoryAuthors(false);
//   setCategoryAuthors([]);
//   setSelectedAuthorsCategoryName("");
//   setAuthorsError("");
// };

//   // useEffect(() => {
//   //   const storedRole = localStorage.getItem("role");
//   //   setRole(storedRole || "");
//   //   fetchCategories();
//   // }, []);
// useEffect(() => {
//   const storedRole = localStorage.getItem("role");
//   setRole(storedRole || "");
// }, []);

// useEffect(() => {
//   fetchCategories(pageNumber, pageSize);
// }, [pageNumber, pageSize]);




//   useEffect(() => {
//     const filtered = categories.filter((category) => {
//       const categoryName = category.name?.toLowerCase() || "";
//       const categoryDescription = category.description?.toLowerCase() || "";

//       return (
//         categoryName.includes(searchTerm.toLowerCase()) ||
//         categoryDescription.includes(searchTerm.toLowerCase())
//       );
//     });

//     setFilteredCategories(filtered);
//   }, [searchTerm, categories]);

//   const totalBooks = categories.reduce(
//     (total, category) => total + (category.numberOfBooks || 0),
//     0
//   );

//   return (
//     <main className="min-h-screen bg-[#f7efe2] pt-32 text-[#10231f]">
//       <style jsx global>{`


// @keyframes modalIn {
//   0% {
//     opacity: 0;
//     transform: scale(0.96) translateY(18px);
//   }
//   100% {
//     opacity: 1;
//     transform: scale(1) translateY(0);
//   }
// }

// .modal-in {
//   animation: modalIn 0.25s ease-out both;
// }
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

//         .fade-up {
//           animation: fadeUp 0.75s ease-out both;
//         }

//         .float-soft {
//           animation: floatSoft 5s ease-in-out infinite;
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
//                 Library Categories
//               </div>

//               <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
//                 Organize books into clear reading categories.
//               </h1>

//               <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5f6b64]">
//                 Browse all library categories, search by name or description,
//                 and view the books connected to each category.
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
//                     {showAddForm ? "Close Form" : "Add Category"}
//                   </button>
//                 )}
//               </div>
//             </div>

//             <div className="relative">
//               <div className="absolute -left-4 top-8 z-10 hidden rounded-3xl bg-white/85 p-4 shadow-xl backdrop-blur md:block float-soft">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
//                     <Layers size={21} />
//                   </div>
//                   <div>
//                     <p className="text-sm font-black">Smart Groups</p>
//                     <p className="text-xs text-[#68756d]">Books by category</p>
//                   </div>
//                 </div>
//               </div>

//               <img
//                 src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1000&q=80"
//                 alt="Books categories"
//                 className="h-[340px] w-full rounded-[2rem] object-cover shadow-2xl shadow-[#10231f]/15"
//               />
//             </div>
//           </section>

//           {isAdmin && showAddForm && (
//             <CategoryFormSection
//               title="Add New Category"
//               description="Create a new category for organizing books."
//               name={name}
//               setName={setName}
//               categoryDescription={description}
//               setCategoryDescription={setDescription}
//               onSubmit={handleCreateCategory}
//               submitLabel={creating ? "Creating..." : "Create Category"}
//               disabled={creating}
//               onCancel={() => {
//                 setShowAddForm(false);
//                 setName("");
//                 setDescription("");
//               }}
//             />
//           )}

//           {isAdmin && editingCategory !== null && (
//             <CategoryFormSection
//               title={`Edit Category #${editingCategory.id}`}
//               description="Update selected category details."
//               name={editName}
//               setName={setEditName}
//               categoryDescription={editDescription}
//               setCategoryDescription={setEditDescription}
//               onSubmit={handleUpdateCategory}
//               submitLabel={updating ? "Saving..." : "Save Changes"}
//               disabled={updating}
//               onCancel={cancelEdit}
//             />
//           )}

//           <section className="mt-8 grid gap-5 md:grid-cols-3">
//            <StatCard
//   title="Total Categories"
//   value={loading ? "..." : totalCount}
//   icon={<Layers size={25} />}
//   color="dark"
// />

//             <StatCard
//               title="Books in Categories"
//               value={loading ? "..." : totalBooks}
//               icon={<BookOpen size={25} />}
//               color="gold"
//             />

//             <StatCard
//               title="Search Results"
//               value={loading ? "..." : filteredCategories.length}
//               icon={<Search size={25} />}
//               color="sage"
//             />
//           </section>

//           {/* {showCategoryBooks && (
//             <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
//               <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
//                 <div>
//                   <h2 className="text-2xl font-black text-[#10231f]">
//                     Books in {selectedCategoryName}
//                   </h2>

//                   <p className="mt-1 text-sm font-medium text-[#68756d]">
// Books related to this category.                  </p>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={closeCategoryBooks}
//                   className="inline-flex items-center gap-2 rounded-full bg-[#f7efe2] px-4 py-2 text-sm font-black text-[#10231f] transition hover:bg-white"
//                 >
//                   <XCircle size={18} />
//                   Close
//                 </button>
//               </div>

//               {booksLoading && (
//                 <div className="p-6">
//                   <div className="animate-pulse space-y-4">
//                     <div className="h-24 rounded-3xl bg-[#f7efe2]" />
//                     <div className="h-24 rounded-3xl bg-[#f7efe2]" />
//                   </div>
//                 </div>
//               )}

//               {booksError && (
//                 <div className="p-6">
//                   <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
//                     {booksError}
//                   </div>
//                 </div>
//               )}

//               {!booksLoading && !booksError && (
//                 <div className="p-6">
//                   {categoryBooks.length === 0 ? (
//                     <div className="flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-12 text-center">
//                       <BookOpen size={36} className="text-[#c89b5b]" />
//                       <h3 className="mt-4 text-xl font-black">
//                         No books found
//                       </h3>
//                       <p className="mt-2 text-sm text-[#68756d]">
//                         No books match this category name in the books list.
//                       </p>
//                     </div>
//                   ) : (
//                     <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
//                       {categoryBooks.map((book) => (
//                         <BookCard key={book.id} book={book} />
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </section>
//           )} */}

          




//           <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
//             <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
//               <div>
//                 <h2 className="text-2xl font-black text-[#10231f]">
//                   Category List
//                 </h2>

//                 <p className="mt-1 text-sm font-medium text-[#68756d]">
//                   View and search all categories in the library system.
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
//                   placeholder="Search categories..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3 pl-11 pr-4 text-sm font-semibold text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//                 />
//               </div>
//             </div>

//             {loading && (
//               <div className="p-6">
//                 <div className="animate-pulse space-y-4">
//                   <div className="h-20 rounded-3xl bg-[#f7efe2]" />
//                   <div className="h-20 rounded-3xl bg-[#f7efe2]" />
//                   <div className="h-20 rounded-3xl bg-[#f7efe2]" />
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
//               <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
//                 {filteredCategories.length === 0 ? (
//                   <div className="col-span-full flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-14 text-center">
//                     <Layers size={38} className="text-[#c89b5b]" />
//                     <h3 className="mt-4 text-xl font-black">
//                       No categories found
//                     </h3>
//                     <p className="mt-2 text-sm text-[#68756d]">
//                       Try changing your search term.
//                     </p>
//                   </div>
//                 ) : (
//                   filteredCategories.map((category) => (
//                     <article
//                       key={category.id}
//                       className="group rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/65 p-6 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-[#10231f]/10"
//                     >
//                       <div className="mb-5 flex items-start justify-between gap-4">
//                         <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition group-hover:bg-[#c89b5b]">
//                           <Layers size={25} />
//                         </div>

//                         <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">
//                           {category.numberOfBooks} books
//                         </span>
//                       </div>

//                       <h3 className="text-2xl font-black text-[#10231f]">
//                         {category.name}
//                       </h3>

//                       <p className="mt-3 line-clamp-3 min-h-[72px] leading-7 text-[#68756d]">
//                         {category.description || "No description available."}
//                       </p>

//                       <div className="mt-6 flex flex-wrap gap-2">
//                         {/* <button
//                           type="button"
//                           onClick={() => handleViewBooks(category.name)}
//                           className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//                         >
//                           <Eye size={16} />
//                           View Books
//                         </button> */}
//                         <button
//   type="button"
//   onClick={() => handleViewBooks(category.name)}
//   className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
// >
//   <Eye size={16} />
//   View Books
// </button>

// <button
//   type="button"
//   onClick={() => handleViewAuthors(category.name)}
//   className="inline-flex items-center gap-2 rounded-full bg-[#c89b5b] px-4 py-2 text-sm font-black text-white transition hover:bg-[#b88746]"
// >
//   <UsersRound size={16} />
//   View Authors
// </button>


//                         {isAdmin && (
//                           <>
//                             <button
//                               type="button"
//                               onClick={() => startEdit(category)}
//                               className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#10231f] transition hover:bg-[#f7efe2]"
//                             >
//                               <Pencil size={16} />
//                               Edit
//                             </button>

//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleDeleteCategory(category.id)
//                               }
//                               disabled={deletingId === category.id}
//                               className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
//                             >
//                               <Trash2 size={16} />
//                               Delete
//                             </button>
//                           </>
//                         )}
//                       </div>
//                     </article>
//                   ))
//                 )}
//               </div>
//             )}


//      {!loading && !error && (
//   <PaginationFooter
//     pageNumber={pageNumber}
//     totalPages={totalPages}
//     totalCount={totalCount}
//     pageSize={pageSize}
//     setPageSize={setPageSize}
//     setPageNumber={setPageNumber}
//   />
// )}
//           </section>
//         </div>
//       </section>


//       {/* {showCategoryBooks && (
//   <div
//     className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
//     onClick={closeCategoryBooks}
//   >
//     <div
//       className="modal-in max-h-[85vh] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
//       onClick={(e) => e.stopPropagation()}
//     >
//       <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
//         <div>
//           <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
//             Category Books
//           </p>

//           <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
//             Books in {selectedCategoryName}
//           </h2>

//           <p className="mt-1 text-sm font-medium text-[#68756d]">
//             Books related to this category.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={closeCategoryBooks}
//           className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//         >
//           <XCircle size={18} />
//           Close
//         </button>
//       </div>

//       <div className="max-h-[65vh] overflow-y-auto p-6">
//         {booksLoading && (
//           <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
//             <div className="h-40 animate-pulse rounded-3xl bg-white/70" />
//             <div className="h-40 animate-pulse rounded-3xl bg-white/70" />
//             <div className="h-40 animate-pulse rounded-3xl bg-white/70" />
//           </div>
//         )}

//         {booksError && (
//           <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
//             {booksError}
//           </div>
//         )}

//         {!booksLoading && !booksError && (
//           <>
//             {categoryBooks.length === 0 ? (
//               <div className="flex flex-col items-center justify-center rounded-3xl bg-white/55 px-6 py-14 text-center">
//                 <BookOpen size={38} className="text-[#c89b5b]" />

//                 <h3 className="mt-4 text-xl font-black text-[#10231f]">
//                   No books found
//                 </h3>

//                 <p className="mt-2 text-sm text-[#68756d]">
//                   No books match this category name.
//                 </p>
//               </div>
//             ) : (
//               <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
//                 {categoryBooks.map((book) => (
//                   <BookCard key={book.id} book={book} />
//                 ))}
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   </div>
// )} */}

//       {showCategoryBooks && (
//   <div
//     className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
//     onClick={closeCategoryBooks}
//   >
//     <div
//       className={`modal-in max-h-[85vh] w-full overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30 ${
//         categoryBooks.length <= 1
//           ? "max-w-2xl"
//           : categoryBooks.length === 2
//           ? "max-w-4xl"
//           : "max-w-5xl"
//       }`}
//       onClick={(e) => e.stopPropagation()}
//     >
//       <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
//         <div>
//           <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
//             Category Books
//           </p>

//           <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
//             Books in {selectedCategoryName}
//           </h2>

//           <p className="mt-1 text-sm font-medium text-[#68756d]">
//             {categoryBooks.length > 0
//               ? `${categoryBooks.length} book${
//                   categoryBooks.length !== 1 ? "s" : ""
//                 } found in this category.`
//               : "Books related to this category."}
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={closeCategoryBooks}
//           className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//         >
//           <XCircle size={18} />
//           Close
//         </button>
//       </div>

//       <div className="max-h-[65vh] overflow-y-auto p-6">
//         {booksLoading && (
//           <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
//             <div className="h-52 animate-pulse rounded-3xl bg-white/70" />
//             <div className="hidden h-52 animate-pulse rounded-3xl bg-white/70 md:block" />
//           </div>
//         )}

//         {booksError && (
//           <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
//             {booksError}
//           </div>
//         )}

//         {!booksLoading && !booksError && (
//           <>
//             {categoryBooks.length === 0 ? (
//               <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-3xl bg-white/55 px-6 py-14 text-center">
//                 <BookOpen size={38} className="text-[#c89b5b]" />

//                 <h3 className="mt-4 text-xl font-black text-[#10231f]">
//                   No books found
//                 </h3>

//                 <p className="mt-2 text-sm text-[#68756d]">
//                   No books match this category name.
//                 </p>
//               </div>
//             ) : (
//               <div
//                 className={`mx-auto grid justify-center gap-4 ${
//                   categoryBooks.length === 1
//                     ? "max-w-xl grid-cols-1"
//                     : categoryBooks.length === 2
//                     ? "max-w-3xl grid-cols-1 md:grid-cols-2"
//                     : "max-w-5xl grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
//                 }`}
//               >
//                 {categoryBooks.map((book) => (
//                   <BookCard key={book.id} book={book} />
//                 ))}
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   </div>
// )}

//       {/* popup for show category by authors */}
      
//       {showCategoryAuthors && (
//   <div
//     className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
//     onClick={closeCategoryAuthors}
//   >
//     <div
//       className={`modal-in max-h-[85vh] w-full overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30 ${
//         categoryAuthors.length <= 1
//           ? "max-w-2xl"
//           : categoryAuthors.length === 2
//           ? "max-w-4xl"
//           : "max-w-5xl"
//       }`}
//       onClick={(e) => e.stopPropagation()}
//     >
//       <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
//         <div>
//           <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
//             Category Authors
//           </p>

//           <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
//             Authors in {selectedAuthorsCategoryName}
//           </h2>

//           <p className="mt-1 text-sm font-medium text-[#68756d]">
//             {categoryAuthors.length > 0
//               ? `${categoryAuthors.length} author${
//                   categoryAuthors.length !== 1 ? "s" : ""
//                 } found in this category.`
//               : "Authors related to this category."}
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={closeCategoryAuthors}
//           className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//         >
//           <XCircle size={18} />
//           Close
//         </button>
//       </div>

//       <div className="max-h-[65vh] overflow-y-auto p-6">
//         {authorsLoading && (
//           <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
//             <div className="h-36 animate-pulse rounded-3xl bg-white/70" />
//             <div className="hidden h-36 animate-pulse rounded-3xl bg-white/70 md:block" />
//           </div>
//         )}

//         {authorsError && (
//           <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
//             {authorsError}
//           </div>
//         )}

//         {!authorsLoading && !authorsError && (
//           <>
//             {categoryAuthors.length === 0 ? (
//               <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-3xl bg-white/55 px-6 py-14 text-center">
//                 <UsersRound size={38} className="text-[#c89b5b]" />

//                 <h3 className="mt-4 text-xl font-black text-[#10231f]">
//                   No authors found
//                 </h3>

//                 <p className="mt-2 text-sm text-[#68756d]">
//                   No authors match this category.
//                 </p>
//               </div>
//             ) : (
//               <div
//                 className={`mx-auto grid justify-center gap-4 ${
//                   categoryAuthors.length === 1
//                     ? "max-w-xl grid-cols-1"
//                     : categoryAuthors.length === 2
//                     ? "max-w-3xl grid-cols-1 md:grid-cols-2"
//                     : "max-w-5xl grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
//                 }`}
//               >
//                 {categoryAuthors.map((author) => (
//                   <AuthorMiniCard key={`${author.id}-${author.name}`} author={author} />
//                 ))}
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   </div>
// )}
//     </main>
//   );
// }

// function CategoryFormSection({
//   title,
//   description,
//   name,
//   setName,
//   categoryDescription,
//   setCategoryDescription,
//   onSubmit,
//   submitLabel,
//   disabled,
//   onCancel,
// }: {
//   title: string;
//   description: string;
//   name: string;
//   setName: (value: string) => void;
//   categoryDescription: string;
//   setCategoryDescription: (value: string) => void;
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
//             Category Name
//           </label>

//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Example: Science Fiction"
//             className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//           />
//         </div>

//         <div>
//           <label className="mb-2 block text-sm font-black text-[#10231f]">
//             Description
//           </label>

//           <input
//             type="text"
//             value={categoryDescription}
//             onChange={(e) => setCategoryDescription(e.target.value)}
//             placeholder="Short description"
//             className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//           />
//         </div>

//         <div className="flex gap-3 md:col-span-2">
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
//     // <article className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-2 hover:bg-white">
//     <article className="rounded-[1.75rem] border border-[#10231f]/10 bg-[#f7efe2]/70 p-5 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl">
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
//             {book.authorName || "No author"}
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
//           <BookOpen size={17} className="text-[#c89b5b]" />
//           <span>Borrow Records: {book.numberOfBorrowRecords}</span>
//         </div>
//       </div>

//       {book.bookFileUrl && book.bookFileUrl !== "string" && (
//         <a
//           href={book.bookFileUrl}
//           target="_blank"
//           rel="noreferrer"
//           // className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//       className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-xs font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//         >
//           <ExternalLink size={16} />
//           Open File
//         </a>
//       )}
//     </article>
//   );
// }


// function AuthorMiniCard({ author }: { author: Author }) {
//   return (
//     <article className="rounded-[1.75rem] border border-[#10231f]/10 bg-[#f7efe2]/70 p-5 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl">
//       <div className="mb-4 flex items-start justify-between gap-3">
//         <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
//           <UsersRound size={22} />
//         </div>

//         <span className="inline-flex items-center gap-1 rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black text-[#8b642d]">
//           <BookOpen size={14} />
//           {author.numberOfBooks} books
//         </span>
//       </div>

//       <h3 className="text-xl font-black text-[#10231f]">{author.name}</h3>

//       <p className="mt-2 text-sm font-semibold text-[#68756d]">
//         Related author in this category.
//       </p>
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
//         Page <span className="font-black text-[#10231f]">{pageNumber}</span> of{" "}
//         <span className="font-black text-[#10231f]">{totalPages}</span> — Total
//         Categories:{" "}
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

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Layers,
  Search,
  BookOpen,
  Plus,
  X,
  Save,
  Pencil,
  Trash2,
  Eye,
  XCircle,
  CheckCircle,
  AlertCircle,
  Calendar,
  Library,
  ExternalLink,
  ArrowRight,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { categoryService } from "@/services/category.service";
import { bookService } from "@/services/book.service";
import { Author } from "@/types/author";
import { Category } from "@/types/category";
import { Book } from "@/types/book";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);

  const [role, setRole] = useState("");
  const isAdmin = role === "Admin";

  const [searchTerm, setSearchTerm] = useState("");


  const [pageNumber, setPageNumber] = useState(1);
const [pageSize, setPageSize] = useState(5);
const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [updating, setUpdating] = useState(false);

  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deleteConfirmCategory, setDeleteConfirmCategory] = useState<Category | null>(null);

  const [selectedCategoryName, setSelectedCategoryName] = useState("");
  const [categoryBooks, setCategoryBooks] = useState<Book[]>([]);
  const [booksLoading, setBooksLoading] = useState(false);
  const [booksError, setBooksError] = useState("");
  const [showCategoryBooks, setShowCategoryBooks] = useState(false);



  // get categoryby authors
  const [selectedAuthorsCategoryName, setSelectedAuthorsCategoryName] = useState("");
const [categoryAuthors, setCategoryAuthors] = useState<Author[]>([]);
const [authorsLoading, setAuthorsLoading] = useState(false);
const [authorsError, setAuthorsError] = useState("");
const [showCategoryAuthors, setShowCategoryAuthors] = useState(false);

  

  // const fetchCategories = async () => {
  //   try {
  //     setLoading(true);
  //     setError("");

  //     const data = await categoryService.getAll();

  //     console.log("CATEGORIES RESPONSE:", data);

  //     setCategories(data || []);
  //     setFilteredCategories(data || []);
  //   } catch (err: any) {
  //     console.log("CATEGORIES ERROR:", err);

  //     if (err?.response?.status === 401) {
  //       localStorage.clear();
  //       window.location.href = "/login";
  //       return;
  //     }

  //     const message =
  //       err?.response?.data?.message ||
  //       err?.response?.data?.title ||
  //       "Failed to load categories.";

  //     setError(message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };



const fetchCategories = async (
  currentPage: number = pageNumber,
  currentPageSize: number = pageSize
) => {
  try {
    setLoading(true);
    setError("");

    const data = await categoryService.getPaginated(
      currentPage,
      currentPageSize
    );

    console.log("PAGINATED CATEGORIES RESPONSE:", data);

    setCategories(data.items || []);
    setFilteredCategories(data.items || []);
    setTotalCount(data.totalCount || 0);
    setTotalPages(data.totalPages || 1);
  } catch (err: any) {
    console.log("CATEGORIES PAGINATION ERROR:", err);

    if (err?.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      "Failed to load categories.";

    setError(message);
  } finally {
    setLoading(false);
  }
};


  const getErrorMessage = (err: any, fallback: string) => {
    const data = err?.response?.data;

    if (!data) return fallback;
    if (typeof data === "string") return data;

    if (data.errors) {
      const messages = Object.entries(data.errors)
        .flatMap(([field, errors]) => {
          if (Array.isArray(errors)) {
            return errors.map((error) => `${field}: ${error}`);
          }

          return [`${field}: ${String(errors)}`];
        })
        .join(" | ");

      return messages || data.title || fallback;
    }

    return data.message || data.title || fallback;
  };

  const showToast = (
    message: string,
    type: "success" | "error" = "success"
  ) => {
    setToast({ message, type });
  };

  const handleCreateCategory = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isAdmin) {
      showToast("Only admin users can create categories.", "error");
      return;
    }

    if (!name.trim()) {
      showToast("Category name is required.", "error");
      return;
    }

    try {
      setCreating(true);

      const response = await categoryService.create({
        name: name.trim(),
        description: description.trim(),
      });

      console.log("CREATE CATEGORY RESPONSE:", response);

      setName("");
      setDescription("");
      setShowAddForm(false);
      showToast("Category added successfully 🎉", "success");

      setPageNumber(1);
      await fetchCategories(1, pageSize);
    } catch (err: any) {
      console.log("CREATE CATEGORY ERROR:", err);
      showToast(getErrorMessage(err, "Failed to create category."), "error");
    } finally {
      setCreating(false);
    }
  };

  const startEdit = (category: Category) => {
    if (!isAdmin) {
      showToast("Only admin users can update categories.", "error");
      return;
    }

    setEditingCategory(category);
    setEditName(category.name);
    setEditDescription(category.description || "");
    setShowAddForm(false);
  };

  const cancelEdit = () => {
    setEditingCategory(null);
    setEditName("");
    setEditDescription("");
  };

  const handleUpdateCategory = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isAdmin) {
      showToast("Only admin users can update categories.", "error");
      return;
    }

    if (!editingCategory) return;

    if (!editName.trim()) {
      showToast("Category name is required.", "error");
      return;
    }

    try {
      setUpdating(true);

      const response = await categoryService.update(editingCategory.id, {
        categoryId: editingCategory.id,
        name: editName.trim(),
        description: editDescription.trim(),
      });

      console.log("UPDATE CATEGORY RESPONSE:", response);

      cancelEdit();
      showToast("Category updated successfully 🎉", "success");
      await fetchCategories(pageNumber, pageSize);
    } catch (err: any) {
      console.log("UPDATE CATEGORY ERROR:", err);
      showToast(getErrorMessage(err, "Failed to update category."), "error");
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteCategory = async (category: Category) => {
    if (!isAdmin) {
      showToast("Only admin users can delete categories.", "error");
      return;
    }

    try {
      setDeletingId(category.id);

      const response = await categoryService.delete(category.id);

      console.log("DELETE CATEGORY RESPONSE:", response);

      setDeleteConfirmCategory(null);
      showToast("Category deleted successfully 🎉", "success");

      const isLastItemOnPage = filteredCategories.length === 1 && pageNumber > 1;
      const nextPage = isLastItemOnPage ? pageNumber - 1 : pageNumber;

      if (isLastItemOnPage) {
        setPageNumber(nextPage);
      }

      await fetchCategories(nextPage, pageSize);
    } catch (err: any) {
      console.log("DELETE CATEGORY ERROR:", err);
      showToast(getErrorMessage(err, "Failed to delete category."), "error");
    } finally {
      setDeletingId(null);
    }
  };

//   const handleViewBooks = async (categoryName: string) => {
//     try {
//       setBooksLoading(true);
//       setBooksError("");
//       setSelectedCategoryName(categoryName);
//       setShowCategoryBooks(true);
//       setCategoryBooks([]);

//       // const allBooks = await bookService.getAll();

//       // console.log("ALL BOOKS RESPONSE:", allBooks);

//       // const filteredBooks = allBooks.filter((book) => {
//       //   return (
//       //     book.categoryName?.trim().toLowerCase() ===
//       //     categoryName.trim().toLowerCase()
//       //   );
//       // });

//       // console.log("FILTERED CATEGORY BOOKS:", filteredBooks);

//       // setCategoryBooks(filteredBooks);

//    const data = await categoryService.getBooksByCategory(categoryName);

// console.log("CATEGORY BOOKS RESPONSE:", data);

// setCategoryBooks(data || []);
//     } catch (err: any) {
//       console.log("CATEGORY BOOKS FILTER ERROR:", err);

//       if (err?.response?.status === 401) {
//         localStorage.clear();
//         window.location.href = "/login";
//         return;
//       }

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         "Failed to load category books.";

//       setBooksError(message);
//     } finally {
//       setBooksLoading(false);
//     }
//   };


// const handleViewBooks = async (categoryName: string) => {
//   try {
//     setBooksLoading(true);
//     setBooksError("");
//     setSelectedCategoryName(categoryName);
//     setShowCategoryBooks(true);
//     setCategoryBooks([]);

//     try {
//       const data = await categoryService.getBooksByCategory(categoryName);

//       console.log("CATEGORY BOOKS RESPONSE:", data);

//       setCategoryBooks(data || []);
//       return;
//     } catch (apiErr: any) {
//       console.log("CATEGORY BOOKS ENDPOINT ERROR:", apiErr);

//       if (apiErr?.response?.status !== 404) {
//         throw apiErr;
//       }

//       console.log(
//         "Category books endpoint returned 404. Using frontend fallback."
//       );

//       const allBooks = await bookService.getAll();

//       const filteredBooks = (allBooks || []).filter((book) => {
//         return (
//           book.categoryName?.trim().toLowerCase() ===
//           categoryName.trim().toLowerCase()
//         );
//       });

//       console.log("FILTERED CATEGORY BOOKS FALLBACK:", filteredBooks);

//       setCategoryBooks(filteredBooks);
//     }
//   } catch (err: any) {
//     console.log("CATEGORY BOOKS FILTER ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       "Failed to load category books.";

//     setBooksError(
//       typeof message === "string" ? message : "Failed to load category books."
//     );
//   } finally {
//     setBooksLoading(false);
//   }
// };

  const handleViewBooks = async (categoryName: string) => {
  try {
    setBooksLoading(true);
    setBooksError("");
    setSelectedCategoryName(categoryName);
    setShowCategoryBooks(true);
    setCategoryBooks([]);

    const isValidForCategoryEndpoint = /^[A-Za-z]*$/.test(categoryName);

    if (isValidForCategoryEndpoint) {
      try {
        const data = await categoryService.getBooksByCategory(categoryName);

        console.log("CATEGORY BOOKS RESPONSE:", data);

        setCategoryBooks(data || []);
        return;
      } catch (apiErr: any) {
        console.log("CATEGORY BOOKS ENDPOINT ERROR:", apiErr);

        if (apiErr?.response?.status !== 404) {
          throw apiErr;
        }

        console.log(
          "Category books endpoint returned 404. Using frontend fallback."
        );
      }
    } else {
      console.log(
        "Category name does not match endpoint pattern. Using frontend fallback."
      );
    }

    const allBooks = await bookService.getAll();

    const filteredBooks = (allBooks || []).filter((book) => {
      return (
        book.categoryName?.trim().toLowerCase() ===
        categoryName.trim().toLowerCase()
      );
    });

    console.log("FILTERED CATEGORY BOOKS FALLBACK:", filteredBooks);

    setCategoryBooks(filteredBooks);
  } catch (err: any) {
    console.log("CATEGORY BOOKS FILTER ERROR:", err);

    if (err?.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      "Failed to load category books.";

    setBooksError(
      typeof message === "string" ? message : "Failed to load category books."
    );
  } finally {
    setBooksLoading(false);
  }
};



// get gategory by author 
const handleViewAuthors = async (categoryName: string) => {
  try {
    setAuthorsLoading(true);
    setAuthorsError("");
    setSelectedAuthorsCategoryName(categoryName);
    setShowCategoryAuthors(true);
    setCategoryAuthors([]);

    const isValidForCategoryEndpoint = /^[A-Za-z]*$/.test(categoryName);

    if (isValidForCategoryEndpoint) {
      try {
        const data = await categoryService.getAuthorsByCategory(categoryName);

        console.log("CATEGORY AUTHORS RESPONSE:", data);

        setCategoryAuthors(data || []);
        return;
      } catch (apiErr: any) {
        console.log("CATEGORY AUTHORS ENDPOINT ERROR:", apiErr);

        if (apiErr?.response?.status !== 404) {
          throw apiErr;
        }

        console.log(
          "Category authors endpoint returned 404. Using frontend fallback."
        );
      }
    } else {
      console.log(
        "Category name does not match endpoint pattern. Using frontend fallback for authors."
      );
    }

    const allBooks = await bookService.getAll();

    const booksInCategory = (allBooks || []).filter((book) => {
      return (
        book.categoryName?.trim().toLowerCase() ===
        categoryName.trim().toLowerCase()
      );
    });

    const authorsMap = new Map<string, Author>();

    booksInCategory.forEach((book) => {
      const authorName = book.authorName?.trim();

      if (!authorName) return;

      if (!authorsMap.has(authorName.toLowerCase())) {
        authorsMap.set(authorName.toLowerCase(), {
          id: book.id,
          name: authorName,
          numberOfBooks: 1,
        });
      } else {
        const currentAuthor = authorsMap.get(authorName.toLowerCase());

        if (currentAuthor) {
          authorsMap.set(authorName.toLowerCase(), {
            ...currentAuthor,
            numberOfBooks: currentAuthor.numberOfBooks + 1,
          });
        }
      }
    });

    const fallbackAuthors = Array.from(authorsMap.values());

    console.log("FILTERED CATEGORY AUTHORS FALLBACK:", fallbackAuthors);

    setCategoryAuthors(fallbackAuthors);
  } catch (err: any) {
    console.log("CATEGORY AUTHORS ERROR:", err);

    if (err?.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      "Failed to load category authors.";

    setAuthorsError(
      typeof message === "string"
        ? message
        : "Failed to load category authors."
    );
  } finally {
    setAuthorsLoading(false);
  }
};
  

  const closeCategoryBooks = () => {
    setShowCategoryBooks(false);
    setCategoryBooks([]);
    setSelectedCategoryName("");
    setBooksError("");
  };
  const closeCategoryAuthors = () => {
  setShowCategoryAuthors(false);
  setCategoryAuthors([]);
  setSelectedAuthorsCategoryName("");
  setAuthorsError("");
};

  // useEffect(() => {
  //   const storedRole = localStorage.getItem("role");
  //   setRole(storedRole || "");
  //   fetchCategories();
  // }, []);
useEffect(() => {
  const storedRole = localStorage.getItem("role");
  setRole(storedRole || "");
}, []);

useEffect(() => {
  fetchCategories(pageNumber, pageSize);
}, [pageNumber, pageSize]);


useEffect(() => {
  if (!toast) return;

  const timer = setTimeout(() => {
    setToast(null);
  }, 3500);

  return () => clearTimeout(timer);
}, [toast]);




  useEffect(() => {
    const filtered = categories.filter((category) => {
      const categoryName = category.name?.toLowerCase() || "";
      const categoryDescription = category.description?.toLowerCase() || "";

      return (
        categoryName.includes(searchTerm.toLowerCase()) ||
        categoryDescription.includes(searchTerm.toLowerCase())
      );
    });

    setFilteredCategories(filtered);
  }, [searchTerm, categories]);

  const totalBooks = categories.reduce(
    (total, category) => total + (category.numberOfBooks || 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#f7efe2] pt-32 text-[#10231f]">
      <style jsx global>{`

@keyframes toastSlide {
  0% {
    opacity: 0;
    transform: translateY(-18px) translateX(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0) translateX(0);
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

.modal-in {
  animation: modalIn 0.25s ease-out both;
}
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

        .fade-up {
          animation: fadeUp 0.75s ease-out both;
        }

        .float-soft {
          animation: floatSoft 5s ease-in-out infinite;
        }
      `}</style>

      <section className="relative overflow-hidden px-6 pb-16">
        <div className="absolute left-[-160px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
        <div className="absolute right-[-180px] top-24 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
        <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <section className="fade-up grid items-center gap-8 rounded-[2.5rem] border border-[#10231f]/10 bg-white/55 p-6 shadow-2xl shadow-[#10231f]/10 backdrop-blur md:grid-cols-[1.05fr_0.95fr] md:p-8">
            <div className="p-2 md:p-4">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-[#f7efe2]/80 px-4 py-2 text-sm font-black text-[#3a2a1d]">
                <Sparkles size={17} className="text-[#c89b5b]" />
                Library Categories
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
                Organize books into clear reading categories.
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5f6b64]">
                Browse all library categories, search by name or description,
                and view the books connected to each category.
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
                      setShowAddForm(true);
                      cancelEdit();
                      setName("");
                      setDescription("");
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c89b5b] px-6 py-3.5 text-sm font-black text-white shadow-xl shadow-[#c89b5b]/20 transition hover:-translate-y-1 hover:bg-[#b88746]"
                  >
                    <Plus size={18} />
                    Add Category
                  </button>
                )}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 top-8 z-10 hidden rounded-3xl bg-white/85 p-4 shadow-xl backdrop-blur md:block float-soft">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                    <Layers size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-black">Smart Groups</p>
                    <p className="text-xs text-[#68756d]">Books by category</p>
                  </div>
                </div>
              </div>

              <img
                src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1000&q=80"
                alt="Books categories"
                className="h-[340px] w-full rounded-[2rem] object-cover shadow-2xl shadow-[#10231f]/15"
              />
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-3">
           <StatCard
  title="Total Categories"
  value={loading ? "..." : totalCount}
  icon={<Layers size={25} />}
  color="dark"
/>

            <StatCard
              title="Books in Categories"
              value={loading ? "..." : totalBooks}
              icon={<BookOpen size={25} />}
              color="gold"
            />

            <StatCard
              title="Search Results"
              value={loading ? "..." : filteredCategories.length}
              icon={<Search size={25} />}
              color="sage"
            />
          </section>

    
      {isAdmin && showAddForm && (
        <CategoryFormModal
          title="Add New Category"
          badge="New Category"
          description="Create a new category for organizing books."
          name={name}
          setName={setName}
          categoryDescription={description}
          setCategoryDescription={setDescription}
          onSubmit={handleCreateCategory}
          submitLabel={creating ? "Creating..." : "Create Category"}
          disabled={creating}
          onClose={() => {
            setShowAddForm(false);
            setName("");
            setDescription("");
          }}
        />
      )}

      {isAdmin && editingCategory && (
        <CategoryFormModal
          title={`Edit Category #${editingCategory.id}`}
          badge="Edit Category"
          description="Update selected category details."
          name={editName}
          setName={setEditName}
          categoryDescription={editDescription}
          setCategoryDescription={setEditDescription}
          onSubmit={handleUpdateCategory}
          submitLabel={updating ? "Saving..." : "Save Changes"}
          disabled={updating}
          onClose={cancelEdit}
        />
      )}

      {deleteConfirmCategory && (
        <ConfirmDeleteModal
          category={deleteConfirmCategory}
          deletingId={deletingId}
          onCancel={() => setDeleteConfirmCategory(null)}
          onConfirm={() => handleDeleteCategory(deleteConfirmCategory)}
        />
      )}

      {toast && (
        <ToastMessage
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* {showCategoryBooks && (
            <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
              <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-black text-[#10231f]">
                    Books in {selectedCategoryName}
                  </h2>

                  <p className="mt-1 text-sm font-medium text-[#68756d]">
Books related to this category.                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeCategoryBooks}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f7efe2] px-4 py-2 text-sm font-black text-[#10231f] transition hover:bg-white"
                >
                  <XCircle size={18} />
                  Close
                </button>
              </div>

              {booksLoading && (
                <div className="p-6">
                  <div className="animate-pulse space-y-4">
                    <div className="h-24 rounded-3xl bg-[#f7efe2]" />
                    <div className="h-24 rounded-3xl bg-[#f7efe2]" />
                  </div>
                </div>
              )}

              {booksError && (
                <div className="p-6">
                  <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
                    {booksError}
                  </div>
                </div>
              )}

              {!booksLoading && !booksError && (
                <div className="p-6">
                  {categoryBooks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-12 text-center">
                      <BookOpen size={36} className="text-[#c89b5b]" />
                      <h3 className="mt-4 text-xl font-black">
                        No books found
                      </h3>
                      <p className="mt-2 text-sm text-[#68756d]">
                        No books match this category name in the books list.
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {categoryBooks.map((book) => (
                        <BookCard key={book.id} book={book} />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>
          )} */}

          




          <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
            <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#10231f]">
                  Category List
                </h2>

                <p className="mt-1 text-sm font-medium text-[#68756d]">
                  View and search all categories in the library system.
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
                  placeholder="Search categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3 pl-11 pr-4 text-sm font-semibold text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />
              </div>
            </div>

            {loading && (
              <div className="p-6">
                <div className="animate-pulse space-y-4">
                  <div className="h-20 rounded-3xl bg-[#f7efe2]" />
                  <div className="h-20 rounded-3xl bg-[#f7efe2]" />
                  <div className="h-20 rounded-3xl bg-[#f7efe2]" />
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
              <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredCategories.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-14 text-center">
                    <Layers size={38} className="text-[#c89b5b]" />
                    <h3 className="mt-4 text-xl font-black">
                      No categories found
                    </h3>
                    <p className="mt-2 text-sm text-[#68756d]">
                      Try changing your search term.
                    </p>
                  </div>
                ) : (
                  filteredCategories.map((category) => (
                    <article
                      key={category.id}
                      className="group rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/65 p-6 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-[#10231f]/10"
                    >
                      <div className="mb-5 flex items-start justify-between gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition group-hover:bg-[#c89b5b]">
                          <Layers size={25} />
                        </div>

                        <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">
                          {category.numberOfBooks} books
                        </span>
                      </div>

                      <h3 className="text-2xl font-black text-[#10231f]">
                        {category.name}
                      </h3>

                      <p className="mt-3 line-clamp-3 min-h-[72px] leading-7 text-[#68756d]">
                        {category.description || "No description available."}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {/* <button
                          type="button"
                          onClick={() => handleViewBooks(category.name)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
                        >
                          <Eye size={16} />
                          View Books
                        </button> */}
                        <button
  type="button"
  onClick={() => handleViewBooks(category.name)}
  className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
>
  <Eye size={16} />
  View Books
</button>

<button
  type="button"
  onClick={() => handleViewAuthors(category.name)}
  className="inline-flex items-center gap-2 rounded-full bg-[#c89b5b] px-4 py-2 text-sm font-black text-white transition hover:bg-[#b88746]"
>
  <UsersRound size={16} />
  View Authors
</button>


                        {isAdmin && (
                          <>
                            <button
                              type="button"
                              onClick={() => startEdit(category)}
                              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#10231f] transition hover:bg-[#f7efe2]"
                            >
                              <Pencil size={16} />
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeleteConfirmCategory(category)}
                              disabled={deletingId === category.id}
                              className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Trash2 size={16} />
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </article>
                  ))
                )}
              </div>
            )}


     {!loading && !error && (
  <PaginationFooter
    pageNumber={pageNumber}
    totalPages={totalPages}
    totalCount={totalCount}
    pageSize={pageSize}
    setPageSize={setPageSize}
    setPageNumber={setPageNumber}
  />
)}
          </section>
        </div>
      </section>


      {/* {showCategoryBooks && (
  <div
    className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
    onClick={closeCategoryBooks}
  >
    <div
      className="modal-in max-h-[85vh] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
            Category Books
          </p>

          <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
            Books in {selectedCategoryName}
          </h2>

          <p className="mt-1 text-sm font-medium text-[#68756d]">
            Books related to this category.
          </p>
        </div>

        <button
          type="button"
          onClick={closeCategoryBooks}
          className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <XCircle size={18} />
          Close
        </button>
      </div>

      <div className="max-h-[65vh] overflow-y-auto p-6">
        {booksLoading && (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <div className="h-40 animate-pulse rounded-3xl bg-white/70" />
            <div className="h-40 animate-pulse rounded-3xl bg-white/70" />
            <div className="h-40 animate-pulse rounded-3xl bg-white/70" />
          </div>
        )}

        {booksError && (
          <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
            {booksError}
          </div>
        )}

        {!booksLoading && !booksError && (
          <>
            {categoryBooks.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl bg-white/55 px-6 py-14 text-center">
                <BookOpen size={38} className="text-[#c89b5b]" />

                <h3 className="mt-4 text-xl font-black text-[#10231f]">
                  No books found
                </h3>

                <p className="mt-2 text-sm text-[#68756d]">
                  No books match this category name.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {categoryBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  </div>
)} */}

      {showCategoryBooks && (
  <div
    className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
    onClick={closeCategoryBooks}
  >
    <div
      className={`modal-in max-h-[85vh] w-full overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30 ${
        categoryBooks.length <= 1
          ? "max-w-2xl"
          : categoryBooks.length === 2
          ? "max-w-4xl"
          : "max-w-5xl"
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
            Category Books
          </p>

          <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
            Books in {selectedCategoryName}
          </h2>

          <p className="mt-1 text-sm font-medium text-[#68756d]">
            {categoryBooks.length > 0
              ? `${categoryBooks.length} book${
                  categoryBooks.length !== 1 ? "s" : ""
                } found in this category.`
              : "Books related to this category."}
          </p>
        </div>

        <button
          type="button"
          onClick={closeCategoryBooks}
          className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <XCircle size={18} />
          Close
        </button>
      </div>

      <div className="max-h-[65vh] overflow-y-auto p-6">
        {booksLoading && (
          <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
            <div className="h-52 animate-pulse rounded-3xl bg-white/70" />
            <div className="hidden h-52 animate-pulse rounded-3xl bg-white/70 md:block" />
          </div>
        )}

        {booksError && (
          <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
            {booksError}
          </div>
        )}

        {!booksLoading && !booksError && (
          <>
            {categoryBooks.length === 0 ? (
              <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-3xl bg-white/55 px-6 py-14 text-center">
                <BookOpen size={38} className="text-[#c89b5b]" />

                <h3 className="mt-4 text-xl font-black text-[#10231f]">
                  No books found
                </h3>

                <p className="mt-2 text-sm text-[#68756d]">
                  No books match this category name.
                </p>
              </div>
            ) : (
              <div
                className={`mx-auto grid justify-center gap-4 ${
                  categoryBooks.length === 1
                    ? "max-w-xl grid-cols-1"
                    : categoryBooks.length === 2
                    ? "max-w-3xl grid-cols-1 md:grid-cols-2"
                    : "max-w-5xl grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                }`}
              >
                {categoryBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  </div>
)}

      {/* popup for show category by authors */}
      
      {showCategoryAuthors && (
  <div
    className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
    onClick={closeCategoryAuthors}
  >
    <div
      className={`modal-in max-h-[85vh] w-full overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30 ${
        categoryAuthors.length <= 1
          ? "max-w-2xl"
          : categoryAuthors.length === 2
          ? "max-w-4xl"
          : "max-w-5xl"
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
            Category Authors
          </p>

          <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
            Authors in {selectedAuthorsCategoryName}
          </h2>

          <p className="mt-1 text-sm font-medium text-[#68756d]">
            {categoryAuthors.length > 0
              ? `${categoryAuthors.length} author${
                  categoryAuthors.length !== 1 ? "s" : ""
                } found in this category.`
              : "Authors related to this category."}
          </p>
        </div>

        <button
          type="button"
          onClick={closeCategoryAuthors}
          className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <XCircle size={18} />
          Close
        </button>
      </div>

      <div className="max-h-[65vh] overflow-y-auto p-6">
        {authorsLoading && (
          <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
            <div className="h-36 animate-pulse rounded-3xl bg-white/70" />
            <div className="hidden h-36 animate-pulse rounded-3xl bg-white/70 md:block" />
          </div>
        )}

        {authorsError && (
          <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
            {authorsError}
          </div>
        )}

        {!authorsLoading && !authorsError && (
          <>
            {categoryAuthors.length === 0 ? (
              <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-3xl bg-white/55 px-6 py-14 text-center">
                <UsersRound size={38} className="text-[#c89b5b]" />

                <h3 className="mt-4 text-xl font-black text-[#10231f]">
                  No authors found
                </h3>

                <p className="mt-2 text-sm text-[#68756d]">
                  No authors match this category.
                </p>
              </div>
            ) : (
              <div
                className={`mx-auto grid justify-center gap-4 ${
                  categoryAuthors.length === 1
                    ? "max-w-xl grid-cols-1"
                    : categoryAuthors.length === 2
                    ? "max-w-3xl grid-cols-1 md:grid-cols-2"
                    : "max-w-5xl grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                }`}
              >
                {categoryAuthors.map((author) => (
                  <AuthorMiniCard key={`${author.id}-${author.name}`} author={author} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  </div>
)}
    </main>
  );
}

function CategoryFormModal({
  title,
  badge,
  description,
  name,
  setName,
  categoryDescription,
  setCategoryDescription,
  onSubmit,
  submitLabel,
  disabled,
  onClose,
}: {
  title: string;
  badge: string;
  description: string;
  name: string;
  setName: (value: string) => void;
  categoryDescription: string;
  setCategoryDescription: (value: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  submitLabel: string;
  disabled: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10231f]/45 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="modal-in flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-5 border-b border-[#10231f]/10 bg-white/75 px-7 py-6 backdrop-blur">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-[#c89b5b]/15 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
              {badge}
            </p>

            <h2 className="text-3xl font-black text-[#10231f]">{title}</h2>

            <p className="mt-2 max-w-xl text-sm font-semibold leading-6 text-[#68756d]">
              {description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition hover:bg-[#183d3d]"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto px-7 py-6">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[1.5rem] border border-[#10231f]/10 bg-white/45 p-4 shadow-sm">
                <label className="mb-2 block text-sm font-black text-[#10231f]">
                  Category Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Example: Science Fiction"
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-white/90 px-4 py-3.5 text-sm font-bold text-[#10231f] outline-none transition placeholder:text-[#68756d]/60 focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />
              </div>

              <div className="rounded-[1.5rem] border border-[#10231f]/10 bg-white/45 p-4 shadow-sm">
                <label className="mb-2 block text-sm font-black text-[#10231f]">
                  Description
                </label>

                <input
                  type="text"
                  value={categoryDescription}
                  onChange={(e) => setCategoryDescription(e.target.value)}
                  placeholder="Short description"
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-white/90 px-4 py-3.5 text-sm font-bold text-[#10231f] outline-none transition placeholder:text-[#68756d]/60 focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-[#10231f]/10 bg-white/80 px-7 py-5 backdrop-blur sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={disabled}
              className="rounded-full bg-[#f7efe2] px-7 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={disabled}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#10231f] px-8 py-3 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/15 transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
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

function ConfirmDeleteModal({
  category,
  deletingId,
  onCancel,
  onConfirm,
}: {
  category: Category;
  deletingId: number | null;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#10231f]/50 px-4 py-8 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="modal-in w-full max-w-lg rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] p-6 shadow-2xl shadow-[#10231f]/30"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600 ring-1 ring-red-100">
            <Trash2 size={26} />
          </div>

          <div className="flex-1">
            <p className="mb-2 inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-red-600">
              Delete Category
            </p>

            <h2 className="text-2xl font-black text-[#10231f]">
              Are you sure?
            </h2>

            <p className="mt-3 leading-7 text-[#68756d]">
              You are about to delete{" "}
              <span className="font-black text-[#10231f]">
                {category.name}
              </span>
              . This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={deletingId === category.id}
            className="rounded-full bg-white px-6 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={deletingId === category.id}
            className="rounded-full bg-red-600 px-6 py-3 text-sm font-black text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deletingId === category.id ? "Deleting..." : "Yes, Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ToastMessage({
  message,
  type,
  onClose,
}: {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}) {
  const isSuccess = type === "success";

  return (
    <div
      className={`fixed right-5 top-28 z-[130] flex w-[min(420px,calc(100vw-2rem))] items-start gap-4 rounded-3xl border p-5 shadow-2xl backdrop-blur-xl ${
        isSuccess
          ? "border-emerald-200 bg-emerald-50/95 text-emerald-800"
          : "border-red-200 bg-red-50/95 text-red-700"
      }`}
      style={{ animation: "toastSlide 0.35s ease-out both" }}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
          isSuccess ? "bg-emerald-100" : "bg-red-100"
        }`}
      >
        {isSuccess ? <CheckCircle size={22} /> : <AlertCircle size={22} />}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-black">{isSuccess ? "Success" : "Error"}</p>
        <p className="mt-1 text-sm font-bold leading-6">{message}</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="rounded-full p-1 opacity-70 transition hover:bg-white/70 hover:opacity-100"
      >
        <XCircle size={18} />
      </button>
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
  icon: React.ReactNode;
  color: "dark" | "gold" | "sage";
}) {
  const styles = {
    dark: "bg-[#10231f] text-[#f7efe2]",
    gold: "bg-[#c89b5b] text-white",
    sage: "bg-[#d8e3d5] text-[#10231f]",
  };

  return (
    // <article className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-2 hover:bg-white">
    <article className="rounded-[1.75rem] border border-[#10231f]/10 bg-[#f7efe2]/70 p-5 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl">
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
            {book.authorName || "No author"}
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
          <BookOpen size={17} className="text-[#c89b5b]" />
          <span>Borrow Records: {book.numberOfBorrowRecords}</span>
        </div>
      </div>

      {book.bookFileUrl && book.bookFileUrl !== "string" && (
        <a
          href={book.bookFileUrl}
          target="_blank"
          rel="noreferrer"
          // className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-xs font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <ExternalLink size={16} />
          Open File
        </a>
      )}
    </article>
  );
}


function AuthorMiniCard({ author }: { author: Author }) {
  return (
    <article className="rounded-[1.75rem] border border-[#10231f]/10 bg-[#f7efe2]/70 p-5 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
          <UsersRound size={22} />
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black text-[#8b642d]">
          <BookOpen size={14} />
          {author.numberOfBooks} books
        </span>
      </div>

      <h3 className="text-xl font-black text-[#10231f]">{author.name}</h3>

      <p className="mt-2 text-sm font-semibold text-[#68756d]">
        Related author in this category.
      </p>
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
  setPageNumber: React.Dispatch<React.SetStateAction<number>>;
}) {
  return (
    <div className="flex flex-col gap-4 border-t border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
      <div className="text-sm font-semibold text-[#68756d]">
        Page <span className="font-black text-[#10231f]">{pageNumber}</span> of{" "}
        <span className="font-black text-[#10231f]">{totalPages}</span> — Total
        Categories:{" "}
        <span className="font-black text-[#10231f]">{totalCount}</span>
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