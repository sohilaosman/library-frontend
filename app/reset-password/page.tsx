// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useSearchParams, useRouter } from "next/navigation";
// import {
//   AlertCircle,
//   ArrowLeft,
//   CheckCircle,
//   Eye,
//   EyeOff,
//   KeyRound,
//   Lock,
//   Mail,
//   ShieldCheck,
//   Sparkles,
// } from "lucide-react";

// import { accountService } from "@/services/account.service";

// export default function ResetPasswordPage() {
//   const searchParams = useSearchParams();
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [token, setToken] = useState("");

//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [showPasswords, setShowPasswords] = useState(false);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

// //   useEffect(() => {
// //     const emailFromUrl = searchParams.get("email") || "";
// //     const tokenFromUrl = searchParams.get("token") || "";

// //     setEmail(emailFromUrl);
// //     setToken(tokenFromUrl);
// //   }, [searchParams]);


// // useEffect(() => {
// //   const emailFromUrl =
// //     searchParams.get("email") ||
// //     searchParams.get("Email") ||
// //     "";

// //   const tokenFromUrl =
// //     searchParams.get("token") ||
// //     searchParams.get("Token") ||
// //     searchParams.get("code") ||
// //     searchParams.get("Code") ||
// //     searchParams.get("resetToken") ||
// //     searchParams.get("ResetToken") ||
// //     "";

// //   setEmail(emailFromUrl);
// //   setToken(tokenFromUrl);
// // }, [searchParams]);
// useEffect(() => {
//   const emailFromUrl =
//     searchParams.get("email") ||
//     searchParams.get("Email") ||
//     searchParams.get("userEmail") ||
//     searchParams.get("UserEmail") ||
//     "";

//   const tokenFromUrl =
//     searchParams.get("token") ||
//     searchParams.get("Token") ||
//     searchParams.get("code") ||
//     searchParams.get("Code") ||
//     searchParams.get("resetToken") ||
//     searchParams.get("ResetToken") ||
//     "";

//   setEmail(emailFromUrl);
//   setToken(tokenFromUrl);
// }, [searchParams]);

    
//   const handleResetPassword = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     setError("");
//     setSuccess("");

//     if (!email.trim()) {
//       setError("Email is required.");
//       return;
//     }

//     if (!token.trim()) {
//       setError("Reset token is required.");
//       return;
//     }

//     if (!newPassword || !confirmPassword) {
//       setError("Please fill all password fields.");
//       return;
//     }

//     if (newPassword !== confirmPassword) {
//       setError("New password and confirm password do not match.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await accountService.resetPassword({
//         email,
//         token,
//         newPassword,
//         confirmPassword,
//       });

//       console.log("RESET PASSWORD RESPONSE:", response);

//       setSuccess(response?.message || "Password reset successfully.");

//       setNewPassword("");
//       setConfirmPassword("");

//       setTimeout(() => {
//         router.push("/login");
//       }, 1500);
//     } catch (err: any) {
//       console.log("RESET PASSWORD ERROR:", err);

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Failed to reset password. Please check your data.";

//       setError(
//         typeof message === "string"
//           ? message
//           : "Failed to reset password. Please check your data."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen overflow-hidden bg-[#f7efe2] pt-32 text-[#10231f]">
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

//         .fade-up {
//           animation: fadeUp 0.75s ease-out both;
//         }

//         .float-soft {
//           animation: floatSoft 5s ease-in-out infinite;
//         }
//       `}</style>

//       <section className="relative px-6 pb-16">
//         <div className="absolute left-[-180px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
//         <div className="absolute right-[-180px] top-24 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
//         <div className="absolute bottom-[-240px] left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

//         <div className="relative mx-auto grid min-h-[calc(100vh-160px)] max-w-6xl items-center gap-8 lg:grid-cols-[1fr_0.9fr]">
//           <section className="fade-up hidden lg:block">
//             <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-white/65 px-4 py-2 text-sm font-black text-[#3a2a1d] shadow-sm">
//               <Sparkles size={17} className="text-[#c89b5b]" />
//               Reset Password
//             </div>

//             <h1 className="max-w-3xl text-6xl font-black leading-tight tracking-tight text-[#10231f]">
//               Create a new secure password.
//             </h1>

//             <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5f6b64]">
//               Use the reset token from your email and set a new password to
//               recover access to your library dashboard.
//             </p>

//             <div className="mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
//               <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
//                   <KeyRound size={26} />
//                 </div>

//                 <h3 className="mt-5 text-2xl font-black">Secure Reset</h3>

//                 <p className="mt-2 text-sm leading-6 text-[#68756d]">
//                   Enter the token received in your email.
//                 </p>
//               </div>

//               <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c89b5b] text-white">
//                   <ShieldCheck size={26} />
//                 </div>

//                 <h3 className="mt-5 text-2xl font-black">New Access</h3>

//                 <p className="mt-2 text-sm leading-6 text-[#68756d]">
//                   Login again after your password is updated.
//                 </p>
//               </div>
//             </div>
//           </section>

//           <section className="fade-up mx-auto w-full max-w-xl rounded-[2.5rem] border border-[#10231f]/10 bg-white/70 p-7 shadow-2xl shadow-[#10231f]/10 backdrop-blur">
//             <div className="mb-7 flex items-center gap-4">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-xl shadow-[#10231f]/20">
//                 <KeyRound size={30} />
//               </div>

//               <div>
//                 <h2 className="text-3xl font-black text-[#10231f]">
//                   Reset Password
//                 </h2>

//                 <p className="mt-1 text-sm font-semibold text-[#68756d]">
//                   Set your new account password.
//                 </p>
//               </div>
//             </div>

//             {error && (
//               <div className="mb-5 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-600">
//                 <AlertCircle size={18} className="mt-0.5 shrink-0" />
//                 {error}
//               </div>
//             )}

//             {success && (
//               <div className="mb-5 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
//                 <CheckCircle size={18} className="mt-0.5 shrink-0" />
//                 {success}
//               </div>
//             )}

//             <form onSubmit={handleResetPassword}>
//               <div>
//                 <label className="mb-2 block text-sm font-black text-[#10231f]">
//                   Email Address
//                 </label>

//                 <div className="relative">
//                   <Mail
//                     size={20}
//                     className="absolute left-5 top-1/2 -translate-y-1/2 text-[#68756d]"
//                   />

//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="Enter your email"
//                     required
//                     className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-4 pl-14 pr-5 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//                   />
//                 </div>
//               </div>

//               <div className="mt-4">
//                 <label className="mb-2 block text-sm font-black text-[#10231f]">
//                   Reset Token
//                 </label>

//                 <div className="relative">
//                   <KeyRound
//                     size={20}
//                     className="absolute left-5 top-1/2 -translate-y-1/2 text-[#68756d]"
//                   />

//                   <input
//                     type="text"
//                     value={token}
//                     onChange={(e) => setToken(e.target.value)}
//                     placeholder="Enter reset token"
//                     required
//                     className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-4 pl-14 pr-5 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//                   />
//                 </div>
//               </div>

//               <div className="mt-4">
//                 <label className="mb-2 block text-sm font-black text-[#10231f]">
//                   New Password
//                 </label>

//                 <div className="relative">
//                   <Lock
//                     size={20}
//                     className="absolute left-5 top-1/2 -translate-y-1/2 text-[#68756d]"
//                   />

//                   <input
//                     type={showPasswords ? "text" : "password"}
//                     value={newPassword}
//                     onChange={(e) => setNewPassword(e.target.value)}
//                     placeholder="Enter new password"
//                     required
//                     className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-4 pl-14 pr-14 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPasswords((prev) => !prev)}
//                     className="absolute right-5 top-1/2 -translate-y-1/2 text-[#68756d] transition hover:text-[#10231f]"
//                   >
//                     {showPasswords ? <EyeOff size={20} /> : <Eye size={20} />}
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-4">
//                 <label className="mb-2 block text-sm font-black text-[#10231f]">
//                   Confirm Password
//                 </label>

//                 <div className="relative">
//                   <Lock
//                     size={20}
//                     className="absolute left-5 top-1/2 -translate-y-1/2 text-[#68756d]"
//                   />

//                   <input
//                     type={showPasswords ? "text" : "password"}
//                     value={confirmPassword}
//                     onChange={(e) => setConfirmPassword(e.target.value)}
//                     placeholder="Confirm new password"
//                     required
//                     className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-4 pl-14 pr-5 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
//                   />
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-5 py-4 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 <ShieldCheck size={18} />
//                 {loading ? "Resetting..." : "Reset Password"}
//               </button>
//             </form>

//             <div className="mt-6 text-center">
//               <Link
//                 href="/login"
//                 className="inline-flex items-center gap-2 text-sm font-black text-[#c89b5b] transition hover:text-[#10231f]"
//               >
//                 <ArrowLeft size={17} />
//                 Back to Login
//               </Link>
//             </div>
//           </section>
//         </div>
//       </section>
//     </main>
//   );
// }

"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import { accountService } from "@/services/account.service";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<ResetPasswordLoading />}>
      <ResetPasswordContent />
    </Suspense>
  );
}

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const emailFromUrl = searchParams.get("email") || "";
  const tokenFromUrl =
    searchParams.get("token") ||
    searchParams.get("code") ||
    searchParams.get("resetToken") ||
    "";

  const [email, setEmail] = useState(emailFromUrl);
  const [token, setToken] = useState(tokenFromUrl);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPasswords, setShowPasswords] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    if (!token.trim()) {
      setError("Reset token is required.");
      return;
    }

    if (!newPassword || !confirmPassword) {
      setError("Please fill all password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await accountService.resetPassword({
        email: email.trim(),
        token: token.trim(),
        newPassword,
        confirmPassword,
      });

      console.log("RESET PASSWORD RESPONSE:", response);

      if (response?.isSuccess === false) {
        setError(response.message || "Failed to reset password.");
        return;
      }

      setSuccess(response?.message || "Password reset successfully.");

      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (err: any) {
      console.log("RESET PASSWORD ERROR:", err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to reset password.";

      setError(
        typeof message === "string" ? message : "Failed to reset password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7efe2] pt-28 text-[#10231f]">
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

        .fade-up {
          animation: fadeUp 0.75s ease-out both;
        }

        .float-soft {
          animation: floatSoft 5s ease-in-out infinite;
        }
      `}</style>

      <section className="relative overflow-hidden px-6 py-12">
        <div className="absolute left-[-160px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
        <div className="absolute right-[-180px] top-24 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
        <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

        <div className="relative mx-auto grid min-h-[calc(100vh-170px)] max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
          <section className="fade-up hidden lg:block">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-white/60 px-4 py-2 text-sm font-black text-[#3a2a1d] shadow-sm">
              <Sparkles size={17} className="text-[#c89b5b]" />
              Secure Account Recovery
            </div>

            <h1 className="max-w-xl text-6xl font-black leading-tight tracking-tight text-[#10231f]">
              Reset your library account password.
            </h1>

            <p className="mt-6 max-w-xl text-lg font-medium leading-8 text-[#68756d]">
              Enter the reset token sent to your email and create a new secure
              password to access your dashboard again.
            </p>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-5">
              <InfoCard
                icon={<ShieldCheck size={25} />}
                title="Secure Reset"
                description="Reset your password using the token sent to your email."
              />

              <InfoCard
                icon={<KeyRound size={25} />}
                title="New Password"
                description="Choose a strong password and confirm it carefully."
              />
            </div>
          </section>

          <form
            onSubmit={handleResetPassword}
            className="fade-up mx-auto w-full max-w-xl rounded-[2.5rem] border border-[#10231f]/10 bg-white/65 p-7 shadow-2xl shadow-[#10231f]/10 backdrop-blur"
          >
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-xl shadow-[#10231f]/20">
                <BookOpen size={30} />
              </div>

              <div>
                <h2 className="text-4xl font-black text-[#10231f]">
                  Reset Password
                </h2>

                <p className="mt-1 text-sm font-semibold text-[#68756d]">
                  Create a new password for your account.
                </p>
              </div>
            </div>

            {error && (
              <div className="mb-5 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-600">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            {success && (
              <div className="mb-5 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
                <CheckCircle size={18} className="mt-0.5 shrink-0" />
                {success}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-black text-[#10231f]">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-4 pl-12 pr-4 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-black text-[#10231f]">
                Reset Token
              </label>

              <div className="relative">
                <KeyRound
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
                />

                <input
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="Paste token from email"
                  required
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-4 pl-12 pr-4 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-black text-[#10231f]">
                New Password
              </label>

              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
                />

                <input
                  type={showPasswords ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  required
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-4 pl-12 pr-12 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />

                <button
                  type="button"
                  onClick={() => setShowPasswords((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#68756d] transition hover:text-[#10231f]"
                >
                  {showPasswords ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-black text-[#10231f]">
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
                />

                <input
                  type={showPasswords ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-4 pl-12 pr-4 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-6 py-4 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/15 transition hover:-translate-y-0.5 hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Resetting..." : "Reset Password"}
              <ArrowRight size={18} />
            </button>

            <p className="mt-6 text-center text-sm font-semibold text-[#68756d]">
              Remember your password?{" "}
              <Link
                href="/login"
                className="font-black text-[#c89b5b] transition hover:text-[#10231f]"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

function ResetPasswordLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7efe2] px-6 text-[#10231f]">
      <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/70 p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 h-12 w-12 animate-pulse rounded-2xl bg-[#10231f]" />
        <p className="text-sm font-black text-[#68756d]">
          Loading reset password page...
        </p>
      </div>
    </main>
  );
}

function InfoCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/55 p-5 shadow-xl shadow-[#10231f]/5 backdrop-blur">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15">
        {icon}
      </div>

      <h3 className="text-xl font-black text-[#10231f]">{title}</h3>

      <p className="mt-2 text-sm font-medium leading-6 text-[#68756d]">
        {description}
      </p>
    </div>
  );
}