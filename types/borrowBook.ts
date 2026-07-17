export type BorrowBook = {
  id: number;
  userId: string;
  userFullName: string;
  bookId: number;
  bookName: string;
  borrowedDate: string;
  dueDate: string;
  returnedDate: string | null;
  isReturned: boolean;
};

export type BorrowBookActionResponse = {
  isSuccess: boolean;
  message: string;
};
export type PaginatedBorrowBooksResponse = {
  items: BorrowBook[];
  totalCount: number;
  pageSize: number;
  currentPage: number;
  totalPages: number;
  nextPageUrl: string | null;
  prevPageUrl: string | null;
};
export type RenewBorrowBookRequest = {
  borrowId: number;
  newDueDate: string;
};