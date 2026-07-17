// "use client";

// import { useEffect, useState } from "react";
// import {
//   AlertCircle,
//   CheckCircle,
//   Mail,
//   Pencil,
//   Save,
//   ShieldCheck,
//   UserRound,
//   VenusAndMars,
//   X,
//   KeyRound,
// Eye,
// EyeOff,
// } from "lucide-react";

// import { accountService } from "@/services/account.service";
// import { AccountProfile, AccountUser  } from "@/types/account";

// export default function AccountSidebar({
//   isOpen,
//   onClose,
// }: {
//   isOpen: boolean;
//   onClose: () => void;
// }) {
//   const [profile, setProfile] = useState<AccountProfile | null>(null);

//   const [loading, setLoading] = useState(false);
//   const [updating, setUpdating] = useState(false);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // const [mode, setMode] = useState<"view" | "edit" | "password">("view");
//   const [mode, setMode] = useState<"view" | "edit" | "password" | "users">(
//   "view"
// );
//   const [fullName, setFullName] = useState("");
//   const [gender, setGender] = useState("Male");
//   const [currentPassword, setCurrentPassword] = useState("");
// const [newPassword, setNewPassword] = useState("");
// const [confirmNewPassword, setConfirmNewPassword] = useState("");
// const [changingPassword, setChangingPassword] = useState(false);
//   const [showPasswords, setShowPasswords] = useState(false);
  
//   //state for pagination
//   const [users, setUsers] = useState<AccountUser[]>([]);
// const [usersLoading, setUsersLoading] = useState(false);
// const [usersError, setUsersError] = useState("");

// const [usersPageNumber, setUsersPageNumber] = useState(1);
// const [usersPageSize, setUsersPageSize] = useState(5);
// const [usersTotalCount, setUsersTotalCount] = useState(0);
//   const [usersTotalPages, setUsersTotalPages] = useState(1);
  

//   // state for user details admin
//   const [selectedUser, setSelectedUser] = useState<AccountProfile | null>(null);
// const [userDetailsLoading, setUserDetailsLoading] = useState(false);
// const [userDetailsError, setUserDetailsError] = useState("");
//   const [showUserDetails, setShowUserDetails] = useState(false);
  
//   //state for add role admin
//   const [roleUpdatingId, setRoleUpdatingId] = useState<string | null>(null);

//   const fetchProfile = async () => {
//     try {
//       setLoading(true);
//       setError("");
//       setSuccess("");

//       const data = await accountService.getProfile();

//       console.log("PROFILE RESPONSE:", data);

//       setProfile(data);
//       setFullName(data.fullName || "");
//       setGender(data.gender || "Male");
//     } catch (err: any) {
//       console.log("PROFILE ERROR:", err);

//       if (err?.response?.status === 401) {
//         localStorage.clear();
//         window.location.href = "/login";
//         return;
//       }

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         "Failed to load profile.";

//       setError(
//         typeof message === "string" ? message : "Failed to load profile."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdateProfile = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!fullName.trim()) {
//       setError("Full name is required.");
//       return;
//     }

//     try {
//       setUpdating(true);
//       setError("");
//       setSuccess("");

//       const response = await accountService.updateProfile({
//         fullName,
//         gender,
//       });

//       console.log("UPDATE PROFILE RESPONSE:", response);

//       setSuccess(response?.message || "Profile updated successfully.");

//       await fetchProfile();

//       setMode("view");
//     } catch (err: any) {
//       console.log("UPDATE PROFILE ERROR:", err);

//       if (err?.response?.status === 401) {
//         localStorage.clear();
//         window.location.href = "/login";
//         return;
//       }

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Failed to update profile.";

//       setError(
//         typeof message === "string" ? message : "Failed to update profile."
//       );
//     } finally {
//       setUpdating(false);
//     }
//   };



// const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
//   e.preventDefault();

//   if (!currentPassword || !newPassword || !confirmNewPassword) {
//     setError("Please fill all password fields.");
//     return;
//   }

//   if (newPassword !== confirmNewPassword) {
//     setError("New password and confirm password do not match.");
//     return;
//   }

//   try {
//     setChangingPassword(true);
//     setError("");
//     setSuccess("");

//     const response = await accountService.changePassword({
//       currentPassword,
//       newPassword,
//       confirmNewPassword,
//     });

//     console.log("CHANGE PASSWORD RESPONSE:", response);

//     setSuccess(response?.message || "Password changed successfully.");

//     setCurrentPassword("");
//     setNewPassword("");
//     setConfirmNewPassword("");
//     setMode("view");
//   } catch (err: any) {
//     console.log("CHANGE PASSWORD ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       err?.response?.data ||
//       "Failed to change password.";

//     setError(
//       typeof message === "string" ? message : "Failed to change password."
//     );
//   } finally {
//     setChangingPassword(false);
//   }
// };


// const fetchUsers = async (
//   currentPage: number = usersPageNumber,
//   currentPageSize: number = usersPageSize
// ) => {
//   try {
//     setUsersLoading(true);
//     setUsersError("");

//     const data = await accountService.getPaginatedUsers(
//       currentPage,
//       currentPageSize
//     );

//     console.log("PAGINATED USERS RESPONSE:", data);

//     setUsers(data.items || []);
//     setUsersTotalCount(data.totalCount || 0);
//     setUsersTotalPages(data.totalPages || 1);
//   } catch (err: any) {
//     console.log("PAGINATED USERS ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     if (err?.response?.status === 403) {
//       setUsersError("Only admin users can view all accounts.");
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       "Failed to load users.";

//     setUsersError(typeof message === "string" ? message : "Failed to load users.");
//   } finally {
//     setUsersLoading(false);
//   }
// };

  
//   const handleViewUserDetails = async (id: string) => {
//   try {
//     setShowUserDetails(true);
//     setUserDetailsLoading(true);
//     setUserDetailsError("");
//     setSelectedUser(null);

//     const data = await accountService.getUserById(id);

//     console.log("USER DETAILS RESPONSE:", data);

//     setSelectedUser(data);
//   } catch (err: any) {
//     console.log("USER DETAILS ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     if (err?.response?.status === 403) {
//       setUserDetailsError("Only admin users can view user details.");
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       "Failed to load user details.";

//     setUserDetailsError(
//       typeof message === "string" ? message : "Failed to load user details."
//     );
//   } finally {
//     setUserDetailsLoading(false);
//   }
//   };
  

//   const handleAddRole = async (userId: string, role: string) => {
//   try {
//     setRoleUpdatingId(userId);
//     setUsersError("");
//     setError("");
//     setSuccess("");

//     const response = await accountService.addRole({
//       userId,
//       role,
//     });

//     console.log("ADD ROLE RESPONSE:", response);

//     setSuccess(response?.message || "Role assigned successfully.");

//     await fetchUsers(usersPageNumber, usersPageSize);
//   } catch (err: any) {
//     console.log("ADD ROLE ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     if (err?.response?.status === 403) {
//       setUsersError("Only admin users can assign roles.");
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       err?.response?.data ||
//       "Failed to assign role.";

//     setUsersError(
//       typeof message === "string" ? message : "Failed to assign role."
//     );
//   } finally {
//     setRoleUpdatingId(null);
//   }
//   };
  
//   const handleRemoveRole = async (userId: string, role: string) => {
//   const confirmRemove = window.confirm(
//     "Are you sure you want to remove Admin role from this user?"
//   );

//   if (!confirmRemove) return;

//   try {
//     setRoleUpdatingId(userId);
//     setUsersError("");
//     setError("");
//     setSuccess("");

//     const response = await accountService.removeRole({
//       userId,
//       role,
//     });

//     console.log("REMOVE ROLE RESPONSE:", response);

//     setSuccess(response?.message || "Role removed successfully.");

//     await fetchUsers(usersPageNumber, usersPageSize);
//   } catch (err: any) {
//     console.log("REMOVE ROLE ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     if (err?.response?.status === 403) {
//       setUsersError("Only admin users can remove roles.");
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       err?.response?.data ||
//       "Failed to remove role.";

//     setUsersError(
//       typeof message === "string" ? message : "Failed to remove role."
//     );
//   } finally {
//     setRoleUpdatingId(null);
//   }
// };

// const closeUserDetails = () => {
//   setShowUserDetails(false);
//   setSelectedUser(null);
//   setUserDetailsError("");
// };

//   const handleClose = () => {
//     setMode("view");
//     setError("");
//     setSuccess("");
//     onClose();
//   };
  

//   useEffect(() => {
//     if (isOpen) {
//       fetchProfile();
//       document.body.style.overflow = "hidden";
//     }

//     return () => {
//       document.body.style.overflow = "auto";
//     };
//   }, [isOpen]);

//   useEffect(() => {
//   if (isOpen && mode === "users") {
//     fetchUsers(usersPageNumber, usersPageSize);
//   }
// }, [isOpen, mode, usersPageNumber, usersPageSize]);

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-[100] bg-[#10231f]/45 backdrop-blur-sm">
//       <div className="absolute inset-0" onClick={handleClose} />

//       <aside className="absolute right-4 top-4 h-[calc(100vh-2rem)] w-[min(430px,calc(100vw-2rem))] overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30">
//         <div className="flex items-center justify-between border-b border-[#10231f]/10 bg-white/60 p-5">
//           <div className="flex items-center gap-3">
//             <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/20">
//               <UserRound size={26} />
//             </div>

//             <div>
//               <h2 className="text-xl font-black text-[#10231f]">
//                 My Profile
//               </h2>
//               <p className="text-sm font-semibold text-[#68756d]">
//                 Account information
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={handleClose}
//             className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10231f] text-[#f7efe2] transition hover:bg-[#183d3d]"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <div className="h-[calc(100%-89px)] overflow-y-auto p-5">
//           {loading && (
//             <div className="space-y-4">
//               <div className="h-36 animate-pulse rounded-[1.5rem] bg-white/70" />
//               <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
//               <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
//               <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
//             </div>
//           )}

//           {error && !loading && (
//             <div className="mb-4 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-600">
//               <AlertCircle size={18} className="mt-0.5 shrink-0" />
//               {error}
//             </div>
//           )}

//           {success && !loading && (
//             <div className="mb-4 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
//               <CheckCircle size={18} className="mt-0.5 shrink-0" />
//               {success}
//             </div>
//           )}

//           {!loading && profile && (
//             <>
//               {/* <div className="mb-5 flex rounded-2xl bg-white/60 p-1 ring-1 ring-[#10231f]/10">
//                 <button
//                   type="button"
//                   onClick={() => setMode("view")}
//                   className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-black transition ${
//                     mode === "view"
//                       ? "bg-[#10231f] text-[#f7efe2]"
//                       : "text-[#10231f] hover:bg-white"
//                   }`}
//                 >
//                   View
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => {
//                     setMode("edit");
//                     setError("");
//                     setSuccess("");
//                     setFullName(profile.fullName || "");
//                     setGender(profile.gender || "Male");
//                   }}
//                   className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-black transition ${
//                     mode === "edit"
//                       ? "bg-[#c89b5b] text-white"
//                       : "text-[#10231f] hover:bg-white"
//                   }`}
//                 >
//                   Edit Profile
//                 </button>
//               </div> */}


// {/* <div className="mb-5 grid grid-cols-3 rounded-2xl bg-white/60 p-1 ring-1 ring-[#10231f]/10">
//   <button
//     type="button"
//     onClick={() => setMode("view")}
//     className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
//       mode === "view"
//         ? "bg-[#10231f] text-[#f7efe2]"
//         : "text-[#10231f] hover:bg-white"
//     }`}
//   >
//     View
//   </button>

//   <button
//     type="button"
//     onClick={() => {
//       setMode("edit");
//       setError("");
//       setSuccess("");
//       setFullName(profile.fullName || "");
//       setGender(profile.gender || "Male");
//     }}
//     className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
//       mode === "edit"
//         ? "bg-[#c89b5b] text-white"
//         : "text-[#10231f] hover:bg-white"
//     }`}
//   >
//     Edit
//   </button>

//   <button
//     type="button"
//     onClick={() => {
//       setMode("password");
//       setError("");
//       setSuccess("");
//       setCurrentPassword("");
//       setNewPassword("");
//       setConfirmNewPassword("");
//     }}
//     className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
//       mode === "password"
//         ? "bg-[#10231f] text-[#f7efe2]"
//         : "text-[#10231f] hover:bg-white"
//     }`}
//   >
//     Password
//   </button>
// </div> */}

//       <div
//   className={`mb-5 grid rounded-2xl bg-white/60 p-1 ring-1 ring-[#10231f]/10 ${
//     profile?.role === "Admin" ? "grid-cols-4" : "grid-cols-3"
//   }`}
// >
//   <button
//     type="button"
//     onClick={() => setMode("view")}
//     className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
//       mode === "view"
//         ? "bg-[#10231f] text-[#f7efe2]"
//         : "text-[#10231f] hover:bg-white"
//     }`}
//   >
//     View
//   </button>

//   <button
//     type="button"
//     onClick={() => {
//       setMode("edit");
//       setError("");
//       setSuccess("");
//       setFullName(profile.fullName || "");
//       setGender(profile.gender || "Male");
//     }}
//     className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
//       mode === "edit"
//         ? "bg-[#c89b5b] text-white"
//         : "text-[#10231f] hover:bg-white"
//     }`}
//   >
//     Edit
//   </button>

//   <button
//     type="button"
//     onClick={() => {
//       setMode("password");
//       setError("");
//       setSuccess("");
//       setCurrentPassword("");
//       setNewPassword("");
//       setConfirmNewPassword("");
//     }}
//     className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
//       mode === "password"
//         ? "bg-[#10231f] text-[#f7efe2]"
//         : "text-[#10231f] hover:bg-white"
//     }`}
//   >
//     Password
//   </button>

//   {profile?.role === "Admin" && (
//     <button
//       type="button"
//       onClick={() => {
//         setMode("users");
//         setUsersPageNumber(1);
//         setUsersError("");
//       }}
//       className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
//         mode === "users"
//           ? "bg-[#c89b5b] text-white"
//           : "text-[#10231f] hover:bg-white"
//       }`}
//     >
//       Users
//     </button>
//   )}
// </div>


//               {mode === "view" && (
//                 <>
//                   <div className="rounded-[1.75rem] border border-[#10231f]/10 bg-white/65 p-5 shadow-xl shadow-[#10231f]/5">
//                     <div className="flex items-center gap-4">
//                       <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/20">
//                         <UserRound size={30} />
//                       </div>

//                       <div className="min-w-0">
//                         <h3 className="truncate text-2xl font-black text-[#10231f]">
//                           {profile.fullName || "Unknown User"}
//                         </h3>

//                         <p className="mt-1 truncate text-sm font-semibold text-[#68756d]">
//                           {profile.email || "No email"}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#c89b5b]/15 px-4 py-2 text-sm font-black text-[#8b642d]">
//                       <ShieldCheck size={17} />
//                       {profile.role || "User"}
//                     </div>
//                   </div>

//                   <div className="mt-5 grid gap-3">
//                     <ProfileRow
//                       icon={<UserRound size={19} />}
//                       label="Full Name"
//                       value={profile.fullName}
//                     />

//                     <ProfileRow
//                       icon={<Mail size={19} />}
//                       label="Email Address"
//                       value={profile.email}
//                     />

//                     <ProfileRow
//                       icon={<VenusAndMars size={19} />}
//                       label="Gender"
//                       value={profile.gender}
//                     />

//                     <ProfileRow
//                       icon={<ShieldCheck size={19} />}
//                       label="Role"
//                       value={profile.role}
//                     />
//                   </div>
//                 </>
//               )}

//               {mode === "edit" && (
//                 <form
//                   onSubmit={handleUpdateProfile}
//                   className="rounded-[1.75rem] border border-[#10231f]/10 bg-white/65 p-5 shadow-xl shadow-[#10231f]/5"
//                 >
//                   <div className="mb-5 flex items-center gap-3">
//                     <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c89b5b] text-white">
//                       <Pencil size={22} />
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-black text-[#10231f]">
//                         Edit Profile
//                       </h3>
//                       <p className="text-sm font-semibold text-[#68756d]">
//                         Update your name and gender
//                       </p>
//                     </div>
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-sm font-black text-[#10231f]">
//                       Full Name
//                     </label>

//                     <input
//                       type="text"
//                       value={fullName}
//                       onChange={(e) => setFullName(e.target.value)}
//                       className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//                     />
//                   </div>

//                   <div className="mt-4">
//                     <label className="mb-2 block text-sm font-black text-[#10231f]">
//                       Gender
//                     </label>

//                     <select
//                       value={gender}
//                       onChange={(e) => setGender(e.target.value)}
//                       className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//                     >
//                       <option value="Male">Male</option>
//                       <option value="Female">Female</option>
//                     </select>
//                   </div>

//                   <div className="mt-6 flex gap-3">
//                     <button
//                       type="submit"
//                       disabled={updating}
//                       className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
//                     >
//                       <Save size={17} />
//                       {updating ? "Saving..." : "Save Changes"}
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => {
//                         setMode("view");
//                         setError("");
//                         setSuccess("");
//                       }}
//                       className="rounded-2xl bg-[#f7efe2] px-5 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-white"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </form>
//               )}

//      {mode === "password" && (
//   <form
//     onSubmit={handleChangePassword}
//     className="rounded-[1.75rem] border border-[#10231f]/10 bg-white/65 p-5 shadow-xl shadow-[#10231f]/5"
//   >
//     <div className="mb-5 flex items-center gap-3">
//       <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
//         <KeyRound size={22} />
//       </div>

//       <div>
//         <h3 className="text-xl font-black text-[#10231f]">
//           Change Password
//         </h3>
//         <p className="text-sm font-semibold text-[#68756d]">
//           Update your account password
//         </p>
//       </div>
//     </div>

//     <PasswordInput
//       label="Current Password"
//       value={currentPassword}
//       onChange={setCurrentPassword}
//       showPasswords={showPasswords}
//     />

//     <div className="mt-4">
//       <PasswordInput
//         label="New Password"
//         value={newPassword}
//         onChange={setNewPassword}
//         showPasswords={showPasswords}
//       />
//     </div>

//     <div className="mt-4">
//       <PasswordInput
//         label="Confirm New Password"
//         value={confirmNewPassword}
//         onChange={setConfirmNewPassword}
//         showPasswords={showPasswords}
//       />
//     </div>

//     <button
//       type="button"
//       onClick={() => setShowPasswords((prev) => !prev)}
//       className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#f7efe2] px-4 py-2 text-xs font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-white"
//     >
//       {showPasswords ? <EyeOff size={15} /> : <Eye size={15} />}
//       {showPasswords ? "Hide Passwords" : "Show Passwords"}
//     </button>

//     <div className="mt-6 flex gap-3">
//       <button
//         type="submit"
//         disabled={changingPassword}
//         className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
//       >
//         <Save size={17} />
//         {changingPassword ? "Changing..." : "Change Password"}
//       </button>

//       <button
//         type="button"
//         onClick={() => {
//           setMode("view");
//           setError("");
//           setSuccess("");
//           setCurrentPassword("");
//           setNewPassword("");
//           setConfirmNewPassword("");
//         }}
//         className="rounded-2xl bg-[#f7efe2] px-5 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-white"
//       >
//         Cancel
//       </button>
//     </div>
//   </form>
// )}


// {mode === "users" && profile?.role === "Admin" && (
//   <div className="rounded-[1.75rem] border border-[#10231f]/10 bg-white/65 p-5 shadow-xl shadow-[#10231f]/5">
//     <div className="mb-5 flex items-center justify-between gap-3">
//       <div>
//         <h3 className="text-xl font-black text-[#10231f]">
//           Users Management
//         </h3>
//         <p className="mt-1 text-sm font-semibold text-[#68756d]">
//           View all registered users with pagination.
//         </p>
//       </div>

//       <div className="rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black text-[#8b642d]">
//         {usersTotalCount} users
//       </div>
//     </div>

//     {usersLoading && (
//       <div className="space-y-3">
//         <div className="h-20 animate-pulse rounded-2xl bg-[#f7efe2]" />
//         <div className="h-20 animate-pulse rounded-2xl bg-[#f7efe2]" />
//         <div className="h-20 animate-pulse rounded-2xl bg-[#f7efe2]" />
//       </div>
//     )}

//     {usersError && !usersLoading && (
//       <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-600">
//         {usersError}
//       </div>
//     )}

//     {!usersLoading && !usersError && (
//       <>
//         <div className="space-y-3">
//           {users.length === 0 ? (
//             <div className="rounded-2xl bg-[#f7efe2]/80 p-5 text-center text-sm font-black text-[#68756d]">
//               No users found.
//             </div>
//           ) : (
//             users.map((user) => (
//               <div
//                 key={user.id}
//                 className="rounded-2xl bg-[#f7efe2]/70 p-4 ring-1 ring-[#10231f]/10"
//               >
//                 <div className="flex items-start justify-between gap-3">
//                   <div className="min-w-0">
//                     <h4 className="truncate text-sm font-black text-[#10231f]">
//                       {user.fullName || "Unknown User"}
//                     </h4>

//                     <p className="mt-1 truncate text-xs font-semibold text-[#68756d]">
//                       {user.email || "No email"}
//                     </p>
//                   </div>

//                   <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-black text-[#10231f] ring-1 ring-[#10231f]/10">
//                     {user.role || "User"}
//                   </span>
//                 </div>

//                 <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-semibold text-[#68756d]">
//                   <div className="rounded-xl bg-white/60 px-3 py-2">
//                     Gender:{" "}
//                     <span className="font-black text-[#10231f]">
//                       {user.gender || "N/A"}
//                     </span>
//                   </div>

//                   <div className="rounded-xl bg-white/60 px-3 py-2">
//                     ID:{" "}
//                     <span className="font-black text-[#10231f]">
//                       {user.id.slice(0, 8)}...
//                     </span>
//                   </div>
//                 </div>
//        {/* <button
//   type="button"
//   onClick={() => handleViewUserDetails(user.id)}
//   className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10231f] px-4 py-2.5 text-xs font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
// >
//   <UserRound size={15} />
//   Details
// </button> */}

//     {/* <div className="mt-3 grid gap-2 sm:grid-cols-2">
//   <button
//     type="button"
//     onClick={() => handleViewUserDetails(user.id)}
//     className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10231f] px-4 py-2.5 text-xs font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//   >
//     <UserRound size={15} />
//     Details
//   </button>

//   {user.role !== "Admin" && (
//     <button
//       type="button"
//       onClick={() => handleAddRole(user.id, "Admin")}
//       disabled={roleUpdatingId === user.id}
//       className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#c89b5b] px-4 py-2.5 text-xs font-black text-white transition hover:bg-[#b88746] disabled:cursor-not-allowed disabled:opacity-60"
//     >
//       <ShieldCheck size={15} />
//       {roleUpdatingId === user.id ? "Assigning..." : "Make Admin"}
//     </button>
//   )}
// </div> */}
// <div className="mt-3 grid gap-2 sm:grid-cols-2">
//   <button
//     type="button"
//     onClick={() => handleViewUserDetails(user.id)}
//     className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10231f] px-4 py-2.5 text-xs font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
//   >
//     <UserRound size={15} />
//     Details
//   </button>

//   {user.role !== "Admin" ? (
//     <button
//       type="button"
//       onClick={() => handleAddRole(user.id, "Admin")}
//       disabled={roleUpdatingId === user.id}
//       className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#c89b5b] px-4 py-2.5 text-xs font-black text-white transition hover:bg-[#b88746] disabled:cursor-not-allowed disabled:opacity-60"
//     >
//       <ShieldCheck size={15} />
//       {roleUpdatingId === user.id ? "Assigning..." : "Make Admin"}
//     </button>
//   ) : (
//     <button
//       type="button"
//       onClick={() => handleRemoveRole(user.id, "Admin")}
//       disabled={roleUpdatingId === user.id || user.id === profile?.id}
//       className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-black text-red-600 ring-1 ring-red-100 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
//     >
//       <X size={15} />
//       {roleUpdatingId === user.id ? "Removing..." : "Remove Admin"}
//     </button>
//   )}
// </div>
//               </div>
//             ))
//           )}
//         </div>

//         <div className="mt-5 flex flex-col gap-3 border-t border-[#10231f]/10 pt-4">
//           <select
//             value={usersPageSize}
//             onChange={(e) => {
//               setUsersPageSize(Number(e.target.value));
//               setUsersPageNumber(1);
//             }}
//             className="rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//           >
//             <option value={5}>5 per page</option>
//             <option value={10}>10 per page</option>
//             <option value={20}>20 per page</option>
//           </select>

//           <div className="flex items-center justify-between gap-2">
//             <button
//               type="button"
//               onClick={() =>
//                 setUsersPageNumber((prev) => Math.max(prev - 1, 1))
//               }
//               disabled={usersPageNumber === 1}
//               className="rounded-full bg-[#f7efe2] px-4 py-2 text-xs font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               Previous
//             </button>

//             <span className="text-xs font-black text-[#68756d]">
//               Page{" "}
//               <span className="text-[#10231f]">{usersPageNumber}</span> of{" "}
//               <span className="text-[#10231f]">{usersTotalPages}</span>
//             </span>

//             <button
//               type="button"
//               onClick={() =>
//                 setUsersPageNumber((prev) =>
//                   Math.min(prev + 1, usersTotalPages)
//                 )
//               }
//               disabled={usersPageNumber === usersTotalPages}
//               className="rounded-full bg-[#10231f] px-4 py-2 text-xs font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       </>
//     )}
//   </div>
// )}

//             </>
//           )}
//         </div>
//       </aside>
//       {showUserDetails && (
//   <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#10231f]/50 px-4 py-8 backdrop-blur-sm">
//     <div
//       className="absolute inset-0"
//       onClick={closeUserDetails}
//     />

//     <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30">
//       <div className="flex items-center justify-between border-b border-[#10231f]/10 bg-white/60 p-5">
//         <div>
//           <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#c89b5b]">
//             User Details
//           </p>

//           <h3 className="text-2xl font-black text-[#10231f]">
//             Account Info
//           </h3>
//         </div>

//         <button
//           type="button"
//           onClick={closeUserDetails}
//           className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10231f] text-[#f7efe2] transition hover:bg-[#183d3d]"
//         >
//           <X size={20} />
//         </button>
//       </div>

//       <div className="p-5">
//         {userDetailsLoading && (
//           <div className="space-y-3">
//             <div className="h-20 animate-pulse rounded-2xl bg-white/70" />
//             <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
//             <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
//           </div>
//         )}

//         {userDetailsError && !userDetailsLoading && (
//           <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-600">
//             {userDetailsError}
//           </div>
//         )}

//         {!userDetailsLoading && !userDetailsError && selectedUser && (
//           <div>
//             <div className="rounded-[1.5rem] bg-white/65 p-5 ring-1 ring-[#10231f]/10">
//               <div className="flex items-center gap-4">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
//                   <UserRound size={26} />
//                 </div>

//                 <div className="min-w-0">
//                   <h4 className="truncate text-xl font-black text-[#10231f]">
//                     {selectedUser.fullName || "Unknown User"}
//                   </h4>

//                   <p className="mt-1 truncate text-sm font-semibold text-[#68756d]">
//                     {selectedUser.email || "No email"}
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-4 inline-flex rounded-full bg-[#c89b5b]/15 px-4 py-2 text-sm font-black text-[#8b642d]">
//                 {selectedUser.role || "User"}
//               </div>
//             </div>

//             <div className="mt-4 grid gap-3">
//               <ProfileRow
//                 icon={<UserRound size={19} />}
//                 label="Full Name"
//                 value={selectedUser.fullName}
//               />

//               <ProfileRow
//                 icon={<Mail size={19} />}
//                 label="Email Address"
//                 value={selectedUser.email}
//               />

//               <ProfileRow
//                 icon={<VenusAndMars size={19} />}
//                 label="Gender"
//                 value={selectedUser.gender}
//               />

//               <ProfileRow
//                 icon={<ShieldCheck size={19} />}
//                 label="Role"
//                 value={selectedUser.role}
//               />
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   </div>
// )}
//     </div>
//   );
// }

// function ProfileRow({
//   icon,
//   label,
//   value,
// }: {
//   icon: React.ReactNode;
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


// function PasswordInput({
//   label,
//   value,
//   onChange,
//   showPasswords,
// }: {
//   label: string;
//   value: string;
//   onChange: (value: string) => void;
//   showPasswords: boolean;
// }) {
//   return (
//     <div>
//       <label className="mb-2 block text-sm font-black text-[#10231f]">
//         {label}
//       </label>

//       <input
//         type={showPasswords ? "text" : "password"}
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//       />
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  AlertCircle,
  CheckCircle,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  Pencil,
  Save,
  ShieldCheck,
  UserRound,
  VenusAndMars,
  X,
} from "lucide-react";

import { accountService } from "@/services/account.service";
import { AccountProfile } from "@/types/account";

export default function AccountSidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [profile, setProfile] = useState<AccountProfile | null>(null);

  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [mode, setMode] = useState<"view" | "edit" | "password">("view");

  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState("Male");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const data = await accountService.getProfile();

      console.log("PROFILE RESPONSE:", data);

      setProfile(data);
      setFullName(data.fullName || "");
      setGender(data.gender || "Male");
    } catch (err: any) {
      console.log("PROFILE ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Failed to load profile.";

      setError(
        typeof message === "string" ? message : "Failed to load profile."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setError("Full name is required.");
      return;
    }

    try {
      setUpdating(true);
      setError("");
      setSuccess("");

      const response = await accountService.updateProfile({
        fullName,
        gender,
      });

      console.log("UPDATE PROFILE RESPONSE:", response);

      setSuccess(response?.message || "Profile updated successfully.");

      await fetchProfile();
      setMode("view");
    } catch (err: any) {
      console.log("UPDATE PROFILE ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to update profile.";

      setError(
        typeof message === "string" ? message : "Failed to update profile."
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleChangePassword = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      setError("Please fill all password fields.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    try {
      setChangingPassword(true);
      setError("");
      setSuccess("");

      const response = await accountService.changePassword({
        currentPassword,
        newPassword,
        confirmNewPassword,
      });

      console.log("CHANGE PASSWORD RESPONSE:", response);

      setSuccess(response?.message || "Password changed successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setMode("view");
    } catch (err: any) {
      console.log("CHANGE PASSWORD ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to change password.";

      setError(
        typeof message === "string" ? message : "Failed to change password."
      );
    } finally {
      setChangingPassword(false);
    }
  };

  const handleClose = () => {
    setMode("view");
    setError("");
    setSuccess("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    onClose();
  };

  useEffect(() => {
    if (isOpen) {
      fetchProfile();
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#10231f]/45 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={handleClose} />

      <aside className="absolute right-4 top-4 h-[calc(100vh-2rem)] w-[min(430px,calc(100vw-2rem))] overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30">
        <div className="flex items-center justify-between border-b border-[#10231f]/10 bg-white/60 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/20">
              <UserRound size={26} />
            </div>

            <div>
              <h2 className="text-xl font-black text-[#10231f]">
                My Profile
              </h2>
              <p className="text-sm font-semibold text-[#68756d]">
                Account information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10231f] text-[#f7efe2] transition hover:bg-[#183d3d]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="h-[calc(100%-89px)] overflow-y-auto p-5">
          {loading && (
            <div className="space-y-4">
              <div className="h-36 animate-pulse rounded-[1.5rem] bg-white/70" />
              <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
              <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
              <div className="h-16 animate-pulse rounded-2xl bg-white/70" />
            </div>
          )}

          {error && !loading && (
            <div className="mb-4 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-600">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {success && !loading && (
            <div className="mb-4 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
              <CheckCircle size={18} className="mt-0.5 shrink-0" />
              {success}
            </div>
          )}

          {!loading && profile && (
            <>
              <div className="mb-5 grid grid-cols-3 rounded-2xl bg-white/60 p-1 ring-1 ring-[#10231f]/10">
                <button
                  type="button"
                  onClick={() => setMode("view")}
                  className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
                    mode === "view"
                      ? "bg-[#10231f] text-[#f7efe2]"
                      : "text-[#10231f] hover:bg-white"
                  }`}
                >
                  View
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode("edit");
                    setError("");
                    setSuccess("");
                    setFullName(profile.fullName || "");
                    setGender(profile.gender || "Male");
                  }}
                  className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
                    mode === "edit"
                      ? "bg-[#c89b5b] text-white"
                      : "text-[#10231f] hover:bg-white"
                  }`}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode("password");
                    setError("");
                    setSuccess("");
                    setCurrentPassword("");
                    setNewPassword("");
                    setConfirmNewPassword("");
                  }}
                  className={`rounded-xl px-3 py-2.5 text-xs font-black transition ${
                    mode === "password"
                      ? "bg-[#10231f] text-[#f7efe2]"
                      : "text-[#10231f] hover:bg-white"
                  }`}
                >
                  Password
                </button>
              </div>

              {mode === "view" && (
                <>
                  <div className="rounded-[1.75rem] border border-[#10231f]/10 bg-white/65 p-5 shadow-xl shadow-[#10231f]/5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/20">
                        <UserRound size={30} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-2xl font-black text-[#10231f]">
                          {profile.fullName || "Unknown User"}
                        </h3>

                        <p className="mt-1 truncate text-sm font-semibold text-[#68756d]">
                          {profile.email || "No email"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#c89b5b]/15 px-4 py-2 text-sm font-black text-[#8b642d]">
                      <ShieldCheck size={17} />
                      {profile.role || "User"}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3">
                    <ProfileRow
                      icon={<UserRound size={19} />}
                      label="Full Name"
                      value={profile.fullName}
                    />

                    <ProfileRow
                      icon={<Mail size={19} />}
                      label="Email Address"
                      value={profile.email}
                    />

                    <ProfileRow
                      icon={<VenusAndMars size={19} />}
                      label="Gender"
                      value={profile.gender}
                    />

                    <ProfileRow
                      icon={<ShieldCheck size={19} />}
                      label="Role"
                      value={profile.role}
                    />
                  </div>
                </>
              )}

              {mode === "edit" && (
                <form
                  onSubmit={handleUpdateProfile}
                  className="rounded-[1.75rem] border border-[#10231f]/10 bg-white/65 p-5 shadow-xl shadow-[#10231f]/5"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c89b5b] text-white">
                      <Pencil size={22} />
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-[#10231f]">
                        Edit Profile
                      </h3>
                      <p className="text-sm font-semibold text-[#68756d]">
                        Update your name and gender
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-black text-[#10231f]">
                      Full Name
                    </label>

                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                    />
                  </div>

                  <div className="mt-4">
                    <label className="mb-2 block text-sm font-black text-[#10231f]">
                      Gender
                    </label>

                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button
                      type="submit"
                      disabled={updating}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Save size={17} />
                      {updating ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMode("view");
                        setError("");
                        setSuccess("");
                      }}
                      className="rounded-2xl bg-[#f7efe2] px-5 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-white"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {mode === "password" && (
                <form
                  onSubmit={handleChangePassword}
                  className="rounded-[1.75rem] border border-[#10231f]/10 bg-white/65 p-5 shadow-xl shadow-[#10231f]/5"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                      <KeyRound size={22} />
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-[#10231f]">
                        Change Password
                      </h3>
                      <p className="text-sm font-semibold text-[#68756d]">
                        Update your account password
                      </p>
                    </div>
                  </div>

                  <PasswordInput
                    label="Current Password"
                    value={currentPassword}
                    onChange={setCurrentPassword}
                    showPasswords={showPasswords}
                  />

                  <div className="mt-4">
                    <PasswordInput
                      label="New Password"
                      value={newPassword}
                      onChange={setNewPassword}
                      showPasswords={showPasswords}
                    />
                  </div>

                  <div className="mt-4">
                    <PasswordInput
                      label="Confirm New Password"
                      value={confirmNewPassword}
                      onChange={setConfirmNewPassword}
                      showPasswords={showPasswords}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPasswords((prev) => !prev)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#f7efe2] px-4 py-2 text-xs font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-white"
                  >
                    {showPasswords ? <EyeOff size={15} /> : <Eye size={15} />}
                    {showPasswords ? "Hide Passwords" : "Show Passwords"}
                  </button>

                  <div className="mt-6 flex gap-3">
                    <button
                      type="submit"
                      disabled={changingPassword}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Save size={17} />
                      {changingPassword ? "Changing..." : "Change Password"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMode("view");
                        setError("");
                        setSuccess("");
                        setCurrentPassword("");
                        setNewPassword("");
                        setConfirmNewPassword("");
                      }}
                      className="rounded-2xl bg-[#f7efe2] px-5 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-white"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </aside>
    </div>
  );
}

function ProfileRow({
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

function PasswordInput({
  label,
  value,
  onChange,
  showPasswords,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  showPasswords: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-[#10231f]">
        {label}
      </label>

      <input
        type={showPasswords ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
      />
    </div>
  );
}