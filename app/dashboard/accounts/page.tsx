// "use client";

// import { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import type { ReactNode } from "react";
// import {
//   AlertCircle,
//   ArrowRight,
//   CheckCircle,
//   Crown,
//   Eye,
//   Mail,
//   Search,
//   ShieldCheck,
//   Sparkles,
//   UserRound,
//   UsersRound,
//   VenusAndMars,
//   X,
// } from "lucide-react";

// import { accountService } from "@/services/account.service";
// import { AccountProfile, AccountUser } from "@/types/account";

// export default function AccountsPage() {
//   const [role, setRole] = useState<string | null>(null);
//   const isAdmin = role === "Admin";

//   const [users, setUsers] = useState<AccountUser[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");

//   const [pageNumber, setPageNumber] = useState(1);
//   const [pageSize, setPageSize] = useState(10);
//   const [totalCount, setTotalCount] = useState(0);
//   const [totalPages, setTotalPages] = useState(1);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [success, setSuccess] = useState("");
//   const [roleUpdatingId, setRoleUpdatingId] = useState<string | null>(null);

// //   const [selectedUser, setSelectedUser] = useState<AccountProfile | null>(null);
// //   const [detailsLoading, setDetailsLoading] = useState(false);
// //   const [detailsError, setDetailsError] = useState("");
// //   const [showDetails, setShowDetails] = useState(false);

//     const [selectedUser, setSelectedUser] = useState<AccountUser | null>(null);
// const [showDetails, setShowDetails] = useState(false);

// const [confirmRemoveUser, setConfirmRemoveUser] = useState<AccountUser | null>(
//   null
// );
    
    
//   const fetchUsers = async (
//     currentPage: number = pageNumber,
//     currentPageSize: number = pageSize
//   ) => {
//     try {
//       setLoading(true);
//       setError("");

//       const data = await accountService.getPaginatedUsers(
//         currentPage,
//         currentPageSize
//       );

//       console.log("PAGINATED USERS RESPONSE:", data);

//       setUsers(data.items || []);
//       setTotalCount(data.totalCount || 0);
//       setTotalPages(data.totalPages || 1);
//     } catch (err: any) {
//       console.log("PAGINATED USERS ERROR:", err);

//       if (err?.response?.status === 401) {
//         localStorage.clear();
//         window.location.href = "/login";
//         return;
//       }

//       if (err?.response?.status === 403) {
//         setError("Only admin users can view accounts.");
//         return;
//       }

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         "Failed to load accounts.";

//       setError(
//         typeof message === "string" ? message : "Failed to load accounts."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };




// const handleViewDetails = (user: AccountUser) => {
//   setSelectedUser(user);
//   setShowDetails(true);
// };
//  const closeDetails = () => {
//   setShowDetails(false);
//   setSelectedUser(null);
// };

//   const handleAddRole = async (userId: string, roleName: string) => {
//     try {
//       setRoleUpdatingId(userId);
//       setError("");
//       setSuccess("");

//       const response = await accountService.addRole({
//         userId,
//         role: roleName,
//       });

//       console.log("ADD ROLE RESPONSE:", response);

//       // setSuccess(response?.message || "Role assigned successfully.");
// setSuccess(response?.message || "Admin role assigned successfully.");
//       await fetchUsers(pageNumber, pageSize);
//     } catch (err: any) {
//       console.log("ADD ROLE ERROR:", err);

//       if (err?.response?.status === 401) {
//         localStorage.clear();
//         window.location.href = "/login";
//         return;
//       }

//       if (err?.response?.status === 403) {
//         setError("Only admin users can assign roles.");
//         return;
//       }

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Failed to assign role.";

//       setError(
//         typeof message === "string" ? message : "Failed to assign role."
//       );
//     } finally {
//       setRoleUpdatingId(null);
//     }
//   };

//   // const handleRemoveRole = async (userId: string, roleName: string) => {
//   //   const confirmRemove = window.confirm(
//   //     "Are you sure you want to remove Admin role from this user?"
//   //   );

//   //   if (!confirmRemove) return;

//   //   try {
//   //     setRoleUpdatingId(userId);
//   //     setError("");
//   //     setSuccess("");

//   //     const response = await accountService.removeRole({
//   //       userId,
//   //       role: roleName,
//   //     });

//   //     console.log("REMOVE ROLE RESPONSE:", response);

//   //     setSuccess(response?.message || "Role removed successfully.");

//   //     await fetchUsers(pageNumber, pageSize);
//   //   } catch (err: any) {
//   //     console.log("REMOVE ROLE ERROR:", err);

//   //     if (err?.response?.status === 401) {
//   //       localStorage.clear();
//   //       window.location.href = "/login";
//   //       return;
//   //     }

//   //     if (err?.response?.status === 403) {
//   //       setError("Only admin users can remove roles.");
//   //       return;
//   //     }

//   //     const message =
//   //       err?.response?.data?.message ||
//   //       err?.response?.data?.title ||
//   //       err?.response?.data ||
//   //       "Failed to remove role.";

//   //     setError(
//   //       typeof message === "string" ? message : "Failed to remove role."
//   //     );
//   //   } finally {
//   //     setRoleUpdatingId(null);
//   //   }
//   // };
//   const handleRemoveRole = async (userId: string, roleName: string) => {
//   try {
//     setRoleUpdatingId(userId);
//     setError("");
//     setSuccess("");

//     const response = await accountService.removeRole({
//       userId,
//       role: roleName,
//     });

//     console.log("REMOVE ROLE RESPONSE:", response);

//     setSuccess(response?.message || "Admin role removed successfully.");

//     await fetchUsers(pageNumber, pageSize);
//   } catch (err: any) {
//     console.log("REMOVE ROLE ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     if (err?.response?.status === 403) {
//       setError("Only admin users can remove roles.");
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       err?.response?.data ||
//       "Failed to remove role.";

//     setError(
//       typeof message === "string" ? message : "Failed to remove role."
//     );
//   } finally {
//     setRoleUpdatingId(null);
//   }
// };

//   useEffect(() => {
//     const storedRole = localStorage.getItem("role");
//     setRole(storedRole || "");
//   }, []);

//   useEffect(() => {
//     if (role === "Admin") {
//       fetchUsers(pageNumber, pageSize);
//     }

//     if (role && role !== "Admin") {
//       setLoading(false);
//     }
//   }, [role, pageNumber, pageSize]);

//   useEffect(() => {
//     if (!success) return;

//     const timer = setTimeout(() => {
//       setSuccess("");
//     }, 4000);

//     return () => clearTimeout(timer);
//   }, [success]);

//   const filteredUsers = useMemo(() => {
//     const term = searchTerm.trim().toLowerCase();

//     if (!term) return users;

//     return users.filter((user) => {
//       return (
//         user.fullName?.toLowerCase().includes(term) ||
//         user.email?.toLowerCase().includes(term) ||
//         user.role?.toLowerCase().includes(term) ||
//         user.id?.toLowerCase().includes(term)
//       );
//     });
//   }, [users, searchTerm]);

//   const adminsOnPage = users.filter((user) => user.role === "Admin").length;
//   const normalUsersOnPage = users.filter((user) => user.role !== "Admin").length;

//   if (role !== null && !isAdmin) {
//     return (
//       <main className="min-h-screen bg-[#f7efe2] px-6 pt-32 text-[#10231f]">
//         <section className="mx-auto max-w-4xl rounded-[2rem] border border-[#10231f]/10 bg-white/65 p-8 text-center shadow-2xl shadow-[#10231f]/10">
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
//             <AlertCircle size={32} />
//           </div>

//           <h1 className="mt-5 text-3xl font-black">Access Denied</h1>

//           <p className="mx-auto mt-3 max-w-xl leading-7 text-[#68756d]">
//             This page is available for admin users only.
//           </p>

//           <Link
//             href="/dashboard"
//             className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#10231f] px-6 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//           >
//             Back to Dashboard
//             <ArrowRight size={17} />
//           </Link>
//         </section>


        

//       </main>
//     );
  

//   return (
//     <main className="min-h-screen bg-[#f7efe2] pt-32 text-[#10231f]">
//       <section className="relative overflow-hidden px-6 pb-16">
//         <div className="absolute left-[-160px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
//         <div className="absolute right-[-180px] top-24 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
//         <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl">
//           <section className="grid items-center gap-8 rounded-[2.5rem] border border-[#10231f]/10 bg-white/55 p-6 shadow-2xl shadow-[#10231f]/10 backdrop-blur md:grid-cols-[1.05fr_0.95fr] md:p-8">
//             <div className="p-2 md:p-4">
//               <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-[#f7efe2]/80 px-4 py-2 text-sm font-black text-[#3a2a1d]">
//                 <Sparkles size={17} className="text-[#c89b5b]" />
//                 Admin Accounts
//               </div>

//               <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
//                 Manage users and account roles.
//               </h1>

//               <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5f6b64]">
//                 View all registered users, inspect user details, and manage
//                 admin permissions from one clean dashboard page.
//               </p>

//               <Link
//                 href="/dashboard"
//                 className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#10231f] px-6 py-3.5 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d]"
//               >
//                 Back to Dashboard
//                 <ArrowRight size={18} />
//               </Link>
//             </div>

//             <div className="relative hidden md:block">
//               <div className="rounded-[2rem] border border-[#10231f]/10 bg-[#10231f] p-8 text-[#f7efe2] shadow-2xl shadow-[#10231f]/20">
//                 <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c89b5b] text-white">
//                   <UsersRound size={32} />
//                 </div>

//                 <h2 className="mt-8 text-3xl font-black">
//                   Accounts Control
//                 </h2>

//                 <p className="mt-3 leading-7 text-[#f7efe2]/75">
//                   Admin-only panel for user records and role assignment.
//                 </p>

//                 <div className="mt-8 grid grid-cols-2 gap-3">
//                   <div className="rounded-2xl bg-white/10 p-4">
//                     <p className="text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
//                       Total
//                     </p>
//                     <h3 className="mt-2 text-3xl font-black">{totalCount}</h3>
//                   </div>

//                   <div className="rounded-2xl bg-white/10 p-4">
//                     <p className="text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
//                       Page
//                     </p>
//                     <h3 className="mt-2 text-3xl font-black">
//                       {pageNumber}/{totalPages}
//                     </h3>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {success && (
//             <div className="fixed right-6 top-28 z-[80] rounded-2xl bg-emerald-50 px-5 py-4 text-sm font-black text-emerald-700 shadow-xl ring-1 ring-emerald-100">
//               {success}
//             </div>
//           )}

//           <section className="mt-8 grid gap-5 md:grid-cols-4">
//             <StatCard
//               title="Total Users"
//               value={loading ? "..." : totalCount}
//               icon={<UsersRound size={25} />}
//               color="dark"
//             />

//             <StatCard
//               title="Admins on Page"
//               value={loading ? "..." : adminsOnPage}
//               icon={<Crown size={25} />}
//               color="gold"
//             />

//             <StatCard
//               title="Users on Page"
//               value={loading ? "..." : normalUsersOnPage}
//               icon={<UserRound size={25} />}
//               color="sage"
//             />

//             <StatCard
//               title="Search Results"
//               value={loading ? "..." : filteredUsers.length}
//               icon={<Search size={25} />}
//               color="white"
//             />
//           </section>

//           <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
//             <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
//               <div>
//                 <h2 className="text-2xl font-black text-[#10231f]">
//                   Account List
//                 </h2>

//                 <p className="mt-1 text-sm font-medium text-[#68756d]">
//                   View, search, paginate, and manage user roles.
//                 </p>
//               </div>

//               <div className="relative w-full md:w-96">
//                 <Search
//                   size={18}
//                   className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
//                 />

//                 <input
//                   type="text"
//                   placeholder="Search users..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3 pl-11 pr-4 text-sm font-semibold text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//                 />
//               </div>
//             </div>

//             {loading && (
//               <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
//                 <SkeletonCard />
//                 <SkeletonCard />
//                 <SkeletonCard />
//               </div>
//             )}

//             {error && !loading && (
//               <div className="p-6">
//                 <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
//                   {error}
//                 </div>
//               </div>
//             )}

//             {!loading && !error && (
//               <>
//                 <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
//                   {filteredUsers.length === 0 ? (
//                     <div className="col-span-full flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-14 text-center">
//                       <UsersRound size={38} className="text-[#c89b5b]" />
//                       <h3 className="mt-4 text-xl font-black">
//                         No users found
//                       </h3>
//                       <p className="mt-2 text-sm text-[#68756d]">
//                         Try changing your search term.
//                       </p>
//                     </div>
//                   ) : (
//                     filteredUsers.map((user) => (
//    <UserCard
//   key={user.id}
//   user={user}
//   roleUpdatingId={roleUpdatingId}
//   onDetails={handleViewDetails}
//   onMakeAdmin={handleAddRole}
//   onAskRemoveAdmin={setConfirmRemoveUser}
// />
                 
//                 ))
//                   )}
//                 </div>

//                 <PaginationFooter
//                   pageNumber={pageNumber}
//                   totalPages={totalPages}
//                   totalCount={totalCount}
//                   pageSize={pageSize}
//                   setPageNumber={setPageNumber}
//                   setPageSize={setPageSize}
//                 />
//               </>
//             )}
//           </section>
//         </div>
//       </section>

//       {/* {showDetails && (
//         <UserDetailsModal
//           selectedUser={selectedUser}
//           loading={detailsLoading}
//           error={detailsError}
//           onClose={closeDetails}
//         />
//       )} */}

//       {showDetails && (
//   <UserDetailsModal selectedUser={selectedUser} onClose={closeDetails} />
// )}
//     </main>
//   );
// }

// function UserCard({
//   user,
//   roleUpdatingId,
//   onDetails,
//   onMakeAdmin,
//   onAskRemoveAdmin,
// }: {
//   user: AccountUser;
//   roleUpdatingId: string | null;
//   onDetails: (user: AccountUser) => void;
//   onMakeAdmin: (id: string, role: string) => void;
//   onAskRemoveAdmin: (user: AccountUser) => void;
// }) {
//   const isAdminUser = user.role === "Admin";

//   return (
//     <article className="group rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/65 p-6 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-[#10231f]/10">
//       <div className="mb-5 flex items-start justify-between gap-4">
//         <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition group-hover:bg-[#c89b5b]">
//           <UserRound size={25} />
//         </div>

//         <span
//           className={`rounded-full px-4 py-2 text-sm font-black ${
//             isAdminUser
//               ? "bg-[#c89b5b]/15 text-[#8b642d]"
//               : "bg-white text-[#10231f] ring-1 ring-[#10231f]/10"
//           }`}
//         >
//           {user.role || "User"}
//         </span>
//       </div>

//       <div className="mb-4 inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-black text-[#68756d]">
//         ID #{user.id.slice(0, 8)}...
//       </div>

//       <h3 className="truncate text-2xl font-black text-[#10231f]">
//         {user.fullName || "Unknown User"}
//       </h3>

//       <p className="mt-2 truncate text-sm font-semibold text-[#68756d]">
//         {user.email || "No email"}
//       </p>

//       <div className="mt-5 grid gap-3 text-sm font-medium text-[#68756d]">
//         <div className="flex items-center gap-2">
//           <Mail size={17} className="text-[#c89b5b]" />
//           <span className="truncate">{user.email || "No email"}</span>
//         </div>

//         <div className="flex items-center gap-2">
//           <VenusAndMars size={17} className="text-[#c89b5b]" />
//           <span>Gender: {user.gender || "N/A"}</span>
//         </div>

//         <div className="flex items-center gap-2">
//           <ShieldCheck size={17} className="text-[#c89b5b]" />
//           <span>Role: {user.role || "User"}</span>
//         </div>
//       </div>

//       <div className="mt-6 grid gap-2 sm:grid-cols-2">
//         <button
//           type="button"
//           // onClick={() => onDetails(user.id)}
//           onClick={() => onDetails(user)}
//           className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10231f] px-4 py-2.5 text-xs font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//         >
//           <Eye size={15} />
//           Details
//         </button>

//         {!isAdminUser ? (
//           <button
//             type="button"
//             onClick={() => onMakeAdmin(user.id, "Admin")}
//             disabled={roleUpdatingId === user.id}
//             className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#c89b5b] px-4 py-2.5 text-xs font-black text-white transition hover:bg-[#b88746] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             <ShieldCheck size={15} />
//             {roleUpdatingId === user.id ? "Assigning..." : "Make Admin"}
//           </button>
//         ) : (
//           <button
//             type="button"
//             // onClick={() => onRemoveAdmin(user.id, "Admin")}
//             onClick={() => onAskRemoveAdmin(user)}
//             disabled={roleUpdatingId === user.id}
//             className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-black text-red-600 ring-1 ring-red-100 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             <X size={15} />
//             {roleUpdatingId === user.id ? "Removing..." : "Remove Admin"}
//           </button>
//         )}
//       </div>
//     </article>
//   );
// }

// // function UserDetailsModal({
// //   selectedUser,
// //   loading,
// //   error,
// //   onClose,
// // }: {
// //   selectedUser: AccountProfile | null;
// //   loading: boolean;
// //   error: string;
// //   onClose: () => void;
// // }) {
// //   return (
// //     <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#10231f]/50 px-4 py-8 backdrop-blur-sm">
// //       <div className="absolute inset-0" onClick={onClose} />

// //       <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30">
// //         <div className="flex items-center justify-between border-b border-[#10231f]/10 bg-white/60 p-5">
// //           <div>
// //             <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#c89b5b]">
// //               User Details
// //             </p>

// //             <h3 className="text-2xl font-black text-[#10231f]">
// //               Account Info
// //             </h3>
// //           </div>

// //           <button
// //             type="button"
// //             onClick={onClose}
// //             className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10231f] text-[#f7efe2] transition hover:bg-[#183d3d]"
// //           >
// //             <X size={20} />
// //           </button>
// //         </div>

// //         <div className="p-5">
// //           {loading && (
// //             <div className="space-y-3">
// //               <div className="h-20 animate-pulse rounded-2xl bg-white/70" />
// //               <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
// //               <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
// //             </div>
// //           )}

// //           {error && !loading && (
// //             <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-600">
// //               {error}
// //             </div>
// //           )}

// //           {!loading && !error && selectedUser && (
// //             <div>
// //               <div className="rounded-[1.5rem] bg-white/65 p-5 ring-1 ring-[#10231f]/10">
// //                 <div className="flex items-center gap-4">
// //                   <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
// //                     <UserRound size={26} />
// //                   </div>

// //                   <div className="min-w-0">
// //                     <h4 className="truncate text-xl font-black text-[#10231f]">
// //                       {selectedUser.fullName || "Unknown User"}
// //                     </h4>

// //                     <p className="mt-1 truncate text-sm font-semibold text-[#68756d]">
// //                       {selectedUser.email || "No email"}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <div className="mt-4 inline-flex rounded-full bg-[#c89b5b]/15 px-4 py-2 text-sm font-black text-[#8b642d]">
// //                   {selectedUser.role || "User"}
// //                 </div>
// //               </div>

// //               <div className="mt-4 grid gap-3">
// //                 <InfoRow
// //                   icon={<UserRound size={19} />}
// //                   label="Full Name"
// //                   value={selectedUser.fullName}
// //                 />

// //                 <InfoRow
// //                   icon={<Mail size={19} />}
// //                   label="Email Address"
// //                   value={selectedUser.email}
// //                 />

// //                 <InfoRow
// //                   icon={<VenusAndMars size={19} />}
// //                   label="Gender"
// //                   value={selectedUser.gender}
// //                 />

// //                 <InfoRow
// //                   icon={<ShieldCheck size={19} />}
// //                   label="Role"
// //                   value={selectedUser.role}
// //                 />
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// function UserDetailsModal({
//   selectedUser,
//   onClose,
// }: {
//   selectedUser: AccountUser | null;
//   onClose: () => void;
// }) {
//   return (
//     <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#10231f]/50 px-4 py-8 backdrop-blur-sm">
//       <div className="absolute inset-0" onClick={onClose} />

//       <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30">
//         <div className="flex items-center justify-between border-b border-[#10231f]/10 bg-white/60 p-5">
//           <div>
//             <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#c89b5b]">
//               User Details
//             </p>

//             <h3 className="text-2xl font-black text-[#10231f]">
//               Account Info
//             </h3>
//           </div>

//           <button
//             type="button"
//             onClick={onClose}
//             className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10231f] text-[#f7efe2] transition hover:bg-[#183d3d]"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <div className="p-5">
//           {selectedUser && (
//             <div>
//               <div className="rounded-[1.5rem] bg-white/65 p-5 ring-1 ring-[#10231f]/10">
//                 <div className="flex items-center gap-4">
//                   <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
//                     <UserRound size={26} />
//                   </div>

//                   <div className="min-w-0">
//                     <h4 className="truncate text-xl font-black text-[#10231f]">
//                       {selectedUser.fullName || "Unknown User"}
//                     </h4>

//                     <p className="mt-1 truncate text-sm font-semibold text-[#68756d]">
//                       {selectedUser.email || "No email"}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-4 inline-flex rounded-full bg-[#c89b5b]/15 px-4 py-2 text-sm font-black text-[#8b642d]">
//                   {selectedUser.role || "User"}
//                 </div>
//               </div>

//               <div className="mt-4 grid gap-3">
//                 <InfoRow
//                   icon={<UserRound size={19} />}
//                   label="Full Name"
//                   value={selectedUser.fullName}
//                 />

//                 <InfoRow
//                   icon={<Mail size={19} />}
//                   label="Email Address"
//                   value={selectedUser.email}
//                 />

//                 <InfoRow
//                   icon={<VenusAndMars size={19} />}
//                   label="Gender"
//                   value={selectedUser.gender}
//                 />

//                 <InfoRow
//                   icon={<ShieldCheck size={19} />}
//                   label="Role"
//                   value={selectedUser.role}
//                 />
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }





// function InfoRow({
//   icon,
//   label,
//   value,
// }: {
//   icon: ReactNode;
//   label: string;
//   value?: string;
// }) {
//   return (
//     <div className="flex items-center gap-3 rounded-2xl bg-white/60 p-4 ring-1 ring-[#10231f]/10">
//       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f7efe2] text-[#c89b5b] ring-1 ring-[#10231f]/10">
//         {icon}
//       </div>

//       <div className="min-w-0">
//         <p className="text-xs font-black uppercase tracking-[0.14em] text-[#68756d]">
//           {label}
//         </p>

//         <p className="mt-1 truncate text-sm font-black text-[#10231f]">
//           {value || "Not available"}
//         </p>
//       </div>
//     </div>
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
//   icon: ReactNode;
//   color: "dark" | "gold" | "sage" | "white";
// }) {
//   const styles = {
//     dark: "bg-[#10231f] text-[#f7efe2]",
//     gold: "bg-[#c89b5b] text-white",
//     sage: "bg-[#d8e3d5] text-[#10231f]",
//     white: "bg-white text-[#10231f]",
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

// function SkeletonCard() {
//   return (
//     <div className="h-72 animate-pulse rounded-[2rem] bg-[#f7efe2]/80" />
//   );
// }

// function PaginationFooter({
//   pageNumber,
//   totalPages,
//   totalCount,
//   pageSize,
//   setPageNumber,
//   setPageSize,
// }: {
//   pageNumber: number;
//   totalPages: number;
//   totalCount: number;
//   pageSize: number;
//   setPageNumber: React.Dispatch<React.SetStateAction<number>>;
//   setPageSize: (value: number) => void;
// }) {
//   return (
//     <div className="flex flex-col gap-4 border-t border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
//       <div className="text-sm font-semibold text-[#68756d]">
//         Page <span className="font-black text-[#10231f]">{pageNumber}</span> of{" "}
//         <span className="font-black text-[#10231f]">{totalPages}</span> — Total
//         Users: <span className="font-black text-[#10231f]">{totalCount}</span>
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
import Link from "next/link";
import type { ReactNode } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Crown,
  Eye,
  Mail,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  VenusAndMars,
  X,
} from "lucide-react";

import { accountService } from "@/services/account.service";
import { AccountUser } from "@/types/account";

export default function AccountsPage() {
  const [role, setRole] = useState<string | null>(null);
  const isAdmin = role === "Admin";

  const [users, setUsers] = useState<AccountUser[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [roleUpdatingId, setRoleUpdatingId] = useState<string | null>(null);

  const [selectedUser, setSelectedUser] = useState<AccountUser | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const [confirmRemoveUser, setConfirmRemoveUser] =
    useState<AccountUser | null>(null);

  const fetchUsers = async (
    currentPage: number = pageNumber,
    currentPageSize: number = pageSize
  ) => {
    try {
      setLoading(true);
      setError("");

      const data = await accountService.getPaginatedUsers(
        currentPage,
        currentPageSize
      );

      console.log("PAGINATED USERS RESPONSE:", data);

      setUsers(data.items || []);
      setTotalCount(data.totalCount || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err: any) {
      console.log("PAGINATED USERS ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      if (err?.response?.status === 403) {
        setError("Only admin users can view accounts.");
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Failed to load accounts.";

      setError(
        typeof message === "string" ? message : "Failed to load accounts."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (user: AccountUser) => {
    setSelectedUser(user);
    setShowDetails(true);
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedUser(null);
  };

  const handleAddRole = async (userId: string, roleName: string) => {
    try {
      setRoleUpdatingId(userId);
      setError("");
      setSuccess("");

      const response = await accountService.addRole({
        userId,
        role: roleName,
      });

      console.log("ADD ROLE RESPONSE:", response);

      setSuccess(response?.message || "Admin role assigned successfully.");

      await fetchUsers(pageNumber, pageSize);
    } catch (err: any) {
      console.log("ADD ROLE ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      if (err?.response?.status === 403) {
        setError("Only admin users can assign roles.");
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to assign role.";

      setError(
        typeof message === "string" ? message : "Failed to assign role."
      );
    } finally {
      setRoleUpdatingId(null);
    }
  };

  const handleRemoveRole = async (userId: string, roleName: string) => {
    try {
      setRoleUpdatingId(userId);
      setError("");
      setSuccess("");

      const response = await accountService.removeRole({
        userId,
        role: roleName,
      });

      console.log("REMOVE ROLE RESPONSE:", response);

      setSuccess(response?.message || "Admin role removed successfully.");

      await fetchUsers(pageNumber, pageSize);
    } catch (err: any) {
      console.log("REMOVE ROLE ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      if (err?.response?.status === 403) {
        setError("Only admin users can remove roles.");
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to remove role.";

      setError(
        typeof message === "string" ? message : "Failed to remove role."
      );
    } finally {
      setRoleUpdatingId(null);
    }
  };

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole || "");
  }, []);

  useEffect(() => {
    if (role === "Admin") {
      fetchUsers(pageNumber, pageSize);
    }

    if (role && role !== "Admin") {
      setLoading(false);
    }
  }, [role, pageNumber, pageSize]);

  useEffect(() => {
    if (!success) return;

    const timer = setTimeout(() => {
      setSuccess("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [success]);

  const filteredUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return users;

    return users.filter((user) => {
      return (
        user.fullName?.toLowerCase().includes(term) ||
        user.email?.toLowerCase().includes(term) ||
        user.role?.toLowerCase().includes(term) ||
        user.id?.toLowerCase().includes(term)
      );
    });
  }, [users, searchTerm]);

  const adminsOnPage = users.filter((user) => user.role === "Admin").length;

  const normalUsersOnPage = users.filter(
    (user) => user.role !== "Admin"
  ).length;

  if (role !== null && !isAdmin) {
    return (
      <main className="min-h-screen bg-[#f7efe2] px-6 pt-32 text-[#10231f]">
        <section className="mx-auto max-w-4xl rounded-[2rem] border border-[#10231f]/10 bg-white/65 p-8 text-center shadow-2xl shadow-[#10231f]/10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <AlertCircle size={32} />
          </div>

          <h1 className="mt-5 text-3xl font-black">Access Denied</h1>

          <p className="mx-auto mt-3 max-w-xl leading-7 text-[#68756d]">
            This page is available for admin users only.
          </p>

          <Link
            href="/dashboard"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#10231f] px-6 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
          >
            Back to Dashboard
            <ArrowRight size={17} />
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7efe2] pt-32 text-[#10231f]">
      <section className="relative overflow-hidden px-6 pb-16">
        <div className="absolute left-[-160px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
        <div className="absolute right-[-180px] top-24 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
        <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <section className="grid items-center gap-8 rounded-[2.5rem] border border-[#10231f]/10 bg-white/55 p-6 shadow-2xl shadow-[#10231f]/10 backdrop-blur md:grid-cols-[1.05fr_0.95fr] md:p-8">
            <div className="p-2 md:p-4">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-[#f7efe2]/80 px-4 py-2 text-sm font-black text-[#3a2a1d]">
                <Sparkles size={17} className="text-[#c89b5b]" />
                Admin Accounts
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
                Manage users and account roles.
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5f6b64]">
                View all registered users, inspect user details, and manage
                admin permissions from one clean dashboard page.
              </p>

              <Link
                href="/dashboard"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#10231f] px-6 py-3.5 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d]"
              >
                Back to Dashboard
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="relative hidden md:block">
              <div className="rounded-[2rem] border border-[#10231f]/10 bg-[#10231f] p-8 text-[#f7efe2] shadow-2xl shadow-[#10231f]/20">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c89b5b] text-white">
                  <UsersRound size={32} />
                </div>

                <h2 className="mt-8 text-3xl font-black">
                  Accounts Control
                </h2>

                <p className="mt-3 leading-7 text-[#f7efe2]/75">
                  Admin-only panel for user records and role assignment.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
                      Total
                    </p>
                    <h3 className="mt-2 text-3xl font-black">{totalCount}</h3>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
                      Page
                    </p>
                    <h3 className="mt-2 text-3xl font-black">
                      {pageNumber}/{totalPages}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {success && (
            <div className="fixed right-6 top-28 z-[80] flex items-center gap-2 rounded-2xl bg-emerald-50 px-5 py-4 text-sm font-black text-emerald-700 shadow-xl ring-1 ring-emerald-100">
              <CheckCircle size={18} />
              {success}
            </div>
          )}

          <section className="mt-8 grid gap-5 md:grid-cols-4">
            <StatCard
              title="Total Users"
              value={loading ? "..." : totalCount}
              icon={<UsersRound size={25} />}
              color="dark"
            />

            <StatCard
              title="Admins on Page"
              value={loading ? "..." : adminsOnPage}
              icon={<Crown size={25} />}
              color="gold"
            />

            <StatCard
              title="Users on Page"
              value={loading ? "..." : normalUsersOnPage}
              icon={<UserRound size={25} />}
              color="sage"
            />

            <StatCard
              title="Search Results"
              value={loading ? "..." : filteredUsers.length}
              icon={<Search size={25} />}
              color="white"
            />
          </section>

          <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
            <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#10231f]">
                  Account List
                </h2>

                <p className="mt-1 text-sm font-medium text-[#68756d]">
                  View, search, paginate, and manage user roles.
                </p>
              </div>

              <div className="relative w-full md:w-96">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
                />

                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3 pl-11 pr-4 text-sm font-semibold text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />
              </div>
            </div>

            {loading && (
              <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            )}

            {error && !loading && (
              <div className="p-6">
                <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
                  {error}
                </div>
              </div>
            )}

            {!loading && !error && (
              <>
                <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredUsers.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-14 text-center">
                      <UsersRound size={38} className="text-[#c89b5b]" />
                      <h3 className="mt-4 text-xl font-black">
                        No users found
                      </h3>
                      <p className="mt-2 text-sm text-[#68756d]">
                        Try changing your search term.
                      </p>
                    </div>
                  ) : (
                    filteredUsers.map((user) => (
                      <UserCard
                        key={user.id}
                        user={user}
                        roleUpdatingId={roleUpdatingId}
                        onDetails={handleViewDetails}
                        onMakeAdmin={handleAddRole}
                        onAskRemoveAdmin={setConfirmRemoveUser}
                      />
                    ))
                  )}
                </div>

                <PaginationFooter
                  pageNumber={pageNumber}
                  totalPages={totalPages}
                  totalCount={totalCount}
                  pageSize={pageSize}
                  setPageNumber={setPageNumber}
                  setPageSize={setPageSize}
                />
              </>
            )}
          </section>
        </div>
      </section>

      {showDetails && (
        <UserDetailsModal selectedUser={selectedUser} onClose={closeDetails} />
      )}

      {confirmRemoveUser && (
        <RemoveAdminConfirmModal
          user={confirmRemoveUser}
          loading={roleUpdatingId === confirmRemoveUser.id}
          onClose={() => setConfirmRemoveUser(null)}
          onConfirm={async () => {
            const user = confirmRemoveUser;
            setConfirmRemoveUser(null);
            await handleRemoveRole(user.id, "Admin");
          }}
        />
      )}
    </main>
  );
}

function UserCard({
  user,
  roleUpdatingId,
  onDetails,
  onMakeAdmin,
  onAskRemoveAdmin,
}: {
  user: AccountUser;
  roleUpdatingId: string | null;
  onDetails: (user: AccountUser) => void;
  onMakeAdmin: (id: string, role: string) => void;
  onAskRemoveAdmin: (user: AccountUser) => void;
}) {
  const isAdminUser = user.role === "Admin";

  return (
    <article className="group rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/65 p-6 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-[#10231f]/10">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition group-hover:bg-[#c89b5b]">
          <UserRound size={25} />
        </div>

        <span
          className={`rounded-full px-4 py-2 text-sm font-black ${
            isAdminUser
              ? "bg-[#c89b5b]/15 text-[#8b642d]"
              : "bg-white text-[#10231f] ring-1 ring-[#10231f]/10"
          }`}
        >
          {user.role || "User"}
        </span>
      </div>

      <div className="mb-4 inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-black text-[#68756d]">
        ID #{user.id?.slice(0, 8)}...
      </div>

      <h3 className="truncate text-2xl font-black text-[#10231f]">
        {user.fullName || "Unknown User"}
      </h3>

      <p className="mt-2 truncate text-sm font-semibold text-[#68756d]">
        {user.email || "No email"}
      </p>

      <div className="mt-5 grid gap-3 text-sm font-medium text-[#68756d]">
        <div className="flex items-center gap-2">
          <Mail size={17} className="text-[#c89b5b]" />
          <span className="truncate">{user.email || "No email"}</span>
        </div>

        <div className="flex items-center gap-2">
          <VenusAndMars size={17} className="text-[#c89b5b]" />
          <span>Gender: {user.gender || "N/A"}</span>
        </div>

        <div className="flex items-center gap-2">
          <ShieldCheck size={17} className="text-[#c89b5b]" />
          <span>Role: {user.role || "User"}</span>
        </div>
      </div>

      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onDetails(user)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10231f] px-4 py-2.5 text-xs font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <Eye size={15} />
          Details
        </button>

        {!isAdminUser ? (
          <button
            type="button"
            onClick={() => onMakeAdmin(user.id, "Admin")}
            disabled={roleUpdatingId === user.id}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#c89b5b] px-4 py-2.5 text-xs font-black text-white transition hover:bg-[#b88746] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ShieldCheck size={15} />
            {roleUpdatingId === user.id ? "Assigning..." : "Make Admin"}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onAskRemoveAdmin(user)}
            disabled={roleUpdatingId === user.id}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-black text-red-600 ring-1 ring-red-100 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={15} />
            {roleUpdatingId === user.id ? "Removing..." : "Remove Admin"}
          </button>
        )}
      </div>
    </article>
  );
}

function UserDetailsModal({
  selectedUser,
  onClose,
}: {
  selectedUser: AccountUser | null;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#10231f]/50 px-4 py-8 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30">
        <div className="flex items-center justify-between border-b border-[#10231f]/10 bg-white/60 p-5">
          <div>
            <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#c89b5b]">
              User Details
            </p>

            <h3 className="text-2xl font-black text-[#10231f]">
              Account Info
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10231f] text-[#f7efe2] transition hover:bg-[#183d3d]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5">
          {selectedUser && (
            <div>
              <div className="rounded-[1.5rem] bg-white/65 p-5 ring-1 ring-[#10231f]/10">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                    <UserRound size={26} />
                  </div>

                  <div className="min-w-0">
                    <h4 className="truncate text-xl font-black text-[#10231f]">
                      {selectedUser.fullName || "Unknown User"}
                    </h4>

                    <p className="mt-1 truncate text-sm font-semibold text-[#68756d]">
                      {selectedUser.email || "No email"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 inline-flex rounded-full bg-[#c89b5b]/15 px-4 py-2 text-sm font-black text-[#8b642d]">
                  {selectedUser.role || "User"}
                </div>
              </div>

              <div className="mt-4 grid gap-3">
                <InfoRow
                  icon={<UserRound size={19} />}
                  label="Full Name"
                  value={selectedUser.fullName}
                />

                <InfoRow
                  icon={<Mail size={19} />}
                  label="Email Address"
                  value={selectedUser.email}
                />

                <InfoRow
                  icon={<VenusAndMars size={19} />}
                  label="Gender"
                  value={selectedUser.gender}
                />

                <InfoRow
                  icon={<ShieldCheck size={19} />}
                  label="Role"
                  value={selectedUser.role}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RemoveAdminConfirmModal({
  user,
  loading,
  onClose,
  onConfirm,
}: {
  user: AccountUser;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center bg-[#10231f]/55 px-4 py-8 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30">
        <div className="p-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <X size={30} />
          </div>

          <h3 className="mt-5 text-center text-2xl font-black text-[#10231f]">
            Remove Admin Role?
          </h3>

          <p className="mx-auto mt-3 max-w-sm text-center text-sm font-semibold leading-6 text-[#68756d]">
            Are you sure you want to remove Admin role from{" "}
            <span className="font-black text-[#10231f]">
              {user.fullName || user.email || "this user"}
            </span>
            ?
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
              {loading ? "Removing..." : "Yes, Remove"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/60 p-4 ring-1 ring-[#10231f]/10">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f7efe2] text-[#c89b5b] ring-1 ring-[#10231f]/10">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-black uppercase tracking-[0.14em] text-[#68756d]">
          {label}
        </p>

        <p className="mt-1 truncate text-sm font-black text-[#10231f]">
          {value || "Not available"}
        </p>
      </div>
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
  color: "dark" | "gold" | "sage" | "white";
}) {
  const styles = {
    dark: "bg-[#10231f] text-[#f7efe2]",
    gold: "bg-[#c89b5b] text-white",
    sage: "bg-[#d8e3d5] text-[#10231f]",
    white: "bg-white text-[#10231f]",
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

function SkeletonCard() {
  return (
    <div className="h-72 animate-pulse rounded-[2rem] bg-[#f7efe2]/80" />
  );
}

function PaginationFooter({
  pageNumber,
  totalPages,
  totalCount,
  pageSize,
  setPageNumber,
  setPageSize,
}: {
  pageNumber: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  setPageNumber: React.Dispatch<React.SetStateAction<number>>;
  setPageSize: (value: number) => void;
}) {
  return (
    <div className="flex flex-col gap-4 border-t border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
      <div className="text-sm font-semibold text-[#68756d]">
        Page <span className="font-black text-[#10231f]">{pageNumber}</span> of{" "}
        <span className="font-black text-[#10231f]">{totalPages}</span> — Total
        Users: <span className="font-black text-[#10231f]">{totalCount}</span>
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