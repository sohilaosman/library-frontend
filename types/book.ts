export type Book = {
  id: number;
  name: string;
  description: string;
  publicationYear: number;
  numberOfAvailableBook: number;
  isAvailable: boolean;
  bookFileUrl: string;
  authorName: string;
  categoryName: string;
  numberOfBorrowRecords: number;
};
export type PaginatedBooksResponse = {
  items: Book[];
  totalCount: number;
  pageSize: number;
  currentPage: number;
  totalPages: number;
  nextPageUrl: string | null;
  prevPageUrl: string | null;
};
export type CreateBookRequest = {
  name: string;
  description: string;
  bookFile: File | null;
  publicationYear: number;
  numberOfAvailableBook: number;
  authorId: number;
  categoryId: number;
};

export type BookActionResponse = {
  isSuccess: boolean;
  message: string;
};

export type UpdateBookRequest = {
  bookId: number;
  name: string;
  description: string;
  publicationYear: number;
};