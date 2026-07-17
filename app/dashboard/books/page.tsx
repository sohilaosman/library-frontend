"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  Sparkles,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Calendar,
  Library,
  Clock,
  ExternalLink,
  Layers,
  UsersRound,
  Eye,
  XCircle,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";

import { bookService } from "@/services/book.service";
import { authorService } from "@/services/author.service";
import { categoryService } from "@/services/category.service";
import { Book } from "@/types/book";
import { Author } from "@/types/author";
import { Category } from "@/types/category";

type AvailabilityFilter = "all" | "available" | "unavailable";

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [availabilityFilter, setAvailabilityFilter] =
    useState<AvailabilityFilter>("all");

  const [toast, setToast] = useState<{ message: string; type: "success" | "error";} | null>(null);
  
  
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState("");

  const [isSearching, setIsSearching] = useState(false);
const [availableMode, setAvailableMode] = useState(false);




  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [borrowingId, setBorrowingId] = useState<number | null>(null);

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  const [borrowConfirmBook, setBorrowConfirmBook] = useState<Book | null>(null);


  // return book
  const [returningId, setReturningId] = useState<number | null>(null);
const [returnConfirmBook, setReturnConfirmBook] = useState<Book | null>(null);

  const [role, setRole] = useState("");
  const isAdmin = role === "Admin";
  // const isAdmin = true;

  const [showAddForm, setShowAddForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deleteConfirmBook, setDeleteConfirmBook] = useState<Book | null>(null);

  const [authorsList, setAuthorsList] = useState<Author[]>([]);
  const [categoriesList, setCategoriesList] = useState<Category[]>([]);
  const [lookupsLoading, setLookupsLoading] = useState(false);

  const [newBookName, setNewBookName] = useState("");
  const [newBookDescription, setNewBookDescription] = useState("");
  const [newBookFile, setNewBookFile] = useState<File | null>(null);
  const [newBookYear, setNewBookYear] = useState("");
  const [newBookCopies, setNewBookCopies] = useState("");
  const [newBookAuthorId, setNewBookAuthorId] = useState("");
  const [newBookCategoryId, setNewBookCategoryId] = useState("");

  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [updating, setUpdating] = useState(false);

  const [editBookName, setEditBookName] = useState("");
  const [editBookDescription, setEditBookDescription] = useState("");
  const [editBookYear, setEditBookYear] = useState("");


  // save borrowed books 
  const [borrowedBookIds, setBorrowedBookIds] = useState<number[]>([]);
// state for uploaf file adminonly
const [fileBook, setFileBook] = useState<Book | null>(null);
const [selectedBookFile, setSelectedBookFile] = useState<File | null>(null);
const [updatingFile, setUpdatingFile] = useState(false);


  // state for availabilty of adminonly
  const [availabilityBook, setAvailabilityBook] = useState<Book | null>(null);
const [availabilityCopies, setAvailabilityCopies] = useState("");
const [updatingAvailability, setUpdatingAvailability] = useState(false);



// function to open popup for admin in availability
const openAvailabilityModal = (book: Book) => {
  if (!isAdmin) {
    showToast("Only admin users can update availability.", "error");
    return;
  }

  setAvailabilityBook(book);
  setAvailabilityCopies(String(book.numberOfAvailableBook || 0));
};


const handleUpdateAvailability = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  if (!isAdmin) {
    showToast("Only admin users can update availability.", "error");
    return;
  }

  if (!availabilityBook) return;

  if (availabilityCopies === "" || Number(availabilityCopies) < 0) {
    showToast("Please enter a valid number of available copies.", "error");
    return;
  }

  try {
    setUpdatingAvailability(true);

    const response = await bookService.updateAvailability(availabilityBook.id, {
      bookId: availabilityBook.id,
      numberOfAvailableBook: Number(availabilityCopies),
    });

    console.log("UPDATE AVAILABILITY RESPONSE:", response);

    if (response?.isSuccess === false) {
      showToast(response.message || "Failed to update availability.", "error");
      return;
    }

    setAvailabilityBook(null);
    setAvailabilityCopies("");

    showToast("Book availability updated successfully.", "success");

    if (isSearching) {
      await handleBackendSearch(searchTerm);
      return;
    }

    if (availableMode) {
      await handleShowAvailableBooks();
      return;
    }

    await fetchBooks(pageNumber, pageSize);
  } catch (err: any) {
    console.log("UPDATE AVAILABILITY ERROR:", err);

    if (err?.response?.status === 401) {
      showToast("Your session expired. Please login again.", "error");
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (err?.response?.status === 403) {
      showToast("Only Admin can update book availability.", "error");
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      err?.response?.data ||
      "Failed to update availability.";

    showToast(
      typeof message === "string"
        ? message
        : "Failed to update availability.",
      "error"
    );
  } finally {
    setUpdatingAvailability(false);
  }
};



// function to open popup for uploadfile adminoly
const openFileModal = (book: Book) => {
  if (!isAdmin) {
    showToast("Only admin users can update book file.", "error");
    return;
  }

  setFileBook(book);
  setSelectedBookFile(null);
};
const handleUpdateBookFile = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  if (!isAdmin) {
    showToast("Only admin users can update book file.", "error");
    return;
  }

  if (!fileBook) return;

  if (!selectedBookFile) {
    showToast("Please select a file first.", "error");
    return;
  }

  try {
    setUpdatingFile(true);

    const formData = new FormData();

    formData.append("BookFile", selectedBookFile);

    const response = await bookService.updateFile(fileBook.id, formData);

    console.log("UPDATE BOOK FILE RESPONSE:", response);

    if (response?.isSuccess === false) {
      showToast(response.message || "Failed to update book file.", "error");
      return;
    }

    setFileBook(null);
    setSelectedBookFile(null);

    showToast("Book file updated successfully.", "success");

    if (isSearching) {
      await handleBackendSearch(searchTerm);
      return;
    }

    if (availableMode) {
      await handleShowAvailableBooks();
      return;
    }

    await fetchBooks(pageNumber, pageSize);
  } catch (err: any) {
    console.log("UPDATE BOOK FILE ERROR:", err);

    if (err?.response?.status === 401) {
      showToast("Your session expired. Please login again.", "error");
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (err?.response?.status === 403) {
      showToast("Only Admin can update book file.", "error");
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      err?.response?.data ||
      "Failed to update book file.";

    showToast(
      typeof message === "string" ? message : "Failed to update book file.",
      "error"
    );
  } finally {
    setUpdatingFile(false);
  }
};




  const showToast = ( message: string, type: "success" | "error" = "success") => {
  setToast({ message, type });
  };
  

  // function to save borrow in local storage
  const getBorrowedBooksStorageKey = () => {
  const userId = localStorage.getItem("userId") || "current-user";
  return `borrowedBooks_${userId}`;
};

const loadBorrowedBooks = () => {
  const key = getBorrowedBooksStorageKey();
  const saved = localStorage.getItem(key);

  if (!saved) {
    setBorrowedBookIds([]);
    return;
  }

  try {
    const parsed = JSON.parse(saved);
    setBorrowedBookIds(Array.isArray(parsed) ? parsed : []);
  } catch {
    setBorrowedBookIds([]);
  }
};

const saveBorrowedBooks = (ids: number[]) => {
  const key = getBorrowedBooksStorageKey();
  localStorage.setItem(key, JSON.stringify(ids));
  setBorrowedBookIds(ids);
};

const markBookAsBorrowed = (bookId: number) => {
  setBorrowedBookIds((prev) => {
    const next = prev.includes(bookId) ? prev : [...prev, bookId];
    const key = getBorrowedBooksStorageKey();
    localStorage.setItem(key, JSON.stringify(next));
    return next;
  });
};

const unmarkBookAsBorrowed = (bookId: number) => {
  setBorrowedBookIds((prev) => {
    const next = prev.filter((id) => id !== bookId);
    const key = getBorrowedBooksStorageKey();
    localStorage.setItem(key, JSON.stringify(next));
    return next;
  });
};

  const fetchBooks = async (
    currentPage: number = pageNumber,
    currentPageSize: number = pageSize
  ) => {
    try {
      setLoading(true);
      setError("");

      const data = await bookService.getPaginated(
        currentPage,
        currentPageSize
      );

      console.log("PAGINATED BOOKS RESPONSE:", data);

      setBooks(data.items || []);
      setTotalCount(data.totalCount || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err: any) {
      console.log("BOOKS PAGINATION ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Failed to load books.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleBackendSearch = async (value: string) => {
    setSearchTerm(value);
setAvailableMode(false);
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      setIsSearching(false);
      setPageNumber(1);
      await fetchBooks(1, pageSize);
      return;
    }

    try {
      setSearchLoading(true);
      setError("");
      setIsSearching(true);

      const data = await bookService.searchByName(trimmedValue);

      console.log("SEARCH BOOKS RESPONSE:", data);

      setBooks(data || []);
      setTotalCount(data?.length || 0);
      setTotalPages(1);
      setPageNumber(1);
    } catch (err: any) {
      console.log("SEARCH BOOKS ERROR:", err);

      if (err?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "Failed to search books.";

      setError(message);
    } finally {
      setSearchLoading(false);
    }
  };




// const handleShowAvailableBooks = async () => {
//   try {
//     setLoading(true);
//     setError("");
//     setSearchTerm("");
//     setIsSearching(false);
//     setAvailableMode(true);
//     setPageNumber(1);

//     const data = await bookService.getAvailable();

//     console.log("AVAILABLE BOOKS RESPONSE:", data);

//     setBooks(data || []);
//     setTotalCount(data?.length || 0);
//     setTotalPages(1);
//   } catch (err: any) {
//     console.log("AVAILABLE BOOKS ERROR:", err);

//     if (err?.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       "Failed to load available books.";

//     setError(message);
//   } finally {
//     setLoading(false);
//   }
  // };
  

const handleShowAvailableBooks = async () => {
  try {
    setLoading(true);
    setError("");
    setSearchTerm("");
    setIsSearching(false);
    setPageNumber(1);

    const data = await bookService.getAvailable();

    console.log("AVAILABLE BOOKS RESPONSE:", data);

    setBooks(data || []);
    setTotalCount(data?.length || 0);
    setTotalPages(1);
    setAvailableMode(true);
  } catch (err: any) {
    console.log("AVAILABLE BOOKS ERROR:", err);

    if (err?.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (err?.response?.status === 500) {
      console.log(
        "Backend /Books/available failed. Using frontend fallback from /Books."
      );

      try {
        const allBooks = await bookService.getAll();
        const availableBooksOnly = (allBooks || []).filter(
          (book) => book.isAvailable
        );

        setBooks(availableBooksOnly);
        setTotalCount(availableBooksOnly.length);
        setTotalPages(1);
        setAvailableMode(true);
        setError("");

        return;
      } catch (fallbackErr) {
        console.log("AVAILABLE FALLBACK ERROR:", fallbackErr);
        setAvailableMode(false);
        setError(
          "Available books endpoint has a backend error, and fallback also failed."
        );
        return;
      }
    }

    setAvailableMode(false);

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      err?.response?.data ||
      "Failed to load available books.";

    setError(typeof message === "string" ? message : "Failed to load available books.");
  } finally {
    setLoading(false);
  }
};




// const handleBackToAllBooks = async () => {
//   setAvailableMode(false);
//   setIsSearching(false);
//   setSearchTerm("");
//   setPageNumber(1);
//   await fetchBooks(1, pageSize);
// };

const handleBackToAllBooks = async () => {
  setAvailableMode(false);
  setIsSearching(false);
  setSearchTerm("");
  setError("");
  setPageNumber(1);
  await fetchBooks(1, pageSize);
};

  
  const handleDownloadBook = async (book: Book) => {
    try {
      setDownloadingId(book.id);

      const blob = await bookService.downloadFile(book.id);
      const fileURL = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = fileURL;

      const fileName =
        book.bookFileUrl &&
        book.bookFileUrl !== "string" &&
        book.bookFileUrl.trim() !== ""
          ? book.bookFileUrl
          : `${book.name}.pdf`;

      link.download = fileName;
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(fileURL);
    } catch (err: any) {
      console.log("DOWNLOAD BOOK ERROR:", err);

      if (err?.response?.status === 401) {
        showToast("Your session expired. Please login again.", "error");
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      if (err?.response?.status === 404) {
        showToast(
          "No downloadable file was found for this book. The backend has no uploaded file for it yet.",
          "error"
        );
        return;
      }

      showToast("Failed to download book file.", "error");
    } finally {
      setDownloadingId(null);
    }
  };

  const fetchBookLookups = async () => {
    try {
      setLookupsLoading(true);

      const [authorsData, categoriesData] = await Promise.all([
        authorService.getAll(),
        categoryService.getAll(),
      ]);

      console.log("BOOK LOOKUPS AUTHORS:", authorsData);
      console.log("BOOK LOOKUPS CATEGORIES:", categoriesData);

      setAuthorsList(authorsData || []);
      setCategoriesList(categoriesData || []);
    } catch (err) {
      console.log("BOOK LOOKUPS ERROR:", err);
      showToast("Failed to load authors or categories.", "error");
    } finally {
      setLookupsLoading(false);
    }
  };

  const getValidationMessage = (data: any) => {
  if (!data) return "Failed to create book.";

  if (typeof data === "string") return data;

  if (data.errors) {
    const messages = Object.entries(data.errors)
      .flatMap(([field, errors]) => {
        if (Array.isArray(errors)) {
          return errors.map((error) => `${field}: ${error}`);
        }

        return [`${field}: ${String(errors)}`];
      })
      .join(" | ");

    return messages || data.title || "Validation failed.";
  }

  return data.message || data.title || "Failed to create book.";
};

 const handleCreateBook = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!isAdmin) {
    showToast("Only admin users can add books.", "error");
    return;
  }

  if (
    !newBookName.trim() ||
    !newBookDescription.trim() ||
    !newBookYear ||
    !newBookCopies ||
    !newBookAuthorId ||
    !newBookCategoryId ||
    !newBookFile
  ) {
    showToast("Please fill all fields and choose a book file.", "error");
    return;
  }
  const allowedFileTypes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const allowedExtensions = [".pdf", ".pptx", ".docx"];

const fileName = newBookFile.name.toLowerCase();
const hasAllowedExtension = allowedExtensions.some((extension) =>
  fileName.endsWith(extension)
);

if (!allowedFileTypes.includes(newBookFile.type) && !hasAllowedExtension) {
  showToast("Only PDF, PPTX, or DOCX files are allowed.", "error");
  return;
}

  try {
    setCreating(true);

    const formData = new FormData();

    formData.append("Name", newBookName.trim());
    formData.append("Description", newBookDescription.trim());
    formData.append("PublicationYear", newBookYear);
    formData.append("NumberOfAvailableBook", newBookCopies);
    formData.append("AuthorId", newBookAuthorId);
    formData.append("CategoryId", newBookCategoryId);
    formData.append("BookFile", newBookFile);

    console.log("CREATE BOOK FORM DATA:");
    for (const pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    const response = await bookService.create(formData);

    console.log("CREATE BOOK RESPONSE:", response);

    if (response?.isSuccess === false) {
      showToast(response.message || "Failed to create book.", "error");
      return;
    }

    showToast(response?.message || "Book added successfully 🎉", "success");

    setNewBookName("");
    setNewBookDescription("");
    setNewBookFile(null);
    setNewBookYear("");
    setNewBookCopies("");
    setNewBookAuthorId("");
    setNewBookCategoryId("");
    setShowAddForm(false);
    setSearchTerm("");
    setIsSearching(false);
    setAvailableMode(false);
    setPageNumber(1);

    await fetchBooks(1, pageSize);
  } catch (err: any) {
    console.log("CREATE BOOK ERROR:", err);
    console.log("CREATE BOOK ERROR DATA:", err?.response?.data);

    if (err?.response?.status === 401) {
      showToast("Your session expired. Please login again.", "error");
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (err?.response?.status === 403) {
      showToast("Only Admin can add books.", "error");
      return;
    }

    const message = getValidationMessage(err?.response?.data);

    showToast(message, "error");
  } finally {
    setCreating(false);
  }
  };
  

  

  const startEditBook = (book: Book) => {
    if (!isAdmin) {
      showToast("Only admin users can update books.", "error");
      return;
    }

    setEditingBook(book);
    setEditBookName(book.name || "");
    setEditBookDescription(book.description || "");
    setEditBookYear(String(book.publicationYear || ""));
    setShowAddForm(false);
  };

  const cancelEditBook = () => {
    setEditingBook(null);
    setEditBookName("");
    setEditBookDescription("");
    setEditBookYear("");
  };

  const handleUpdateBook = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isAdmin) {
      showToast("Only admin users can update books.", "error");
      return;
    }

    if (!editingBook) return;

    if (!editBookName.trim() || !editBookDescription.trim() || !editBookYear) {
      showToast("Please fill all required fields.", "error");
      return;
    }

    try {
      setUpdating(true);

      const response = await bookService.update(editingBook.id, {
        bookId: editingBook.id,
        name: editBookName.trim(),
        description: editBookDescription.trim(),
        publicationYear: Number(editBookYear),
      });

      console.log("UPDATE BOOK RESPONSE:", response);

      if (response?.isSuccess === false) {
        showToast(response.message || "Failed to update book.", "error");
        return;
      }

      showToast(response?.message || "Book updated successfully 🎉", "success");

      cancelEditBook();

      if (isSearching) {
        await handleBackendSearch(searchTerm);
        return;
      }

      if (availableMode) {
        await handleShowAvailableBooks();
        return;
      }

      await fetchBooks(pageNumber, pageSize);
    } catch (err: any) {
      console.log("UPDATE BOOK ERROR:", err);

      if (err?.response?.status === 401) {
        showToast("Your session expired. Please login again.", "error");
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      if (err?.response?.status === 403) {
        showToast("Only Admin can update books.", "error");
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to update book.";

      showToast(
        typeof message === "string" ? message : "Failed to update book.",
        "error"
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteBook = async (book: Book) => {
    if (!isAdmin) {
      showToast("Only admin users can delete books.", "error");
      return;
    }

    try {
      setDeletingId(book.id);

      const response = await bookService.delete(book.id);

      console.log("DELETE BOOK RESPONSE:", response);

      if (response?.isSuccess === false) {
        showToast(response.message || "Failed to delete book.", "error");
        return;
      }

      setDeleteConfirmBook(null);

      showToast(response?.message || "Book deleted successfully 🎉", "success");

      if (isSearching) {
        await handleBackendSearch(searchTerm);
        return;
      }

      if (availableMode) {
        await handleShowAvailableBooks();
        return;
      }

      await fetchBooks(pageNumber, pageSize);
    } catch (err: any) {
      console.log("DELETE BOOK ERROR:", err);

      if (err?.response?.status === 401) {
        showToast("Your session expired. Please login again.", "error");
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      if (err?.response?.status === 403) {
        showToast("Only Admin can delete books.", "error");
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Failed to delete book.";

      showToast(
        typeof message === "string" ? message : "Failed to delete book.",
        "error"
      );
    } finally {
      setDeletingId(null);
    }
  };









// const handleBorrowBook = async (book: Book) => {
//   if (!book.isAvailable) {
//     alert("This book is currently unavailable.");
//     return;
//   }

//   const confirmBorrow = window.confirm(
//     `Do you want to borrow "${book.name}" for 14 days?`
//   );

  // if (!confirmBorrow) return;

  // try {
  //   setBorrowingId(book.id);

  //   const dueDate = new Date();
  //   dueDate.setDate(dueDate.getDate() + 14);

  //   const response = await bookService.borrow(book.id, dueDate.toISOString());

    // console.log("BORROW BOOK RESPONSE:", response);

    // if (response?.isSuccess === false) {
    //   alert(response.message || "Failed to borrow book.");
    //   return;
    // }

    // alert(response?.message || "Book borrowed successfully.");
    // showToast("Book borrowed successfully for 14 days 🎉✨", "success");

    // if (isSearching) {
    //   await handleBackendSearch(searchTerm);
    //   return;
    // }

    // if (availableMode) {
    //   await handleShowAvailableBooks();
    //   return;
    // }

//     await fetchBooks(pageNumber, pageSize);
//   } catch (err: any) {
//     console.log("BORROW BOOK ERROR:", err);

//     if (err?.response?.status === 401) {
//       alert("Your session expired. Please login again.");
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }

//     if (err?.response?.status === 403) {
//       alert("You are not allowed to borrow this book.");
//       return;
//     }

//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.title ||
//       err?.response?.data ||
//       "Failed to borrow book.";

//     alert(typeof message === "string" ? message : "Failed to borrow book.");
//   } finally {
//     setBorrowingId(null);
//   }
  // };
  
  const handleBorrowBook = async (book: Book) => {
  if (!book.isAvailable) {
    showToast("This book is currently unavailable.", "error");
    return;
  }

  setBorrowConfirmBook(book);
};

const confirmBorrowBook = async () => {
  if (!borrowConfirmBook) return;

  try {
    setBorrowingId(borrowConfirmBook.id);

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const response = await bookService.borrow(
      borrowConfirmBook.id,
      dueDate.toISOString()
    );

    console.log("BORROW BOOK RESPONSE:", response);

    if (response?.isSuccess === false) {
      showToast(response.message || "Failed to borrow book.", "error");
      return;
    }

    // setBorrowConfirmBook(null);
    // showToast("Book borrowed successfully for 14 days 🎉✨", "success");
   markBookAsBorrowed(borrowConfirmBook.id);
setBorrowConfirmBook(null);
showToast("Book borrowed successfully for 14 days 🎉✨", "success");

    if (isSearching) {
      await handleBackendSearch(searchTerm);
      return;
    }

    if (availableMode) {
      await handleShowAvailableBooks();
      return;
    }

    await fetchBooks(pageNumber, pageSize);
  } catch (err: any) {
    console.log("BORROW BOOK ERROR:", err);

    if (err?.response?.status === 401) {
      showToast("Your session expired. Please login again.", "error");
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (err?.response?.status === 403) {
      showToast("You are not allowed to borrow this book.", "error");
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      err?.response?.data ||
      "Failed to borrow book.";

    showToast(
      typeof message === "string" ? message : "Failed to borrow book.",
      "error"
    );
  } finally {
    setBorrowingId(null);
  }
};

  // return function
  const handleReturnBook = async (book: Book) => {
  setReturnConfirmBook(book);
  };
  const confirmReturnBook = async () => {
  if (!returnConfirmBook) return;

  try {
    setReturningId(returnConfirmBook.id);

    const response = await bookService.returnBook(returnConfirmBook.id);

    console.log("RETURN BOOK RESPONSE:", response);

    if (response?.isSuccess === false) {
      showToast(response.message || "Failed to return book.", "error");
      return;
    }

    // setReturnConfirmBook(null);
    // showToast("Book returned successfully 🎉✨", "success");
    unmarkBookAsBorrowed(returnConfirmBook.id);
setReturnConfirmBook(null);
showToast("Book returned successfully 🎉✨", "success");

    if (isSearching) {
      await handleBackendSearch(searchTerm);
      return;
    }

    if (availableMode) {
      await handleShowAvailableBooks();
      return;
    }

    await fetchBooks(pageNumber, pageSize);
  } catch (err: any) {
    console.log("RETURN BOOK ERROR:", err);

    if (err?.response?.status === 401) {
      showToast("Your session expired. Please login again.", "error");
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    if (err?.response?.status === 403) {
      showToast("You are not allowed to return this book.", "error");
      return;
    }

    const message =
      err?.response?.data?.message ||
      err?.response?.data?.title ||
      err?.response?.data ||
      "Failed to return book.";

    showToast(
      typeof message === "string" ? message : "Failed to return book.",
      "error"
    );
  } finally {
    setReturningId(null);
  }
};
  
  
  

  const handleViewDetails = async (id: number) => {
    try {
      setDetailsLoading(true);
      setDetailsError("");
      setSelectedBook(null);
      setShowDetailsModal(true);

      const data = await bookService.getById(id);

      console.log("BOOK DETAILS RESPONSE:", data);

      setSelectedBook(data);
    } catch (err: any) {
      console.log("BOOK DETAILS ERROR:", err);

      if (err?.response?.status === 401) {
        showToast("Your session expired. Please login again.", "error");
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      setDetailsError("Failed to load book details.");
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedBook(null);
    setDetailsError("");
  };

  // usetoast
  useEffect(() => {
  if (!toast) return;

  const timer = setTimeout(() => {
    setToast(null);
  }, 4000);

  return () => clearTimeout(timer);
}, [toast]);


  // useEffect(() => {
  //   const storedRole = localStorage.getItem("role");
  //   setRole(storedRole || "");
  // }, []);

  useEffect(() => {
  const storedRole = localStorage.getItem("role");
  setRole(storedRole || "");
  loadBorrowedBooks();
}, []);

  useEffect(() => {
  if (!isSearching && !availableMode) {
    fetchBooks(pageNumber, pageSize);
  }
}, [pageNumber, pageSize, isSearching, availableMode]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesAvailability =
        availabilityFilter === "all" ||
        (availabilityFilter === "available" && book.isAvailable) ||
        (availabilityFilter === "unavailable" && !book.isAvailable);

      return matchesAvailability;
    });
  }, [books, availabilityFilter]);

  const availableBooks = books.filter((book) => book.isAvailable).length;
  const unavailableBooks = books.length - availableBooks;
  // const displayedTotalBooks = isSearching ? books.length : totalCount;
  const displayedTotalBooks =
  isSearching || availableMode ? books.length : totalCount;

  return (
    <main className="min-h-screen bg-[#f7efe2] pt-32 text-[#10231f]">
      <style jsx global>{`

      @keyframes toastSlide {
  0% {
    opacity: 0;
    transform: translateY(-18px) translateX(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0) translateX(0);
  }
}

.input-style {
  width: 100%;
  border-radius: 1rem;
  border: 1px solid rgb(16 35 31 / 0.1);
  background: rgba(255, 255, 255, 0.9);
  padding: 0.9rem 1rem;
  color: #10231f;
  outline: none;
  font-size: 0.9rem;
  font-weight: 700;
  transition: 0.2s ease;
}

.input-style::placeholder {
  color: rgb(104 117 109 / 0.65);
}

.input-style:focus {
  border-color: #c89b5b;
  background: white;
  box-shadow: 0 0 0 4px rgb(200 155 91 / 0.15);
}

.nice-scroll::-webkit-scrollbar {
  width: 8px;
}

.nice-scroll::-webkit-scrollbar-track {
  background: rgb(247 239 226 / 0.75);
  border-radius: 999px;
}

.nice-scroll::-webkit-scrollbar-thumb {
  background: rgb(16 35 31 / 0.35);
  border-radius: 999px;
}

.nice-scroll::-webkit-scrollbar-thumb:hover {
  background: rgb(16 35 31 / 0.55);
}

  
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

        .float-soft {
          animation: floatSoft 5s ease-in-out infinite;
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
          <section className="fade-up grid items-center gap-8 rounded-[2.5rem] border border-[#10231f]/10 bg-white/55 p-6 shadow-2xl shadow-[#10231f]/10 backdrop-blur md:grid-cols-[1.05fr_0.95fr] md:p-8">
            <div className="p-2 md:p-4">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c89b5b]/35 bg-[#f7efe2]/80 px-4 py-2 text-sm font-black text-[#3a2a1d]">
                <Sparkles size={17} className="text-[#c89b5b]" />
                Books Library
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-[#10231f] md:text-6xl">
                Browse the full collection of library books.
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5f6b64]">
                View all books, search by title, check availability, and manage
                book files from one clean interface.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/dashboard"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#10231f] px-6 py-3.5 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/20 transition hover:-translate-y-1 hover:bg-[#183d3d]"
                >
                  Back to Dashboard
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={async () => {
                      setShowAddForm(true);
                      setEditingBook(null);
                      await fetchBookLookups();
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c89b5b] px-6 py-3.5 text-sm font-black text-white shadow-xl shadow-[#c89b5b]/20 transition hover:-translate-y-1 hover:bg-[#b88746]"
                  >
                    <Plus size={18} />
                    Add Book
                  </button>
                )}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 top-8 z-10 hidden rounded-3xl bg-white/85 p-4 shadow-xl backdrop-blur md:block float-soft">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                    <BookOpen size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-black">Book Collection</p>
                    <p className="text-xs text-[#68756d]">Search and browse</p>
                  </div>
                </div>
              </div>

              <img
                src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1000&q=80"
                alt="Books collection"
                className="h-[340px] w-full rounded-[2rem] object-cover shadow-2xl shadow-[#10231f]/15"
              />
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-3">
            <StatCard
            title={
              isSearching ? "Search Results" : availableMode ? "Available Books" : "Total Books" }
              value={loading || searchLoading ? "..." : displayedTotalBooks}
              icon={<BookOpen size={25} />}
              color="dark"
            />

            <StatCard
              title="Available"
              value={loading || searchLoading ? "..." : availableBooks}
              icon={<CheckCircle size={25} />}
              color="gold"
            />

            <StatCard
              title="Unavailable"
              value={loading || searchLoading ? "..." : unavailableBooks}
              icon={<AlertCircle size={25} />}
              color="sage"
            />
          </section>

          <section className="mt-8 overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-white/60 shadow-xl shadow-[#10231f]/5 backdrop-blur">
            <div className="flex flex-col gap-4 border-b border-[#10231f]/10 p-6 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#10231f]">
                  Book List
                </h2>

                <p className="mt-1 text-sm font-medium text-[#68756d]">
                  Showing {filteredBooks.length} result
                  {filteredBooks.length !== 1 ? "s" : ""}.
                  {isSearching &&
                    " Search mode is active, so pagination is hidden."}
                </p>
              </div>

              <div className="flex flex-col gap-3 md:flex-row">
                <div className="relative w-full md:w-96">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#68756d]"
                  />

                  <input
                    type="text"
                    placeholder="Search books by name..."
                    value={searchTerm}
                    onChange={(e) => handleBackendSearch(e.target.value)}
                    className="w-full rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 py-3 pl-11 pr-4 text-sm font-semibold text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                  />
                </div>

                <select
                  value={availabilityFilter}
                  onChange={(e) =>
                    setAvailabilityFilter(e.target.value as AvailabilityFilter)
                  }
                  className="rounded-2xl border border-[#10231f]/10 bg-[#f7efe2]/70 px-4 py-3 text-sm font-black text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                >
                  <option value="all">All Books</option>
                  <option value="available">Available Only</option>
                  <option value="unavailable">Unavailable Only</option>
                </select>

                <button
  type="button"
  onClick={availableMode ? handleBackToAllBooks : handleShowAvailableBooks}
  className={`rounded-2xl px-5 py-3 text-sm font-black transition ${
    availableMode
      ? "bg-[#10231f] text-[#f7efe2] hover:bg-[#183d3d]"
      : "bg-[#d8e3d5] text-[#10231f] hover:bg-white"
  }`}
>
  {availableMode ? "Show All Books" : "Available From API"}
</button>
              </div>
            </div>

            {(loading || searchLoading) && (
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

            {!loading && !searchLoading && !error && (
              <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredBooks.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center rounded-3xl bg-[#f7efe2]/80 px-6 py-14 text-center">
                    <BookOpen size={38} className="text-[#c89b5b]" />

                    <h3 className="mt-4 text-xl font-black text-[#10231f]">
                      No books found
                    </h3>

                    <p className="mt-2 text-sm text-[#68756d]">
                      Try changing your search or availability filter.
                    </p>
                  </div>
                ) : (
                  filteredBooks.map((book) => (
 <BookCard
  key={book.id}
  book={book}
  onDownload={handleDownloadBook}
  downloadingId={downloadingId}
  onViewDetails={handleViewDetails}
  isAdmin={isAdmin}
  onEdit={startEditBook}
  onDelete={setDeleteConfirmBook}
  deletingId={deletingId}
  onBorrow={handleBorrowBook}
  borrowingId={borrowingId}
  onReturn={handleReturnBook}
  returningId={returningId}
  isBorrowedByUser={borrowedBookIds.includes(book.id)}
   onUpdateAvailability={openAvailabilityModal}
  onUpdateFile={openFileModal}                    
/>
                
              
              ))
                )}
              </div>
            )}

            {!loading && !searchLoading && !error && !isSearching && !availableMode && (
              <PaginationFooter
                pageNumber={pageNumber}
                totalPages={totalPages}
                totalCount={totalCount}
                pageSize={pageSize}
                setPageSize={setPageSize}
                setPageNumber={setPageNumber}
              />
            )}

            {!loading && !searchLoading && !error && isSearching && (
              <div className="border-t border-[#10231f]/10 p-6 text-sm font-semibold text-[#68756d]">
                Search mode is active — pagination is hidden because the search
                endpoint returns a normal list.
              </div>
            )}

            {!loading && !searchLoading && !error && availableMode && (
  <div className="border-t border-[#10231f]/10 p-6 text-sm font-semibold text-[#68756d]">
    Available books mode is active — pagination is hidden because this endpoint
    returns a normal list.
  </div>
)}
          </section>
        </div>
      </section>

      {showDetailsModal && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
          onClick={closeDetailsModal}
        >
          <div
            className="modal-in max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
                  Book Details
                </p>

                <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
                  {selectedBook?.name || "Loading book..."}
                </h2>

                <p className="mt-1 text-sm font-medium text-[#68756d]">
                  Full information fetched using book ID.
                </p>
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

            <div className="max-h-[65vh] overflow-y-auto p-6">
              {detailsLoading && (
                <div className="animate-pulse space-y-4">
                  <div className="h-28 rounded-3xl bg-white/70" />
                  <div className="h-28 rounded-3xl bg-white/70" />
                </div>
              )}

              {detailsError && (
                <div className="rounded-3xl bg-red-50 p-5 font-semibold text-red-600">
                  {detailsError}
                </div>
              )}

              {!detailsLoading && !detailsError && selectedBook && (
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-[2rem] bg-white/60 p-6 ring-1 ring-[#10231f]/10">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2]">
                      <BookOpen size={25} />
                    </div>

                    <h3 className="text-2xl font-black text-[#10231f]">
                      {selectedBook.name}
                    </h3>

                    <p className="mt-4 leading-7 text-[#68756d]">
                      {selectedBook.description ||
                        "No description available."}
                    </p>

                    <div className="mt-5">
                      {selectedBook.isAvailable ? (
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
                  </div>

                  <div className="rounded-[2rem] bg-white/60 p-6 ring-1 ring-[#10231f]/10">
                    <h3 className="text-xl font-black text-[#10231f]">
                      Book Information
                    </h3>

                    <div className="mt-5 grid gap-4 text-sm font-semibold text-[#68756d]">
                      <div className="flex items-center gap-3">
                        <BookOpen size={18} className="text-[#c89b5b]" />
                        <span>ID: #{selectedBook.id}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <UsersRound size={18} className="text-[#c89b5b]" />
                        <span>
                          Author: {selectedBook.authorName || "No author"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Layers size={18} className="text-[#c89b5b]" />
                        <span>
                          Category:{" "}
                          {selectedBook.categoryName || "No category"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Calendar size={18} className="text-[#c89b5b]" />
                        <span>
                          Publication Year: {selectedBook.publicationYear}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Library size={18} className="text-[#c89b5b]" />
                        <span>
                          Available Copies:{" "}
                          {selectedBook.numberOfAvailableBook}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Clock size={18} className="text-[#c89b5b]" />
                        <span>
                          Borrow Records:{" "}
                          {selectedBook.numberOfBorrowRecords}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {isAdmin && editingBook && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
          onClick={cancelEditBook}
        >
          <div
            className="modal-in max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
                  Edit Book
                </p>

                <h2 className="text-2xl font-black text-[#10231f] md:text-3xl">
                  Edit Book #{editingBook.id}
                </h2>

                <p className="mt-1 text-sm font-medium text-[#68756d]">
                  Update book name, description, and publication year.
                </p>
              </div>

              <button
                type="button"
                onClick={cancelEditBook}
                className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
              >
                <XCircle size={18} />
                Close
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-6">
              <form onSubmit={handleUpdateBook} className="grid gap-4">
                <div>
                  <label className="mb-2 block text-sm font-black text-[#10231f]">
                    Book Name
                  </label>

                  <input
                    type="text"
                    value={editBookName}
                    onChange={(e) => setEditBookName(e.target.value)}
                    className="w-full rounded-2xl border border-[#10231f]/10 bg-white/70 px-4 py-3 text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-black text-[#10231f]">
                    Publication Year
                  </label>

                  <input
                    type="number"
                    value={editBookYear}
                    onChange={(e) => setEditBookYear(e.target.value)}
                    className="w-full rounded-2xl border border-[#10231f]/10 bg-white/70 px-4 py-3 text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-black text-[#10231f]">
                    Description
                  </label>

                  <textarea
                    value={editBookDescription}
                    onChange={(e) => setEditBookDescription(e.target.value)}
                    rows={5}
                    className="w-full resize-none rounded-2xl border border-[#10231f]/10 bg-white/70 px-4 py-3 text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
                  />
                </div>

                <div className="mt-2 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={updating}
                    className="rounded-full bg-[#10231f] px-6 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {updating ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={cancelEditBook}
                    className="rounded-full bg-white px-6 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    
{isAdmin && showAddForm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10231f]/50 px-4 py-5 backdrop-blur-sm"
          onClick={() => setShowAddForm(false)}
        >
          <div
            className="modal-in flex h-[86vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-start justify-between gap-5 border-b border-[#10231f]/10 bg-white/80 px-6 py-5 backdrop-blur">
              <div>
                <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
                  New Book
                </p>

                <h2 className="text-3xl font-black text-[#10231f]">
                  Add New Book
                </h2>

                <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-[#68756d]">
                  Choose author and category by name, and the system will send
                  their IDs automatically.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition hover:bg-[#183d3d]"
              >
                <X size={21} />
              </button>
            </div>

            <form
              onSubmit={handleCreateBook}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="nice-scroll min-h-0 flex-1 overflow-y-auto px-6 py-5">
                <div className="grid gap-4 md:grid-cols-2">
                  <FormField label="Book Name">
                    <input
                      type="text"
                      value={newBookName}
                      onChange={(e) => setNewBookName(e.target.value)}
                      placeholder="Example: The Alchemist"
                      className="input-style"
                    />
                  </FormField>

                  <FormField label="Publication Year">
                    <input
                      type="number"
                      value={newBookYear}
                      onChange={(e) => setNewBookYear(e.target.value)}
                      placeholder="Example: 1988"
                      className="input-style"
                    />
                  </FormField>

                  <FormField label="Available Copies">
                    <input
                      type="number"
                      min={0}
                      value={newBookCopies}
                      onChange={(e) => setNewBookCopies(e.target.value)}
                      placeholder="Example: 5"
                      className="input-style"
                    />
                  </FormField>

                  <FormField label="Author">
                    <select
                      value={newBookAuthorId}
                      onChange={(e) => setNewBookAuthorId(e.target.value)}
                      disabled={lookupsLoading}
                      className="input-style cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <option value="">
                        {lookupsLoading ? "Loading authors..." : "Select author"}
                      </option>

                      {authorsList.map((author) => (
                        <option key={author.id} value={author.id}>
                          {author.name}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Category">
                    <select
                      value={newBookCategoryId}
                      onChange={(e) => setNewBookCategoryId(e.target.value)}
                      disabled={lookupsLoading}
                      className="input-style cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <option value="">
                        {lookupsLoading
                          ? "Loading categories..."
                          : "Select category"}
                      </option>

                      {categoriesList.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Book File">
                    <input
                      type="file"
                      accept=".pdf,.pptx,.docx"
                      onChange={(e) =>
                        setNewBookFile(e.target.files?.[0] || null)
                      }
                      className="w-full rounded-2xl border border-[#10231f]/10 bg-white px-4 py-3 text-sm font-semibold text-[#10231f] outline-none transition file:mr-4 file:rounded-full file:border-0 file:bg-[#10231f] file:px-4 file:py-2 file:text-sm file:font-black file:text-[#f7efe2] focus:border-[#c89b5b] focus:ring-4 focus:ring-[#c89b5b]/15"
                    />
                  </FormField>

                  <div className="md:col-span-2">
                    <FormField label="Description">
                      <textarea
                        value={newBookDescription}
                        onChange={(e) => setNewBookDescription(e.target.value)}
                        placeholder="Write a short description..."
                        rows={4}
                        className="input-style min-h-32 resize-none"
                      />
                    </FormField>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-[#10231f]/10 bg-white/85 px-6 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  disabled={creating}
                  className="rounded-full bg-[#f7efe2] px-7 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating || lookupsLoading}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#10231f] px-8 py-3 text-sm font-black text-[#f7efe2] shadow-xl shadow-[#10231f]/15 transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Save size={17} />
                  {creating ? "Creating..." : "Create Book"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}




      

      {deleteConfirmBook && (
        <div
          className="fixed inset-0 z-[115] flex items-center justify-center bg-[#10231f]/55 px-4 py-8 backdrop-blur-sm"
          onClick={() => setDeleteConfirmBook(null)}
        >
          <div
            className="modal-in w-full max-w-md overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <Trash2 size={30} />
              </div>

              <h3 className="mt-5 text-2xl font-black text-[#10231f]">
                Delete Book?
              </h3>

              <p className="mx-auto mt-3 max-w-sm text-sm font-semibold leading-6 text-[#68756d]">
                Are you sure you want to delete{" "}
                <span className="font-black text-[#10231f]">
                  {deleteConfirmBook.name}
                </span>
                ?
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDeleteConfirmBook(null)}
                  disabled={deletingId === deleteConfirmBook.id}
                  className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteBook(deleteConfirmBook)}
                  disabled={deletingId === deleteConfirmBook.id}
                  className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-black text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {deletingId === deleteConfirmBook.id
                    ? "Deleting..."
                    : "Yes, Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
  <ToastMessage
    message={toast.message}
    type={toast.type}
    onClose={() => setToast(null)}
  />
      )}

      {borrowConfirmBook && (
  <div
    className="fixed inset-0 z-[110] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
    onClick={() => setBorrowConfirmBook(null)}
  >
    <div
      className="modal-in w-full max-w-xl rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] p-6 shadow-2xl shadow-[#10231f]/30"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
          <BookOpen size={25} />
        </div>

        <div className="flex-1">
          <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
            Confirm Borrow
          </p>

          <h2 className="text-2xl font-black text-[#10231f]">
            Borrow this book?
          </h2>

          <p className="mt-3 leading-7 text-[#68756d]">
            Do you want to borrow{" "}
            <span className="font-black text-[#10231f]">
              "{borrowConfirmBook.name}"
            </span>{" "}
            for 14 days?
          </p>
        </div>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => setBorrowConfirmBook(null)}
          className="rounded-full bg-white px-6 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2]"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={confirmBorrowBook}
          disabled={borrowingId === borrowConfirmBook.id}
          className="rounded-full bg-[#10231f] px-6 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {borrowingId === borrowConfirmBook.id
            ? "Borrowing..."
            : "Yes, Borrow"}
        </button>
      </div>
    </div>
  </div>
      )}
      
{/* return book */}
      {returnConfirmBook && (
  <div
    className="fixed inset-0 z-[110] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
    onClick={() => setReturnConfirmBook(null)}
  >
    <div
      className="modal-in w-full max-w-xl rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] p-6 shadow-2xl shadow-[#10231f]/30"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#10231f] ring-1 ring-[#c89b5b]/35">
          <Clock size={25} />
        </div>

        <div className="flex-1">
          <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
            Confirm Return
          </p>

          <h2 className="text-2xl font-black text-[#10231f]">
            Return this book?
          </h2>

          <p className="mt-3 leading-7 text-[#68756d]">
            Do you want to return{" "}
            <span className="font-black text-[#10231f]">
              "{returnConfirmBook.name}"
            </span>
            ?
          </p>
        </div>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => setReturnConfirmBook(null)}
          className="rounded-full bg-white px-6 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2]"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={confirmReturnBook}
          disabled={returningId === returnConfirmBook.id}
          className="rounded-full bg-[#10231f] px-6 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {returningId === returnConfirmBook.id
            ? "Returning..."
            : "Yes, Return"}
        </button>
      </div>
    </div>
  </div>
)}




{/* popup for availability of admin only */}


{isAdmin && availabilityBook && (
  <div
    className="fixed inset-0 z-[95] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
    onClick={() => setAvailabilityBook(null)}
  >
    <div
      className="modal-in max-h-[85vh] w-full max-w-xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
            Admin Availability
          </p>

          <h2 className="text-2xl font-black text-[#10231f]">
            Update Copies
          </h2>

          <p className="mt-1 text-sm font-medium text-[#68756d]">
            {availabilityBook.name}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAvailabilityBook(null)}
          className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <XCircle size={18} />
          Close
        </button>
      </div>

      <div className="p-6">
        <form onSubmit={handleUpdateAvailability} className="grid gap-4">
          <div className="rounded-[1.5rem] bg-white/60 p-4 ring-1 ring-[#10231f]/10">
            <div className="grid gap-3 text-sm font-semibold text-[#68756d]">
              <div className="flex items-center gap-2">
                <BookOpen size={17} className="text-[#c89b5b]" />
                <span>Book ID: #{availabilityBook.id}</span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle size={17} className="text-[#c89b5b]" />
                <span>
                  Current Status:{" "}
                  {availabilityBook.isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Library size={17} className="text-[#c89b5b]" />
                <span>
                  Current Copies: {availabilityBook.numberOfAvailableBook}
                </span>
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-black text-[#10231f]">
              Number Of Available Copies
            </label>

            <input
              type="number"
              min={0}
              value={availabilityCopies}
              onChange={(e) => setAvailabilityCopies(e.target.value)}
              placeholder="Example: 3"
              className="w-full rounded-2xl border border-[#10231f]/10 bg-white/70 px-4 py-3 text-[#10231f] outline-none transition focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
            />

            <p className="mt-2 text-xs font-semibold text-[#68756d]">
              Set copies to 0 to make the book unavailable.
            </p>
          </div>

          <div className="mt-2 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={updatingAvailability}
              className="rounded-full bg-[#10231f] px-6 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {updatingAvailability ? "Saving..." : "Save Availability"}
            </button>

            <button
              type="button"
              onClick={() => setAvailabilityBook(null)}
              className="rounded-full bg-white px-6 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
)}

      
{/* popup for upload file */}
{isAdmin && fileBook && (
  <div
    className="fixed inset-0 z-[95] flex items-center justify-center bg-[#10231f]/45 px-4 py-8 backdrop-blur-sm"
    onClick={() => setFileBook(null)}
  >
    <div
      className="modal-in max-h-[85vh] w-full max-w-xl overflow-hidden rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2] shadow-2xl shadow-[#10231f]/30"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex flex-col gap-4 border-b border-[#10231f]/10 bg-white/60 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-2 inline-flex rounded-full bg-[#c89b5b]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#c89b5b]">
            Admin File
          </p>

          <h2 className="text-2xl font-black text-[#10231f]">
            Update Book File
          </h2>

          <p className="mt-1 text-sm font-medium text-[#68756d]">
            {fileBook.name}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFileBook(null)}
          className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d]"
        >
          <XCircle size={18} />
          Close
        </button>
      </div>

      <div className="p-6">
        <form onSubmit={handleUpdateBookFile} className="grid gap-4">
          <div className="rounded-[1.5rem] bg-white/60 p-4 ring-1 ring-[#10231f]/10">
            <div className="grid gap-3 text-sm font-semibold text-[#68756d]">
              <div className="flex items-center gap-2">
                <BookOpen size={17} className="text-[#c89b5b]" />
                <span>Book ID: #{fileBook.id}</span>
              </div>

              <div className="flex items-center gap-2">
                <ExternalLink size={17} className="text-[#c89b5b]" />
                <span>
                  Current File:{" "}
                  {fileBook.bookFileUrl &&
                  fileBook.bookFileUrl !== "string" &&
                  fileBook.bookFileUrl.trim() !== ""
                    ? fileBook.bookFileUrl
                    : "No file uploaded"}
                </span>
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-black text-[#10231f]">
              Select New Book File
            </label>

            <input
              type="file"
              onChange={(e) =>
                setSelectedBookFile(e.target.files?.[0] || null)
              }
              className="w-full rounded-2xl border border-[#10231f]/10 bg-white/70 px-4 py-3 text-[#10231f] outline-none transition file:mr-4 file:rounded-full file:border-0 file:bg-[#10231f] file:px-4 file:py-2 file:text-sm file:font-black file:text-[#f7efe2] focus:border-[#c89b5b] focus:bg-white focus:ring-4 focus:ring-[#c89b5b]/15"
            />

            <p className="mt-2 text-xs font-semibold text-[#68756d]">
              Upload a new PDF or document file for this book.
            </p>
          </div>

          {selectedBookFile && (
            <div className="rounded-[1.25rem] bg-[#c89b5b]/10 px-4 py-3 text-sm font-black text-[#8b642d]">
              Selected file: {selectedBookFile.name}
            </div>
          )}

          <div className="mt-2 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={updatingFile}
              className="rounded-full bg-[#10231f] px-6 py-3 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {updatingFile ? "Uploading..." : "Update File"}
            </button>

            <button
              type="button"
              onClick={() => setFileBook(null)}
              className="rounded-full bg-white px-6 py-3 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
)}
    </main>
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
  color: "dark" | "gold" | "sage";
}) {
  const styles = {
    dark: "bg-[#10231f] text-[#f7efe2]",
    gold: "bg-[#c89b5b] text-white",
    sage: "bg-[#d8e3d5] text-[#10231f]",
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




function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[1.5rem] border border-[#10231f]/10 bg-white/45 p-4 shadow-sm">
      <label className="mb-2 block text-sm font-black text-[#10231f]">
        {label}
      </label>

      {children}
    </div>
  );
}
function BookCard({
  book,
  onDownload,
  downloadingId,
  onViewDetails,
  isAdmin,
  onEdit,
  onDelete,
  deletingId,
  onBorrow,
  borrowingId,
  onReturn,
  returningId,
  isBorrowedByUser,
  onUpdateAvailability,
  onUpdateFile,
}: {
  book: Book;
  onDownload: (book: Book) => void;
  downloadingId: number | null;
  onViewDetails: (id: number) => void;
  isAdmin: boolean;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
  deletingId: number | null;
  onBorrow: (book: Book) => Promise<void>;
  borrowingId: number | null;
  onReturn: (book: Book) => Promise<void>;
  returningId: number | null;
    isBorrowedByUser: boolean;
    onUpdateAvailability: (book: Book) => void;
  onUpdateFile: (book: Book) => void;
}) {
  return (
    <article className="group rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/65 p-6 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-[#10231f]/10">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15 transition group-hover:bg-[#c89b5b]">
          <BookOpen size={25} />
        </div>

        {book.isAvailable ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">
            <CheckCircle size={15} />
            Available
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-700">
            <AlertCircle size={15} />
            Unavailable
          </span>
        )}
      </div>

      {/* <div className="mb-4 inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-black text-[#68756d]">
        Book ID #{book.id}
      </div> */}
<div className="mb-4 flex flex-wrap gap-2">
  <div className="inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-black text-[#68756d]">
    Book ID #{book.id}
  </div>

  {isBorrowedByUser && (
    <div className="inline-flex items-center gap-1 rounded-full bg-[#10231f] px-3 py-1 text-xs font-black text-[#f7efe2]">
      <CheckCircle size={13} />
      Borrowed by you
    </div>
  )}
</div>

      <h3 className="text-2xl font-black text-[#10231f]">{book.name}</h3>

      <p className="mt-3 line-clamp-3 min-h-[72px] leading-7 text-[#68756d]">
        {book.description || "No description available."}
      </p>

      <div className="mt-5 grid gap-3 text-sm font-medium text-[#68756d]">
        <div className="flex items-center gap-2">
          <UsersRound size={17} className="text-[#c89b5b]" />
          <span>{book.authorName || "No author"}</span>
        </div>

        <div className="flex items-center gap-2">
          <Layers size={17} className="text-[#c89b5b]" />
          <span>{book.categoryName || "No category"}</span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar size={17} className="text-[#c89b5b]" />
          <span>Publication Year: {book.publicationYear}</span>
        </div>

        <div className="flex items-center gap-2">
          <Library size={17} className="text-[#c89b5b]" />
          <span>Available Copies: {book.numberOfAvailableBook}</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock size={17} className="text-[#c89b5b]" />
          <span>Borrow Records: {book.numberOfBorrowRecords}</span>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onViewDetails(book.id)}
          className="inline-flex items-center gap-2 rounded-full bg-[#c89b5b] px-4 py-2 text-sm font-black text-white transition hover:bg-[#b88746]"
        >
          <Eye size={16} />
          Details
        </button>
       

{/* {book.isAvailable && (
  <button
    type="button"
    onClick={() => onBorrow(book)}
    disabled={borrowingId === book.id}
    className="inline-flex items-center gap-2 rounded-full bg-[#d6bc92] px-4 py-2 text-sm font-black text-[#10231f] ring-1 ring-[#c89b5b]/45 transition hover:bg-[#10231f] hover:text-[#f7efe2] hover:ring-[#10231f] disabled:cursor-not-allowed disabled:opacity-60"
  >
    <CheckCircle size={16} />
    {borrowingId === book.id ? "Borrowing..." : "Borrow"}
  </button>
        )} */}
     

{/* {book.numberOfBorrowRecords > 0 && (
  <button
    type="button"
    onClick={() => onReturn(book)}
    disabled={returningId === book.id}
    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2] hover:ring-[#c89b5b]/50 disabled:cursor-not-allowed disabled:opacity-60"
  >
    <Clock size={16} />
    {returningId === book.id ? "Returning..." : "Return"}
  </button>
)} */}
        {isBorrowedByUser ? (
  <>
    <button
      type="button"
      disabled
      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-[#10231f]/10 px-4 py-2 text-sm font-black text-[#10231f]/55 ring-1 ring-[#10231f]/10"
    >
      <CheckCircle size={16} />
      Borrowed
    </button>

    <button
      type="button"
      onClick={() => onReturn(book)}
      disabled={returningId === book.id}
      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2] hover:ring-[#c89b5b]/50 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Clock size={16} />
      {returningId === book.id ? "Returning..." : "Return"}
    </button>
  </>
) : book.isAvailable ? (
  <button
    type="button"
    onClick={() => onBorrow(book)}
    disabled={borrowingId === book.id}
    className="inline-flex items-center gap-2 rounded-full bg-[#d6bc92] px-4 py-2 text-sm font-black text-[#10231f] ring-1 ring-[#c89b5b]/45 transition hover:bg-[#10231f] hover:text-[#f7efe2] hover:ring-[#10231f] disabled:cursor-not-allowed disabled:opacity-60"
  >
    <CheckCircle size={16} />
    {borrowingId === book.id ? "Borrowing..." : "Borrow"}
  </button>
) : (
  <button
    type="button"
    disabled
    className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-[#10231f]/10 px-4 py-2 text-sm font-black text-[#10231f]/50 ring-1 ring-[#10231f]/10"
  >
    <AlertCircle size={16} />
    Unavailable
  </button>
)}

        {isAdmin && (
          <button
            type="button"
            onClick={() => onEdit(book)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2]"
          >
            Edit
          </button>
        )}


{isAdmin && (
  <button
    type="button"
    onClick={() => onUpdateAvailability(book)}
    className="inline-flex items-center gap-2 rounded-full bg-[#f7efe2] px-4 py-2 text-sm font-black text-[#10231f] ring-1 ring-[#c89b5b]/35 transition hover:bg-[#c89b5b] hover:text-white"
  >
    <Library size={16} />
    Availability
  </button>
        )}
        
        {isAdmin && (
  <button
    type="button"
    onClick={() => onUpdateFile(book)}
    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#10231f] ring-1 ring-[#10231f]/10 transition hover:bg-[#f7efe2] hover:ring-[#c89b5b]/50"
  >
    <ExternalLink size={16} />
    Update File
  </button>
)}

        {isAdmin && (
          <button
            type="button"
            onClick={() => onDelete(book)}
            disabled={deletingId === book.id}
            className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-600 ring-1 ring-red-100 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deletingId === book.id ? "Deleting..." : "Delete"}
          </button>
        )}

        {book.bookFileUrl &&
        book.bookFileUrl !== "string" &&
        book.bookFileUrl.trim() !== "" ? (
          <button
            type="button"
            onClick={() => onDownload(book)}
            disabled={downloadingId === book.id}
            className="inline-flex items-center gap-2 rounded-full bg-[#10231f] px-4 py-2 text-sm font-black text-[#f7efe2] transition hover:bg-[#183d3d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ExternalLink size={16} />
            {downloadingId === book.id ? "Checking..." : "Download File"}
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-full bg-[#f7efe2] px-4 py-2 text-sm font-black text-[#68756d] ring-1 ring-[#10231f]/10">
            <AlertCircle size={16} />
            File not available
          </div>
        )}
      </div>
    </article>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-[2rem] bg-[#f7efe2]/80 p-6">
      <div className="h-14 w-14 rounded-2xl bg-[#10231f]/10" />
      <div className="mt-6 h-5 w-2/3 rounded-full bg-[#10231f]/10" />
      <div className="mt-4 h-4 w-full rounded-full bg-[#10231f]/10" />
      <div className="mt-3 h-4 w-3/4 rounded-full bg-[#10231f]/10" />
    </div>
  );
}

// toast function
function ToastMessage({
  message,
  type,
  onClose,
}: {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}) {
  return (
    <div className="fixed right-6 top-28 z-[120] animate-[toastSlide_0.35s_ease-out]">
      <div
        className={`flex min-w-[320px] max-w-md items-start gap-3 rounded-[1.5rem] border px-5 py-4 shadow-2xl backdrop-blur ${
          type === "success"
            ? "border-emerald-200 bg-emerald-50/95 text-emerald-800 shadow-emerald-900/10"
            : "border-red-200 bg-red-50/95 text-red-700 shadow-red-900/10"
        }`}
      >
        <div
          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
            type === "success"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {type === "success" ? (
            <CheckCircle size={20} />
          ) : (
            <AlertCircle size={20} />
          )}
        </div>

        <div className="flex-1">
          <p className="text-sm font-black">
            {type === "success" ? "Success" : "Error"}
          </p>

          <p className="mt-1 text-sm font-semibold leading-6">{message}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1 text-current opacity-60 transition hover:bg-white/70 hover:opacity-100"
        >
          <XCircle size={18} />
        </button>
      </div>
    </div>
  );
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
        Books: <span className="font-black text-[#10231f]">{totalCount}</span>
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