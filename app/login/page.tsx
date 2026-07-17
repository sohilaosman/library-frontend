// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { authService } from "@/services/auth.service";

// export default function LoginPage() {
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     setError("");
//     setLoading(true);

//     try {
//       const data = await authService.login({
//         email,
//         password,
//       });

//       console.log("LOGIN RESPONSE:", data);

//     //   const token = data.token || data.accessToken;

//     //   if (!token) {
//     //     setError("Login succeeded but no token was returned. Check response structure.");
//     //     return;
//     //   }

//     //   localStorage.setItem("token", token);

//     //   if (data.refreshToken) {
//     //     localStorage.setItem("refreshToken", data.refreshToken);
//     //   }
// localStorage.setItem("accessToken", data.accessToken);
// localStorage.setItem("refreshToken", data.refreshToken);
// localStorage.setItem("role", data.role);
// window.dispatchEvent(new Event("authChanged"));
// localStorage.setItem("userId", data.userId);
// localStorage.setItem("expiration", data.expiration);
// localStorage.setItem("refreshTokenExpiration", data.refreshTokenExpiration);
// window.dispatchEvent(new Event("authChange"));
// router.push("/dashboard");
//       router.push("/dashboard");
//     } catch (err: any) {
//       console.log("LOGIN ERROR:", err);

//       const message =
//         err?.response?.data?.message ||
//         err?.response?.data?.title ||
//         "Invalid email or password";

//       setError(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
//       <form
//         onSubmit={handleLogin}
//         className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl"
//       >
//         <h1 className="text-3xl font-bold text-slate-900 mb-2">
//           Login
//         </h1>

//         <p className="text-slate-500 mb-6">
//           Sign in to Library Management System
//         </p>

//         {error && (
//           <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
//             {error}
//           </div>
//         )}

//         <div className="mb-4">
//           <label className="mb-2 block text-sm font-medium text-slate-700">
//             Email
//           </label>

//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//             className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//           />
//         </div>

//         <div className="mb-6">
//           <label className="mb-2 block text-sm font-medium text-slate-700">
//             Password
//           </label>

//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//             className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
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
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  Sparkles,
  Library,
  ShieldCheck,
} from "lucide-react";
import { authService } from "@/services/auth.service";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await authService.login({
        email,
        password,
      });

      console.log("LOGIN RESPONSE:", data);

      if (!data?.accessToken) {
        setError("Login succeeded but no access token was returned.");
        return;
      }

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.userId);
      localStorage.setItem("expiration", data.expiration);
      localStorage.setItem(
        "refreshTokenExpiration",
        data.refreshTokenExpiration
      );

      window.dispatchEvent(new Event("authChanged"));

      router.push("/dashboard");
    } catch (err: any) {
      console.log("LOGIN ERROR:", err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Invalid email or password";

      setError(typeof message === "string" ? message : "Invalid login data.");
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

      <section className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
      {/* <section className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-center gap-10 pt-12 lg:grid-cols-[1fr_0.9fr] lg:pt-20">   */}
      <div className="fade-up hidden lg:block">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-white/55 px-4 py-2 text-sm font-black text-[#3a2a1d] backdrop-blur">
            <Sparkles size={17} className="text-[#c89b5b]" />
            Library Management Dashboard
          </div>

          <h1 className="max-w-xl text-6xl font-black leading-tight tracking-tight text-[#10231f]">
            Welcome back to your digital library.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-[#5f6b64]">
            Sign in to manage books, authors, categories, borrow records, and
            keep the library organized with a premium dashboard experience.
          </p>

          <div className="mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/55 p-5 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-1 hover:bg-white">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                <Library size={23} />
              </div>

              <h3 className="text-xl font-black">Smart Library</h3>
              <p className="mt-2 text-sm leading-6 text-[#68756d]">
                Browse and organize books with a clean management system.
              </p>
            </div>

            <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/55 p-5 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-1 hover:bg-white">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c89b5b] text-white">
                <ShieldCheck size={23} />
              </div>

              <h3 className="text-xl font-black">Secure Access</h3>
              <p className="mt-2 text-sm leading-6 text-[#68756d]">
                Login safely and access your dashboard based on your role.
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleLogin}
         className="fade-up mx-auto mt-10 w-full max-w-md rounded-[2.5rem] border border-[#10231f]/10 bg-white/65 p-7 shadow-2xl shadow-[#10231f]/15 backdrop-blur md:p-8 lg:mt-20"

          // className="fade-up mx-auto w-full max-w-md rounded-[2.5rem] border border-[#10231f]/10 bg-white/65 p-7 shadow-2xl shadow-[#10231f]/15 backdrop-blur md:p-8"
        >
          <div className="mb-7 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-[#10231f] text-[#f7efe2] shadow-xl shadow-[#10231f]/20">
              <BookOpen size={32} />
            </div>

            <div>
              <h1 className="text-3xl font-black text-[#10231f]">Login</h1>
              <p className="mt-1 text-sm font-medium text-[#68756d]">
                Sign in to Library System
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm font-semibold text-red-600">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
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
                    <div className="mt-4 text-right">
            <Link
              href="/forgot-password"
              className="text-sm font-black text-[#c89b5b] transition hover:text-[#10231f]"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-5 py-3.5 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
            {!loading && <ArrowRight size={18} />}
          </button>

          <p className="mt-6 text-center text-sm font-medium text-[#68756d]">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-black text-[#c89b5b] transition hover:text-[#10231f]"
            >
              Create account
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}