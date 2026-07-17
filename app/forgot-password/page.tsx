"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle,
  Mail,
  Send,
  AlertCircle,
  BookOpen,
  Sparkles,
} from "lucide-react";

import { accountService } from "@/services/account.service";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleForgetPassword = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await accountService.forgetPassword({
        email,
      });

      console.log("FORGET PASSWORD RESPONSE:", response);

      setSuccess(
        response?.message ||
          "Password reset link has been sent to your email."
      );

      setEmail("");
    } catch (err: any) {
      console.log("FORGET PASSWORD ERROR:", err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to send reset link. Please try again.";

      setError(
        typeof message === "string"
          ? message
          : "Failed to send reset link. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7efe2] pt-32 text-[#10231f]">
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

      <section className="relative px-6 pb-16">
        <div className="absolute left-[-180px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
        <div className="absolute right-[-180px] top-24 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
        <div className="absolute bottom-[-240px] left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

        <div className="relative mx-auto grid min-h-[calc(100vh-160px)] max-w-6xl items-center gap-8 lg:grid-cols-[1fr_0.9fr]">
          <section className="fade-up hidden lg:block">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-white/65 px-4 py-2 text-sm font-black text-[#3a2a1d] shadow-sm">
              <Sparkles size={17} className="text-[#c89b5b]" />
              Password Recovery
            </div>

            <h1 className="max-w-3xl text-6xl font-black leading-tight tracking-tight text-[#10231f]">
              Recover access to your library account.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5f6b64]">
              Enter your registered email address and we will send you a reset
              link to create a new password.
            </p>

            <div className="mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                  <Mail size={26} />
                </div>

                <h3 className="mt-5 text-2xl font-black">Email Link</h3>

                <p className="mt-2 text-sm leading-6 text-[#68756d]">
                  Reset instructions will be sent to your inbox.
                </p>
              </div>

              <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c89b5b] text-white">
                  <BookOpen size={26} />
                </div>

                <h3 className="mt-5 text-2xl font-black">Secure Access</h3>

                <p className="mt-2 text-sm leading-6 text-[#68756d]">
                  Return safely to your library dashboard.
                </p>
              </div>
            </div>
          </section>

          <section className="fade-up mx-auto w-full max-w-xl rounded-[2.5rem] border border-[#10231f]/10 bg-white/70 p-7 shadow-2xl shadow-[#10231f]/10 backdrop-blur">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-xl shadow-[#10231f]/20">
                <Mail size={30} />
              </div>

              <div>
                <h2 className="text-3xl font-black text-[#10231f]">
                  Forgot Password
                </h2>

                <p className="mt-1 text-sm font-semibold text-[#68756d]">
                  Enter your email to receive reset instructions.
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

            <form onSubmit={handleForgetPassword}>
              <label className="mb-2 block text-sm font-black text-[#10231f]">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={20}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-[#68756d]"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  required
                  className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-4 pl-14 pr-5 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#10231f] px-5 py-4 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={18} />
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-sm font-black text-[#c89b5b] transition hover:text-[#10231f]"
              >
                <ArrowLeft size={17} />
                Back to Login
              </Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}