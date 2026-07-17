"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  ClipboardList,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";

import { borrowBookService } from "@/services/borrowBook.service";
import { BorrowBook } from "@/types/borrowBook";

export default function MyBorrowsPage() {
  const [records, setRecords] = useState<BorrowBook[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const formatDate = (date: string | null) => {
    if (!date) return "Not returned yet";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const isOverdue = (record: BorrowBook) => {
    if (record.isReturned) return false;

    const due = new Date(record.dueDate);
    const now = new Date();

    return due < now;
  };

  const fetchMyBorrows = async () => {
    try {
      setLoading(true);
      setError("");

      const userId = localStorage.getItem("userId");

      if (!userId) {
        setError("User ID was not found. Please login again.");
        return;
      }

      const data = await borrowBookService.getByUserId(userId);

      console.log("MY BORROWS RESPONSE:", data);

      setRecords(data || []);
    } catch (err: any) {
      console.log("MY BORROWS ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Failed to load your borrow records.";

      setError(
        typeof message === "string"
          ? message
          : "Failed to load your borrow records."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBorrows();
  }, []);

  const filteredRecords = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return records;

    return records.filter((record) => {
      return (
        record.bookName?.toLowerCase().includes(term) ||
        String(record.id).includes(term)
      );
    });
  }, [records, searchTerm]);

  const activeCount = records.filter((record) => !record.isReturned).length;
  const returnedCount = records.filter((record) => record.isReturned).length;
  const overdueCount = records.filter((record) => isOverdue(record)).length;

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

        .fade-up {
          animation: fadeUp 0.75s ease-out both;
        }
      `}</style>

      <section className="relative overflow-hidden px-6 pb-16">
        <div className="absolute left-[-160px] top-10 h-96 w-96 rounded-full bg-[#c89b5b]/25 blur-3xl" />
        <div className="absolute right-[-180px] top-24 h-[420px] w-[420px] rounded-full bg-[#10231f]/15 blur-3xl" />
        <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#d8e3d5]/80 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <section className="fade-up rounded-[2.5rem] border border-[#10231f]/10 bg-white/55 p-7 shadow-2xl shadow-[#10231f]/10 backdrop-blur md:p-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-[#f7efe2]/80 px-4 py-2 text-sm font-black text-[#3a2a1d]">
                  <Sparkles size={17} className="text-[#c89b5b]" />
                  My Borrow Records
                </div>

                <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
                  Track your borrowed books.
                </h1>

                <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5f6b64]">
                  View your current, returned, and overdue borrow records in one
                  clean place.
                </p>
              </div>

              <Link
                href="/dashboard"
                className="group inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#10231f] px-6 py-3.5 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d]"
              >
                Back to Dashboard
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-4">
            <StatCard
              title="Total Borrows"
              value={loading ? "..." : records.length}
              icon={<ClipboardList size={25} />}
              color="dark"
            />

            <StatCard
              title="Active"
              value={loading ? "..." : activeCount}
              icon={<Clock size={25} />}
              color="gold"
            />

            <StatCard
              title="Returned"
              value={loading ? "..." : returnedCount}
              icon={<CheckCircle size={25} />}
              color="sage"
            />

            <StatCard
              title="Overdue"
              value={loading ? "..." : overdueCount}
              icon={<AlertCircle size={25} />}
              color="light"
            />
          </section>

          <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
            <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#10231f]">
                  My Borrow List
                </h2>

                <p className="mt-1 text-sm font-medium text-[#68756d]">
                  Showing borrow records connected to your account.
                </p>
              </div>

              <div className="relative w-full md:w-96">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
                />

                <input
                  type="text"
                  placeholder="Search my borrows..."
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

            {error && (
              <div className="p-6">
                <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
                  {error}
                </div>
              </div>
            )}

            {!loading && !error && (
              <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredRecords.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-14 text-center">
                    <BookOpen size={38} className="text-[#c89b5b]" />

                    <h3 className="mt-4 text-xl font-black">
                      No borrow records found
                    </h3>

                    <p className="mt-2 text-sm text-[#68756d]">
                      You have no matching borrow records yet.
                    </p>
                  </div>
                ) : (
                  filteredRecords.map((record) => (
                    <BorrowRecordCard
                      key={record.id}
                      record={record}
                      formatDate={formatDate}
                      isOverdue={isOverdue(record)}
                    />
                  ))
                )}
              </div>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}

function BorrowRecordCard({
  record,
  formatDate,
  isOverdue,
}: {
  record: BorrowBook;
  formatDate: (date: string | null) => string;
  isOverdue: boolean;
}) {
  return (
    <article className="group rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/65 p-6 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-[#10231f]/10">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition group-hover:bg-[#c89b5b]">
          <ClipboardList size={25} />
        </div>

        {record.isReturned ? (
          <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">
            Returned
          </span>
        ) : isOverdue ? (
          <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600">
            Overdue
          </span>
        ) : (
          <span className="rounded-full bg-[#c89b5b]/15 px-4 py-2 text-sm font-black text-[#8b642d]">
            Active
          </span>
        )}
      </div>

      <div className="mb-4 inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-black text-[#68756d]">
        Borrow ID #{record.id}
      </div>

      <h3 className="text-2xl font-black text-[#10231f]">
        {record.bookName || "Unknown Book"}
      </h3>

      <div className="mt-5 grid gap-3 text-sm font-medium text-[#68756d]">
        <div className="flex items-center gap-2">
          <Calendar size={17} className="text-[#c89b5b]" />
          <span>Borrowed: {formatDate(record.borrowedDate)}</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock size={17} className="text-[#c89b5b]" />
          <span>Due: {formatDate(record.dueDate)}</span>
        </div>

        <div className="flex items-center gap-2">
          <CheckCircle size={17} className="text-[#c89b5b]" />
          <span>Returned: {formatDate(record.returnedDate)}</span>
        </div>
      </div>

      <div className="mt-6">
        {record.isReturned ? (
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">
            <CheckCircle size={16} />
            Completed
          </div>
        ) : isOverdue ? (
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600">
            <XCircle size={16} />
            Needs return
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2]">
            <Clock size={16} />
            Borrowing active
          </div>
        )}
      </div>
    </article>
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
  color: "dark" | "gold" | "sage" | "light";
}) {
  const styles = {
    dark: "bg-[#10231f] text-[#f7efe2]",
    gold: "bg-[#c89b5b] text-white",
    sage: "bg-[#d8e3d5] text-[#10231f]",
    light: "bg-white text-[#10231f]",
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
  return <div className="h-72 animate-pulse rounded-[2rem] bg-[#f7efe2]" />;
}