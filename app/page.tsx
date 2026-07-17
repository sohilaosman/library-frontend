"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Library,
  Search,
  ShieldCheck,
  UsersRound,
  Sparkles,
  BookMarked,
  Layers,
  Clock,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden pt-28 bg-[#f7efe2] text-[#10231f]">
      <style jsx global>{`
        @keyframes floatSlow {
          0% {
            transform: translateY(0px) rotate(-2deg);
          }
          50% {
            transform: translateY(-18px) rotate(2deg);
          }
          100% {
            transform: translateY(0px) rotate(-2deg);
          }
        }

        @keyframes floatFast {
          0% {
            transform: translateY(0px) rotate(3deg);
          }
          50% {
            transform: translateY(-24px) rotate(-2deg);
          }
          100% {
            transform: translateY(0px) rotate(3deg);
          }
        }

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

        @keyframes shine {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(120%);
          }
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }

        .animate-float-fast {
          animation: floatFast 4.5s ease-in-out infinite;
        }

        .animate-fade-up {
          animation: fadeUp 0.9s ease-out both;
        }

        .animate-fade-up-delay {
          animation: fadeUp 1s ease-out 0.2s both;
        }

        .animate-fade-up-delay-2 {
          animation: fadeUp 1s ease-out 0.4s both;
        }

        .marquee-track {
          animation: marquee 22s linear infinite;
        }

        .shine-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            110deg,
            transparent 20%,
            rgba(255, 255, 255, 0.35) 45%,
            transparent 70%
          );
          transform: translateX(-120%);
          animation: shine 4s ease-in-out infinite;
        }
      `}</style>

      {/* Hero Section */}
      {/* <section className="relative px-6 py-16 md:py-24"> */}
<section className="relative px-6 pb-16 pt-6 md:pb-20 md:pt-8">
      <div className="absolute left-[-180px] top-[-180px] h-[420px] w-[420px] rounded-full bg-[#c89b5b]/30 blur-3xl" />
        <div className="absolute right-[-220px] top-20 h-[520px] w-[520px] rounded-full bg-[#183d3d]/25 blur-3xl" />
        <div className="absolute bottom-[-220px] left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/40 bg-white/60 px-5 py-2 text-sm font-bold text-[#3a2a1d] shadow-sm backdrop-blur">
              <Sparkles size={17} className="text-[#c89b5b]" />
              Digital Library Experience
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight text-[#10231f] md:text-7xl">
              Discover, manage, and borrow books with a smarter library system.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-9 text-[#4f5d55]">
              A modern library platform for browsing books, viewing authors,
              organizing categories, checking availability, and managing library
              workflows through a clean role-based dashboard.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/dashboard"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#10231f] px-8 py-4 text-base font-black text-[#f7efe2] shadow-2xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d]"
              >
                Open Dashboard
                <ArrowRight
                  size={20}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-full border border-[#10231f]/15 bg-white/70 px-8 py-4 text-base font-black text-[#10231f] shadow-sm backdrop-blur transition hover:-translate-y-1 hover:bg-white"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-full border border-[#c89b5b]/50 bg-[#c89b5b] px-8 py-4 text-base font-black text-white shadow-xl shadow-[#c89b5b]/25 transition hover:-translate-y-1 hover:bg-[#b88746]"
              >
                Register
              </Link>
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4">
              <StatCard number="Books" label="Browse collection" />
              <StatCard number="Authors" label="Explore writers" />
              <StatCard number="Borrow" label="Track activity" />
            </div>
          </div>

          {/* Right Book Visual */}
          <div className="relative animate-fade-up-delay">
            <div className="absolute -left-8 top-14 z-20 hidden rounded-3xl bg-white/80 p-4 shadow-2xl backdrop-blur md:block animate-float-fast">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#183d3d] text-white">
                  <Search size={22} />
                </div>
                <div>
                  <p className="text-sm font-black text-[#10231f]">
                    Fast Search
                  </p>
                  <p className="text-xs text-[#68756d]">Find books quickly</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-6 bottom-20 z-20 hidden rounded-3xl bg-white/80 p-4 shadow-2xl backdrop-blur md:block animate-float-slow">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c89b5b] text-white">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <p className="text-sm font-black text-[#10231f]">
                    Protected
                  </p>
                  <p className="text-xs text-[#68756d]">Role based access</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-[2.2rem] border border-white/70 bg-white/55 p-4 shadow-2xl shadow-[#3a2a1d]/15 backdrop-blur">
              <div className="relative overflow-hidden rounded-[1.8rem] bg-[#10231f] p-5">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-[#c89b5b]/20" />

                <div className="relative grid gap-4">
                  <div className="grid grid-cols-[1fr_0.75fr] gap-4">
                    <img
                      src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80"
                      alt="Library books"
                      className="h-[360px] w-full rounded-[1.5rem] object-cover shadow-xl"
                    />

                    <div className="grid gap-4">
                      <img
                        src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=80"
                        alt="Bookshelf"
                        className="h-[172px] w-full rounded-[1.5rem] object-cover shadow-xl"
                      />

                      <div className="relative overflow-hidden rounded-[1.5rem] bg-[#f7efe2] p-5 text-[#10231f] shadow-xl shine-card">
                        <BookOpen size={30} className="text-[#c89b5b]" />
                        <p className="mt-5 text-3xl font-black">Library</p>
                        <p className="mt-1 text-sm text-[#647068]">
                          Smart digital system
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[1.5rem] bg-white/10 p-4 ring-1 ring-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-white/60">Current Book</p>
                        <h3 className="mt-1 text-xl font-black text-white">
                          Foundation
                        </h3>
                      </div>

                      <span className="rounded-full bg-emerald-400/15 px-4 py-2 text-sm font-black text-emerald-200">
                        Available
                      </span>
                    </div>

                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[72%] rounded-full bg-[#c89b5b]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Moving Library Tags */}
      <section className="border-y border-[#10231f]/10 bg-[#10231f] py-5 text-[#f7efe2]">
        <div className="flex overflow-hidden">
          <div className="marquee-track flex min-w-full gap-8 whitespace-nowrap">
            <MarqueeItem text="Books Management" />
            <MarqueeItem text="Authors Directory" />
            <MarqueeItem text="Categories" />
            <MarqueeItem text="Borrow Records" />
            <MarqueeItem text="Availability Tracking" />
            <MarqueeItem text="Secure Dashboard" />
            <MarqueeItem text="Books Management" />
            <MarqueeItem text="Authors Directory" />
            <MarqueeItem text="Categories" />
            <MarqueeItem text="Borrow Records" />
            <MarqueeItem text="Availability Tracking" />
            <MarqueeItem text="Secure Dashboard" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center animate-fade-up-delay-2">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#c89b5b]">
              System Features
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-[#10231f] md:text-5xl">
              Built for a clean and useful library workflow.
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#5f6b64]">
              Every page is designed to make browsing and management easier,
              while admin-only actions stay protected until admin permission is
              available.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard
              icon={<BookOpen size={28} />}
              title="Books Collection"
              description="Browse books, view availability, publication year, category, author, and file links."
            />

            <FeatureCard
              icon={<UsersRound size={28} />}
              title="Authors Directory"
              description="View authors with pagination, search by name, and display related books instantly."
            />

            <FeatureCard
              icon={<Layers size={28} />}
              title="Organized Categories"
              description="Keep books grouped by category with clear counters and clean browsing experience."
            />
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2.5rem] bg-[#10231f] p-6 shadow-2xl shadow-[#10231f]/20 md:grid-cols-2 md:p-10">
          <div className="overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1100&q=80"
              alt="Library interior"
              className="h-[430px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div className="p-2 text-[#f7efe2] md:p-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-[#f7efe2] ring-1 ring-white/10">
              <Clock size={17} className="text-[#c89b5b]" />
              Faster library operations
            </div>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              A dashboard that feels organized before it even starts.
            </h2>

            <p className="mt-6 text-lg leading-9 text-white/70">
              From authors to books and categories, the system keeps the main
              library data easy to find, easy to read, and ready for future
              admin operations.
            </p>

            <Link
              href="/dashboard/authors"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#c89b5b] px-7 py-4 font-black text-white shadow-xl shadow-[#c89b5b]/20 transition hover:-translate-y-1 hover:bg-[#b88746]"
            >
              Explore Authors
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="rounded-3xl border border-white/70 bg-white/60 p-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:bg-white">
      <p className="text-2xl font-black text-[#10231f]">{number}</p>
      <p className="mt-1 text-sm text-[#647068]">{label}</p>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 p-8 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-2xl hover:shadow-[#10231f]/10">
      <div className="absolute right-[-30px] top-[-30px] h-28 w-28 rounded-full bg-[#c89b5b]/15 transition group-hover:scale-150" />

      <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition group-hover:bg-[#c89b5b]">
        {icon}
      </div>

      <h3 className="relative text-2xl font-black text-[#10231f]">{title}</h3>

      <p className="relative mt-4 leading-8 text-[#5f6b64]">{description}</p>
    </article>
  );
}

function MarqueeItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.18em]">
      <BookMarked size={18} className="text-[#c89b5b]" />
      {text}
    </div>
  );
}