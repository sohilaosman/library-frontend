// import { api } from "@/lib/api";
// import { BorrowBook, PaginatedBorrowBooksResponse,RenewBorrowBookRequest,
// BorrowBookActionResponse, } from "@/types/borrowBook";

// export const borrowBookService = {
//   getById: async (id: number) => {
//     const response = await api.get<BorrowBook>(`/BorrowBooks/${id}`);
//     return response.data;
//     },
//      getPaginated: async (pageNumber: number, pageSize: number) => {
//     const response = await api.get<PaginatedBorrowBooksResponse>(
//       `/BorrowBooks/pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`
//     );

//     return response.data;
//   },
//   getOverdue: async () => {
//   const response = await api.get<BorrowBook[]>("/BorrowBooks/overdue");
//   return response.data;
//     },
//   getReturned: async () => {
//   const response = await api.get<BorrowBook[]>("/BorrowBooks/returned");
//   return response.data;
//     },
//   getByUserId: async (userId: string) => {
//   const response = await api.get<BorrowBook[]>(
//     `/BorrowBooks/user/${encodeURIComponent(userId)}`
//   );

//   return response.data;
//   },
//   renew: async (id: number, data: RenewBorrowBookRequest) => {
//   const response = await api.patch<BorrowBookActionResponse>(
//     `/BorrowBooks/${id}/renew`,
//     data
//   );

//   return response.data;
//   },
  
// };

import { api } from "@/lib/api";
import {
  BorrowBook,
  PaginatedBorrowBooksResponse,
  RenewBorrowBookRequest,
  BorrowBookActionResponse,
} from "@/types/borrowBook";

export const borrowBookService = {
  getAll: async () => {
    const response = await api.get<BorrowBook[]>("/BorrowBooks");
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<BorrowBook>(`/BorrowBooks/${id}`);
    return response.data;
  },

  getPaginated: async (pageNumber: number, pageSize: number) => {
    const response = await api.get<PaginatedBorrowBooksResponse>(
      `/BorrowBooks/pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );

    return response.data;
  },

  getOverdue: async () => {
    const response = await api.get<BorrowBook[]>("/BorrowBooks/overdue");
    return response.data;
  },

  getReturned: async () => {
    const response = await api.get<BorrowBook[]>("/BorrowBooks/returned");
    return response.data;
  },

  getByUserId: async (userId: string) => {
    const response = await api.get<BorrowBook[]>(
      `/BorrowBooks/user/${encodeURIComponent(userId)}`
    );

    return response.data;
  },

  renew: async (id: number, data: RenewBorrowBookRequest) => {
    const response = await api.patch<BorrowBookActionResponse>(
      `/BorrowBooks/${id}/renew`,
      data
    );

    return response.data;
  },
};