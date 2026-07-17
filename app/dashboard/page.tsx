"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  UsersRound,
  Layers,
  ArrowRight,
  Search,
  ShieldCheck,
  Sparkles,
  Library,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { bookService } from "@/services/book.service";
import { authorService } from "@/services/author.service";
import { categoryService } from "@/services/category.service";
import { Book } from "@/types/book";

export default function DashboardPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [booksCount, setBooksCount] = useState(0);
  const [authorsCount, setAuthorsCount] = useState(0);
  const [categoriesCount, setCategoriesCount] = useState(0);

  const [availableBooks, setAvailableBooks] = useState(0);
  const [borrowRecords, setBorrowRecords] = useState(0);

  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [booksData, authorsData, categoriesData] = await Promise.all([
        bookService.getAll(),
        authorService.getPaginated(1, 5),
        categoryService.getAll(),
      ]);

      setBooks(booksData || []);
      setBooksCount(booksData?.length || 0);
      setAuthorsCount(authorsData?.totalCount || 0);
      setCategoriesCount(categoriesData?.length || 0);

      const available = booksData.filter((book) => book.isAvailable).length;
      const totalBorrowRecords = booksData.reduce(
        (total, book) => total + (book.numberOfBorrowRecords || 0),
        0
      );

      setAvailableBooks(available);
      setBorrowRecords(totalBorrowRecords);
    } catch (err: any) {
      console.log("DASHBOARD ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole || "User");

    fetchDashboardData();
  }, []);

  const recentBooks = books.slice(0, 3);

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
            transform: translateY(-12px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        .fade-up {
          animation: fadeUp 0.8s ease-out both;
        }

        .float-soft {
          animation: floatSoft 5s ease-in-out infinite;
        }
      `}</style>

      <section className="relative overflow-hidden px-6 pb-16">
        <div className="absolute left-[-160px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
        <div className="absolute right-[-180px] top-28 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
        <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Hero */}
          <div className="fade-up grid items-center gap-8 rounded-[2.5rem] border border-[#10231f]/10 bg-white/55 p-6 shadow-2xl shadow-[#10231f]/10 backdrop-blur md:grid-cols-[1.1fr_0.9fr] md:p-8">
            <div className="p-2 md:p-4">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-[#f7efe2]/80 px-4 py-2 text-sm font-black text-[#3a2a1d]">
                <Sparkles size={17} className="text-[#c89b5b]" />
                Welcome back, {role || "User"}
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
                Your library dashboard is ready.
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5f6b64]">
                Track books, authors, categories, availability, and borrowing
                activity from one clean management interface.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/dashboard/authors"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#10231f] px-6 py-3.5 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d]"
                >
                  Explore Authors
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/dashboard/categories"
                  className="inline-flex items-center justify-center rounded-full border border-[#10231f]/10 bg-white/80 px-6 py-3.5 text-sm font-black text-[#10231f] transition hover:-translate-y-1 hover:bg-white"
                >
                  View Categories
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 top-8 z-10 hidden rounded-3xl bg-white/80 p-4 shadow-xl backdrop-blur md:block float-soft">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                    <Search size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-black">Quick Browse</p>
                    <p className="text-xs text-[#68756d]">Find records fast</p>
                  </div>
                </div>
              </div>

              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80"
                alt="Library interior"
                className="h-[340px] w-full rounded-[2rem] object-cover shadow-2xl shadow-[#10231f]/15"
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-8 rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
              {error}
            </div>
          )}

          {/* Stats */}
          <section className="mt-8 grid gap-5 md:grid-cols-3">
            <DashboardStatCard
              title="Books"
              value={loading ? "..." : booksCount}
              icon={<BookOpen size={26} />}
              description="Total books in the system"
              color="dark"
            />

            <DashboardStatCard
              title="Authors"
              value={loading ? "..." : authorsCount}
              icon={<UsersRound size={26} />}
              description="Registered library authors"
              color="gold"
            />

            <DashboardStatCard
              title="Categories"
              value={loading ? "..." : categoriesCount}
              icon={<Layers size={26} />}
              description="Available book categories"
              color="sage"
            />
          </section>

          {/* Secondary Stats + Recent Books */}
          <section className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <SmallMetricCard
                title="Available Books"
                value={loading ? "..." : availableBooks}
                icon={<CheckCircle size={23} />}
                tone="available"
              />

              <SmallMetricCard
                title="Borrow Records"
                value={loading ? "..." : borrowRecords}
                icon={<Clock size={23} />}
                tone="borrow"
              />
            </div>

            <div className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5 backdrop-blur">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-black text-[#10231f]">
                    Recent Books
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#68756d]">
                    A quick preview from the current books list.
                  </p>
                </div>

                <Link
                  href="/dashboard/books"
                  className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
                >
                  View All
                  <ArrowRight size={16} />
                </Link>
              </div>

              {loading ? (
                <div className="grid gap-3">
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                </div>
              ) : recentBooks.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-12 text-center">
                  <Library size={34} className="text-[#c89b5b]" />
                  <h3 className="mt-4 text-lg font-black">No books yet</h3>
                  <p className="mt-2 text-sm text-[#68756d]">
                    Books will appear here after the API returns data.
                  </p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {recentBooks.map((book) => (
                    <div
                      key={book.id}
                      className="group flex flex-col gap-4 rounded-3xl border border-[#10231f]/10 bg-[#f7efe2]/60 p-4 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15">
                          <BookOpen size={24} />
                        </div>

                        <div>
                          <h3 className="font-black text-[#10231f]">
                            {book.name}
                          </h3>
                          <p className="mt-1 text-sm text-[#68756d]">
                            {book.authorName} · {book.categoryName}
                          </p>
                        </div>
                      </div>

                      {book.isAvailable ? (
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">
                          <CheckCircle size={16} />
                          Available
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-700">
                          <AlertCircle size={16} />
                          Unavailable
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Quick Actions */}
          <section className="mt-8 grid gap-5 md:grid-cols-3">
            <QuickActionCard
              title="Manage Authors"
              description="Browse authors, search, paginate, and view related books."
              href="/dashboard/authors"
              image="https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80"
            />

            <QuickActionCard
              title="Explore Categories"
              description="View the current library categories and their book counts."
              href="/dashboard/categories"
              image="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80"
            />

            <QuickActionCard
              title="Books Library"
              description="Prepare for the full books module and borrowing workflow."
              href="/dashboard/books"
              image="https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80"
            />
          </section>
        </div>
      </section>
    </main>
  );
}

function DashboardStatCard({
  title,
  value,
  icon,
  description,
  color,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  description: string;
  color: "dark" | "gold" | "sage";
}) {
  const styles = {
    dark: "bg-[#10231f] text-[#f7efe2]",
    gold: "bg-[#c89b5b] text-white",
    sage: "bg-[#d8e3d5] text-[#10231f]",
  };

  return (
    <article className="fade-up rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-2 hover:bg-white">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#68756d]">
            {title}
          </p>

          <h2 className="mt-4 text-5xl font-black text-[#10231f]">{value}</h2>

          <p className="mt-3 text-sm font-medium text-[#68756d]">
            {description}
          </p>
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

function SmallMetricCard({
  title,
  value,
  icon,
  tone,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  tone: "available" | "borrow";
}) {
  const isAvailable = tone === "available";

  return (
    <article className="rounded-[2rem] border border-[#10231f]/10 bg-white/60 p-6 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-2 hover:bg-white">
      <div
        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${
          isAvailable
            ? "bg-emerald-50 text-emerald-700"
            : "bg-[#f7efe2] text-[#c89b5b]"
        }`}
      >
        {icon}
      </div>

      <p className="text-sm font-black uppercase tracking-[0.18em] text-[#68756d]">
        {title}
      </p>

      <h3 className="mt-3 text-4xl font-black text-[#10231f]">{value}</h3>
    </article>
  );
}

function QuickActionCard({
  title,
  description,
  href,
  image,
}: {
  title: string;
  description: string;
  href: string;
  image: string;
}) {
  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur transition hover:-translate-y-2 hover:bg-white"
    >
      <div className="h-44 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-black text-[#10231f]">{title}</h3>

        <p className="mt-3 leading-7 text-[#68756d]">{description}</p>

        <div className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#c89b5b]">
          Open page
          <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

function SkeletonRow() {
  return (
    <div className="animate-pulse rounded-3xl bg-[#f7efe2]/80 p-5">
      <div className="h-4 w-1/2 rounded-full bg-[#10231f]/10" />
      <div className="mt-3 h-3 w-1/3 rounded-full bg-[#10231f]/10" />
    </div>
  );
}