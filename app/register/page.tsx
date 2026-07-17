// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { authService } from "@/services/auth.service";
// import { BookOpen, Eye, EyeOff } from "lucide-react";

// export default function RegisterPage() {
//   const router = useRouter();

//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [showPassword, setShowPassword] = useState(false);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     setError("");
//     setSuccess("");

//     if (password !== confirmPassword) {
//       setError("Password and confirm password do not match.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const data = await authService.register({
//         fullName,
//         email,
//         password,
//         confirmPassword,
//       });

//       console.log("REGISTER RESPONSE:", data);

//       setSuccess("Account created successfully. Redirecting to login...");

//       setTimeout(() => {
//         router.push("/login");
//       }, 1200);
//     } catch (err: any) {
//       console.log("REGISTER ERROR:", err);

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         err?.response?.data ||
//         "Registration failed. Please check your data.";

//       setError(typeof message === "string" ? message : "Registration failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-[calc(100vh-80px)] bg-slate-950 px-4 py-10">
//       <div className="mx-auto grid min-h-[calc(100vh-140px)] max-w-6xl items-center gap-10 lg:grid-cols-2">
//         <section className="hidden text-white lg:block">
//           <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-600 shadow-lg shadow-blue-500/30">
//             <BookOpen size={34} />
//           </div>

//           <h1 className="max-w-xl text-5xl font-bold leading-tight">
//             Join the Library Management System
//           </h1>

//           <p className="mt-5 max-w-lg text-lg leading-8 text-slate-300">
//             Create your account to access the library dashboard, manage books,
//             authors, categories, and borrowing records.
//           </p>

//           <div className="mt-8 grid max-w-lg grid-cols-2 gap-4">
//             <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
//               <h3 className="text-2xl font-bold">Books</h3>
//               <p className="mt-2 text-sm text-slate-400">
//                 Manage and browse library books.
//               </p>
//             </div>

//             <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
//               <h3 className="text-2xl font-bold">Borrowing</h3>
//               <p className="mt-2 text-sm text-slate-400">
//                 Track borrowed and returned books.
//               </p>
//             </div>
//           </div>
//         </section>

//         <form
//           onSubmit={handleRegister}
//           className="mx-auto w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
//         >
//           <h2 className="text-3xl font-bold text-slate-900">
//             Create Account
//           </h2>

//           <p className="mt-2 text-sm text-slate-500">
//             Register to start using the library system.
//           </p>

//           {error && (
//             <div className="mt-6 rounded-xl bg-red-50 p-3 text-sm text-red-600">
//               {error}
//             </div>
//           )}

//           {success && (
//             <div className="mt-6 rounded-xl bg-green-50 p-3 text-sm text-green-600">
//               {success}
//             </div>
//           )}

//           <div className="mt-6">
//             <label className="mb-2 block text-sm font-medium text-slate-700">
//               Full Name
//             </label>

//             <input
//               type="text"
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
//               placeholder="Enter your full name"
//               required
//               className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
//             />
//           </div>

//           <div className="mt-4">
//             <label className="mb-2 block text-sm font-medium text-slate-700">
//               Email
//             </label>

//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               required
//               className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
//             />
//           </div>

//           <div className="mt-4">
//             <label className="mb-2 block text-sm font-medium text-slate-700">
//               Password
//             </label>

//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//                 required
//                 minLength={6}
//                 className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
//               >
//                 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//               </button>
//             </div>
//           </div>

//           <div className="mt-4">
//             <label className="mb-2 block text-sm font-medium text-slate-700">
//               Confirm Password
//             </label>

//             <input
//               type={showPassword ? "text" : "password"}
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               placeholder="Confirm your password"
//               required
//               minLength={6}
//               className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="mt-6 w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
//           >
//             {loading ? "Creating account..." : "Register"}
//           </button>

//           <p className="mt-6 text-center text-sm text-slate-500">
//             Already have an account?{" "}
//             <Link
//               href="/login"
//               className="font-semibold text-blue-600 hover:underline"
//             >
//               Login
//             </Link>
//           </p>
//         </form>
//       </div>
//     </main>
//   );
// }


"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  Eye,
  EyeOff,
  UserRound,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  Sparkles,
  Library,
  Clock,
} from "lucide-react";
import { authService } from "@/services/auth.service";

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Password and confirm password do not match.");
      return;
    }

    setLoading(true);

    try {
      const data = await authService.register({
        fullName,
        email,
        password,
        confirmPassword,
      });

      console.log("REGISTER RESPONSE:", data);

      setSuccess("Account created successfully. Redirecting to login...");

      setTimeout(() => {
        router.push("/login");
      }, 1200);
    } catch (err: any) {
      console.log("REGISTER ERROR:", err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Registration failed. Please check your data.";

      setError(typeof message === "string" ? message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7efe2] px-4 py-10 text-[#10231f]">
      <style jsx global>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(24px);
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
            transform: translateY(-12px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        @keyframes pulseGlow {
          0% {
            opacity: 0.45;
            transform: scale(1);
          }
          50% {
            opacity: 0.75;
            transform: scale(1.06);
          }
          100% {
            opacity: 0.45;
            transform: scale(1);
          }
        }

        .fade-up {
          animation: fadeUp 0.75s ease-out both;
        }

        .float-soft {
          animation: floatSoft 5s ease-in-out infinite;
        }

        .pulse-glow {
          animation: pulseGlow 6s ease-in-out infinite;
        }
      `}</style>

      <div className="absolute left-[-160px] top-[-120px] h-96 w-96 rounded-full bg-[#c89b5b]/30 blur-3xl pulse-glow" />
      <div className="absolute bottom-[-180px] right-[-160px] h-[420px] w-[420px] rounded-full bg-[#10231f]/20 blur-3xl pulse-glow" />
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d8e3d5]/60 blur-3xl" />

      <section className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1fr]">
        {/* <section className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-start gap-10 pt-10 lg:grid-cols-[0.95fr_1fr] lg:pt-12"> */}
        <section className="fade-up hidden lg:block">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-white/55 px-4 py-2 text-sm font-black text-[#3a2a1d] backdrop-blur">
            <Sparkles size={17} className="text-[#c89b5b]" />
            Create your library access
          </div>

          <h1 className="max-w-xl text-6xl font-black leading-tight tracking-tight text-[#10231f]">
            Join the Library Management System.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-[#5f6b64]">
            Register your account to browse books, manage borrowing activity,
            and access a warm premium dashboard experience.
          </p>

          <div className="mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/55 p-5 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-1 hover:bg-white">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                <Library size={23} />
              </div>

              <h3 className="text-xl font-black">Books</h3>
              <p className="mt-2 text-sm leading-6 text-[#68756d]">
                Browse and organize the library books collection.
              </p>
            </div>

            <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/55 p-5 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-1 hover:bg-white">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c89b5b] text-white">
                <Clock size={23} />
              </div>

              <h3 className="text-xl font-black">Borrowing</h3>
              <p className="mt-2 text-sm leading-6 text-[#68756d]">
                Track borrowed, returned, and overdue books smoothly.
              </p>
            </div>
          </div>
        </section>

        <form
          onSubmit={handleRegister}
          // className="fade-up mx-auto w-full max-w-md rounded-[2.5rem] border border-[#10231f]/10 bg-white/65 p-7 shadow-2xl shadow-[#10231f]/15 backdrop-blur md:p-8"
        className="fade-up mx-auto mt-16 w-full max-w-md rounded-[2.5rem] border border-[#10231f]/10 bg-white/65 p-7 shadow-2xl shadow-[#10231f]/15 backdrop-blur md:p-8 lg:mt-24"
        >
          <div className="mb-7 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-[#10231f] text-[#f7efe2] shadow-xl shadow-[#10231f]/20">
              <BookOpen size={32} />
            </div>

            <div>
              <h1 className="text-3xl font-black text-[#10231f]">
                Create Account
              </h1>
              <p className="mt-1 text-sm font-medium text-[#68756d]">
                Register to start using the system
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm font-semibold text-red-600">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
              <CheckCircle size={18} className="mt-0.5 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-black text-[#10231f]">
              Full Name
            </label>

            <div className="relative">
              <UserRound
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
              />

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                required
                className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3.5 pl-11 pr-4 text-[#10231f] outline-none transition placeholder:text-[#68756d]/70 focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-black text-[#10231f]">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3.5 pl-11 pr-4 text-[#10231f] outline-none transition placeholder:text-[#68756d]/70 focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-black text-[#10231f]">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
              />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                minLength={6}
                className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3.5 pl-11 pr-12 text-[#10231f] outline-none transition placeholder:text-[#68756d]/70 focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#68756d] transition hover:text-[#10231f]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-black text-[#10231f]">
              Confirm Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
              />

              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
                minLength={6}
                className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3.5 pl-11 pr-4 text-[#10231f] outline-none transition placeholder:text-[#68756d]/70 focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-5 py-3.5 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Register"}
            {!loading && <ArrowRight size={18} />}
          </button>

          <p className="mt-6 text-center text-sm font-medium text-[#68756d]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-black text-[#c89b5b] transition hover:text-[#10231f]"
            >
              Login
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}