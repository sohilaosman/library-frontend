"use client";
// for Admin

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  ClipboardList,
  Eye,
  Search,
  Sparkles,
  UserRound,
  XCircle,
  AlertCircle,
} from "lucide-react";

import { borrowBookService } from "@/services/borrowBook.service";
import { BorrowBook } from "@/types/borrowBook";

export default function BorrowBooksPage() {
  const [role, setRole] = useState("");
  const isAdmin = role === "Admin";

  const [records, setRecords] = useState<BorrowBook[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // renew states
  const [renewRecord, setRenewRecord] = useState<BorrowBook | null>(null);
const [newDueDate, setNewDueDate] = useState("");
const [renewingId, setRenewingId] = useState<number | null>(null);
const [renewError, setRenewError] = useState("");
  const [renewSuccess, setRenewSuccess] = useState("");
  


  const [selectedRecord, setSelectedRecord] = useState<BorrowBook | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
    const [detailsError, setDetailsError] = useState("");
    // const [viewMode, setViewMode] = useState<"all" | "overdue">("all");
const [viewMode, setViewMode] = useState<"all" | "overdue" | "returned">(
  "all"
);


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

  const fetchBorrowRecords = async (
    currentPage: number = pageNumber,
    currentPageSize: number = pageSize
  ) => {
    try {
      setLoading(true);
      setError("");

      const data = await borrowBookService.getPaginated(
        currentPage,
        currentPageSize
      );

      console.log("PAGINATED BORROW RECORDS RESPONSE:", data);

      setRecords(data.items || []);
      setTotalCount(data.totalCount || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err: any) {
      console.log("BORROW RECORDS PAGINATION ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      if (err?.response?.status === 403) {
        setError("Only admin users can view borrow records.");
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Failed to load borrow records.";

      setError(
        typeof message === "string"
          ? message
          : "Failed to load borrow records."
      );
    } finally {
      setLoading(false);
    }
    };
    

    const handleShowOverdue = async () => {
  try {
    setLoading(true);
    setError("");
    setSearchTerm("");
    setViewMode("overdue");

    const data = await borrowBookService.getOverdue();

    console.log("OVERDUE BORROW RECORDS RESPONSE:", data);

    setRecords(data || []);
    setTotalCount(data?.length || 0);
    setTotalPages(1);
    setPageNumber(1);
  } catch (err: any) {
    console.log("OVERDUE BORROW RECORDS ERROR:", err);

    if (err?.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (err?.response?.status === 403) {
      setError("Only admin users can view overdue borrow records.");
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      "Failed to load overdue borrow records.";

    setError(
      typeof message === "string"
        ? message
        : "Failed to load overdue borrow records."
    );
  } finally {
    setLoading(false);
  }
    };


    const handleShowReturned = async () => {
  try {
    setLoading(true);
    setError("");
    setSearchTerm("");
    setViewMode("returned");

    const data = await borrowBookService.getReturned();

    console.log("RETURNED BORROW RECORDS RESPONSE:", data);

    setRecords(data || []);
    setTotalCount(data?.length || 0);
    setTotalPages(1);
    setPageNumber(1);
  } catch (err: any) {
    console.log("RETURNED BORROW RECORDS ERROR:", err);

    if (err?.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (err?.response?.status === 403) {
      setError("Only admin users can view returned borrow records.");
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      "Failed to load returned borrow records.";

    setError(
      typeof message === "string"
        ? message
        : "Failed to load returned borrow records."
    );
  } finally {
    setLoading(false);
  }
};
    
//     const handleShowAllRecords = async () => {
//   setViewMode("all");
//   setSearchTerm("");
//   await fetchBorrowRecords(pageNumber, pageSize);
// };
const handleShowAllRecords = async () => {
  setViewMode("all");
  setSearchTerm("");
  setPageNumber(1);
  await fetchBorrowRecords(1, pageSize);
};

  const handleViewDetails = async (id: number) => {
    try {
      setDetailsLoading(true);
      setDetailsError("");
      setSelectedRecord(null);

      const data = await borrowBookService.getById(id);

      console.log("BORROW RECORD DETAILS RESPONSE:", data);

      setSelectedRecord(data);
    } catch (err: any) {
      console.log("BORROW RECORD DETAILS ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      if (err?.response?.status === 403) {
        setDetailsError("Only admin users can view this borrow record.");
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Failed to load borrow record details.";

      setDetailsError(
        typeof message === "string"
          ? message
          : "Failed to load borrow record details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeDetailsModal = () => {
    setSelectedRecord(null);
    setDetailsError("");
    setDetailsLoading(false);
  };

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole || "");
  }, []);

//   useEffect(() => {
//     fetchBorrowRecords(pageNumber, pageSize);
//   }, [pageNumber, pageSize]);

useEffect(() => {
  if (viewMode === "all") {
    fetchBorrowRecords(pageNumber, pageSize);
  }
}, [pageNumber, pageSize, viewMode]);

    
  const filteredRecords = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return records;

    return records.filter((record) => {
      return (
        record.bookName?.toLowerCase().includes(term) ||
        record.userFullName?.toLowerCase().includes(term) ||
        record.userId?.toLowerCase().includes(term) ||
        String(record.id).includes(term)
      );
    });
  }, [records, searchTerm]);

  const returnedCount = records.filter((record) => record.isReturned).length;
  const activeCount = records.filter((record) => !record.isReturned).length;
  const overdueCount = records.filter((record) => isOverdue(record)).length;



  const formatDateForInput = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toISOString().split("T")[0];
};

const addDaysToDate = (date: string, days: number) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    const today = new Date();
    today.setDate(today.getDate() + days);
    return today.toISOString().split("T")[0];
  }

  parsedDate.setDate(parsedDate.getDate() + days);
  return parsedDate.toISOString().split("T")[0];
};

const openRenewModal = (record: BorrowBook) => {
  setRenewRecord(record);
  setRenewError("");
  setRenewSuccess("");
  setNewDueDate(addDaysToDate(record.dueDate, 14));
};

const closeRenewModal = () => {
  setRenewRecord(null);
  setNewDueDate("");
  setRenewError("");
  setRenewSuccess("");
  setRenewingId(null);
};


// renew book fuction
const handleRenewSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!renewRecord) return;

  if (!newDueDate) {
    setRenewError("Please select a new due date.");
    return;
  }

  try {
    setRenewingId(renewRecord.id);
    setRenewError("");
    setRenewSuccess("");

    const isoNewDueDate = new Date(`${newDueDate}T23:59:59`).toISOString();

    const response = await borrowBookService.renew(renewRecord.id, {
      borrowId: renewRecord.id,
      newDueDate: isoNewDueDate,
    });

    console.log("RENEW BORROW RESPONSE:", response);

    setRenewSuccess(response?.message || "Borrow record renewed successfully.");

    setTimeout(async () => {
      closeRenewModal();

      if (viewMode === "all") {
        await fetchBorrowRecords(pageNumber, pageSize);
      }

      if (viewMode === "overdue") {
        await handleShowOverdue();
      }

      if (viewMode === "returned") {
        await handleShowReturned();
      }
    }, 1200);
  } catch (err: any) {
    console.log("RENEW BORROW ERROR:", err);

    if (err?.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (err?.response?.status === 403) {
      setRenewError("Only admin users can renew borrow records.");
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      err?.response?.data ||
      "Failed to renew borrow record.";

    setRenewError(
      typeof message === "string" ? message : "Failed to renew borrow record."
    );
  } finally {
    setRenewingId(null);
  }
};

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

        .fade-up {
          animation: fadeUp 0.75s ease-out both;
        }

        .modal-in {
          animation: modalIn 0.25s ease-out both;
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
                  Admin Borrow Records
                </div>

                <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
                  Track every borrowed book in the library.
                </h1>

                <p className="mt-5 max-w-3xl text-lg leading-8 text-[#5f6b64]">
                  View paginated borrow records, check returned and active
                  books, and open detailed records by ID.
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

          {!isAdmin && !loading ? (
            <section className="mt-8 rounded-[2rem] border border-red-100 bg-red-50 p-6 text-red-600">
              <div className="flex items-center gap-3 font-black">
                <AlertCircle size={22} />
                Only admin users can access Borrow Records.
              </div>
            </section>
          ) : (
            <>
              <section className="mt-8 grid gap-5 md:grid-cols-4">
                <StatCard
                  title="Total Records"
                  value={loading ? "..." : totalCount}
                  icon={<ClipboardList size={25} />}
                  color="dark"
                />

                <StatCard
                  title="Active Page"
                  value={loading ? "..." : activeCount}
                  icon={<Clock size={25} />}
                  color="gold"
                />

                <StatCard
                  title="Returned Page"
                  value={loading ? "..." : returnedCount}
                  icon={<CheckCircle size={25} />}
                  color="sage"
                />

                <StatCard
                  title="Overdue Page"
                  value={loading ? "..." : overdueCount}
                  icon={<AlertCircle size={25} />}
                  color="light"
                />
              </section>

              <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
                <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-[#10231f]">
                      Borrow Records List
                    </h2>

                    {/* <p className="mt-1 text-sm font-medium text-[#68756d]">
                      Showing paginated borrow records for admin users.
                    </p> */}
                                          <p className="mt-1 text-sm font-medium text-[#68756d]">
  {viewMode === "all"
    ? "Showing paginated borrow records for admin users."
    : viewMode === "overdue"
    ? "Showing overdue borrow records."
    : "Showing returned borrow records."}
</p>
                    <div className="mt-4 flex flex-wrap gap-2">
  <button
    type="button"
    onClick={handleShowAllRecords}
    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black transition ${
      viewMode === "all"
        ? "bg-[#10231f] text-[#f7efe2]"
        : "bg-[#f7efe2] text-[#10231f] hover:bg-white"
    }`}
  >
    <ClipboardList size={16} />
    All Records
  </button>

  <button
    type="button"
    onClick={handleShowOverdue}
    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black transition ${
      viewMode === "overdue"
        ? "bg-red-600 text-white"
        : "bg-red-50 text-red-600 hover:bg-red-100"
    }`}
  >
    <AlertCircle size={16} />
    Overdue
  </button>
  <button
  type="button"
  onClick={handleShowReturned}
  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black transition ${
    viewMode === "returned"
      ? "bg-emerald-600 text-white"
      : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
  }`}
>
  <CheckCircle size={16} />
  Returned
</button>
</div>
                  </div>

                  <div className="relative w-full md:w-96">
                    <Search
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
                    />

                    <input
                      type="text"
                      placeholder="Search records..."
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
                  <>
                    <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
                      {filteredRecords.length === 0 ? (
                        <div className="col-span-full flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-14 text-center">
                          <ClipboardList
                            size={38}
                            className="text-[#c89b5b]"
                          />

                          <h3 className="mt-4 text-xl font-black">
                            No borrow records found
                          </h3>

                          <p className="mt-2 text-sm text-[#68756d]">
                            Try changing your search term.
                          </p>
                        </div>
                      ) : (
                        filteredRecords.map((record) => (
   <BorrowRecordCard
  key={record.id}
  record={record}
  formatDate={formatDate}
  isOverdue={isOverdue(record)}
  onViewDetails={handleViewDetails}
  onRenew={openRenewModal}
  renewingId={renewingId}
/>
                        ))
                      )}
                    </div>

                    {/* <PaginationFooter
                      pageNumber={pageNumber}
                      totalPages={totalPages}
                      totalCount={totalCount}
                      pageSize={pageSize}
                      setPageSize={setPageSize}
                      setPageNumber={setPageNumber}
                    /> */}
                 {viewMode === "all" && (
  <PaginationFooter
    pageNumber={pageNumber}
    totalPages={totalPages}
    totalCount={totalCount}
    pageSize={pageSize}
    setPageSize={setPageSize}
    setPageNumber={setPageNumber}
  />
)}
                  </>
                )}
              </section>
            </>
          )}
        </div>
      </section>

      {(detailsLoading || detailsError || selectedRecord) && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
          onClick={closeDetailsModal}
        >
          <div
            className="modal-in max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#10231f]/10 bg-white/60 p-6">
              <div>
                <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
                  Borrow Details
                </p>

                <h2 className="text-2xl font-black text-[#10231f]">
                  Borrow Record
                </h2>
              </div>

              <button
                type="button"
                onClick={closeDetailsModal}
                className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
              >
                <XCircle size={18} />
                Close
              </button>
            </div>

            <div className="p-6">
              {detailsLoading && (
                <div className="h-52 animate-pulse rounded-3xl bg-white/70" />
              )}

              {detailsError && (
                <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
                  {detailsError}
                </div>
              )}

              {!detailsLoading && !detailsError && selectedRecord && (
                <BorrowDetails record={selectedRecord} formatDate={formatDate} />
              )}
            </div>
          </div>
        </div>
      )}

      {renewRecord && (
  <div
    className="fixed inset-0 z-[95] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
    onClick={closeRenewModal}
  >
    <div
      className="modal-in w-full max-w-xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#10231f]/10 bg-white/60 p-6">
        <div>
          <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
            Renew Borrow
          </p>

          <h2 className="text-2xl font-black text-[#10231f]">
            Renew #{renewRecord.id}
          </h2>

          <p className="mt-1 text-sm font-medium text-[#68756d]">
            {renewRecord.bookName}
          </p>
        </div>

        <button
          type="button"
          onClick={closeRenewModal}
          className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <XCircle size={18} />
          Close
        </button>
      </div>

      <form onSubmit={handleRenewSubmit} className="p-6">
        {renewError && (
          <div className="mb-4 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-600">
            {renewError}
          </div>
        )}

        {renewSuccess && (
          <div className="mb-4 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
            {renewSuccess}
          </div>
        )}

        <div className="rounded-[1.5rem] bg-white/55 p-4 ring-1 ring-[#10231f]/10">
          <p className="text-sm font-black text-[#10231f]">Current Due Date</p>
          <p className="mt-1 text-sm font-semibold text-[#68756d]">
            {formatDate(renewRecord.dueDate)}
          </p>
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-black text-[#10231f]">
            New Due Date
          </label>

          <input
            type="date"
            value={newDueDate}
            min={formatDateForInput(renewRecord.dueDate)}
            onChange={(e) => setNewDueDate(e.target.value)}
            className="w-full rounded-2xl border border-[#10231f]/10 bg-white/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
          />
        </div>

        <button
          type="submit"
          disabled={renewingId === renewRecord.id}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#c89b5b] px-5 py-3.5 text-sm font-black text-white shadow-xl shadow-[#c89b5b]/20 transition hover:-translate-y-1 hover:bg-[#b88746] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Clock size={18} />
          {renewingId === renewRecord.id ? "Renewing..." : "Renew Borrow"}
        </button>
      </form>
    </div>
  </div>
)}
    </main>
  );
}

function BorrowRecordCard({
  record,
  formatDate,
  isOverdue,
  onViewDetails,
  onRenew,
  renewingId,
}: {
  record: BorrowBook;
  formatDate: (date: string | null) => string;
  isOverdue: boolean;
  onViewDetails: (id: number) => void;
  onRenew: (record: BorrowBook) => void;
  renewingId: number | null;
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
          <UserRound size={17} className="text-[#c89b5b]" />
          <span>{record.userFullName || "Unknown User"}</span>
        </div>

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

      {/* <button
        type="button"
        onClick={() => onViewDetails(record.id)}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
      >
        <Eye size={16} />
        Details
      </button> */}

      <div className="mt-6 flex flex-wrap gap-2">
  <button
    type="button"
    onClick={() => onViewDetails(record.id)}
    className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
  >
    <Eye size={16} />
    Details
  </button>

  {!record.isReturned && (
    <button
      type="button"
      onClick={() => onRenew(record)}
      disabled={renewingId === record.id}
      className="inline-flex items-center gap-2 rounded-full bg-[#c89b5b] px-4 py-2 text-sm font-black text-white transition hover:bg-[#b88746] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Clock size={16} />
      {renewingId === record.id ? "Renewing..." : "Renew"}
    </button>
  )}
</div>
    </article>
  );
}

function BorrowDetails({
  record,
  formatDate,
}: {
  record: BorrowBook;
  formatDate: (date: string | null) => string;
}) {
  return (
    <div className="rounded-[1.75rem] bg-white/60 p-5 ring-1 ring-[#10231f]/10">
      <h3 className="text-2xl font-black text-[#10231f]">
        {record.bookName}
      </h3>

      <div className="mt-5 grid gap-4 text-sm font-semibold text-[#68756d]">
        <InfoRow label="Borrow ID" value={`#${record.id}`} />
        <InfoRow label="Book ID" value={`#${record.bookId}`} />
        <InfoRow label="Book Name" value={record.bookName} />
        <InfoRow label="User ID" value={record.userId} />
        <InfoRow label="User Name" value={record.userFullName} />
        <InfoRow label="Borrowed Date" value={formatDate(record.borrowedDate)} />
        <InfoRow label="Due Date" value={formatDate(record.dueDate)} />
        <InfoRow label="Returned Date" value={formatDate(record.returnedDate)} />
        <InfoRow
          label="Status"
          value={record.isReturned ? "Returned" : "Not Returned"}
        />
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl bg-[#f7efe2]/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <span className="font-black text-[#10231f]">{label}</span>
      <span className="break-all text-[#68756d]">{value}</span>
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
        Records: <span className="font-black text-[#10231f]">{totalCount}</span>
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