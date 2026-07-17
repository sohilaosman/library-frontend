// import { api } from "@/lib/api";
// import { Book, PaginatedBooksResponse, BookActionResponse } from "@/types/book";

// export const bookService = {
//   getAll: async () => {
//     const response = await api.get<Book[]>("/Books");
//     return response.data;
//   },

//   getPaginated: async (pageNumber: number, pageSize: number) => {
//     const response = await api.get<PaginatedBooksResponse>(
//       `/Books/pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`
//     );

//     return response.data;
//   },

//   getById: async (id: number) => {
//     const response = await api.get<Book>(`/Books/${id}`);
//     return response.data;
//   },

//   searchByName: async (bookName: string) => {
//     const response = await api.get<Book[]>(
//       `/Books/search?bookName=${encodeURIComponent(bookName)}`
//     );

//     return response.data;
//   },

//   downloadFile: async (id: number) => {
//     const response = await api.get(`/Books/${id}/download`, {
//       responseType: "blob",
//     });

//     return response.data;
//   },

//   create: async (data: FormData) => {
//     const response = await api.post<BookActionResponse>("/Books", data, {
//       headers: {
//         "Content-Type": "multipart/form-data",
//       },
//     });

//     return response.data;
//   },
// };

import { api } from "@/lib/api";
import { Book, PaginatedBooksResponse, BookActionResponse } from "@/types/book";

export const bookService = {
  getAll: async () => {
    const response = await api.get<Book[]>("/Books");
    return response.data;
  },


getAvailable: async () => {
  const response = await api.get<Book[]>("/Books/available");
  return response.data;
},


  getPaginated: async (pageNumber: number, pageSize: number) => {
    const response = await api.get<PaginatedBooksResponse>(
      `/Books/pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );

    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<Book>(`/Books/${id}`);
    return response.data;
  },

  searchByName: async (bookName: string) => {
    const response = await api.get<Book[]>(
      `/Books/search?bookName=${encodeURIComponent(bookName)}`
    );

    return response.data;
  },

  downloadFile: async (id: number) => {
    const response = await api.get(`/Books/${id}/download`, {
      responseType: "blob",
    });

    return response.data;
  },

  create: async (data: FormData) => {
    const response = await api.post<BookActionResponse>("/Books", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },

  update: async (
    id: number,
    data: {
      bookId: number;
      name: string;
      description: string;
      publicationYear: number;
    }
  ) => {
    const response = await api.put<BookActionResponse>(`/Books/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete<BookActionResponse>(`/Books/${id}`);
    return response.data;
  },
  
  borrow: async (id: number, dueDate: string) => {
  const response = await api.post<BookActionResponse>(`/Books/${id}/borrow`, {
    bookId: id,
    dueDate,
  });

  return response.data;
},
returnBook: async (id: number) => {
  const response = await api.post<BookActionResponse>(`/Books/${id}/return`);
  return response.data;
},
updateAvailability: async (
  id: number,
  data: {
    bookId: number;
    numberOfAvailableBook: number;
  }
) => {
  const response = await api.patch<BookActionResponse>(
    `/Books/${id}/availability`,
    data
  );

  return response.data;
},
// upload file for admin only
updateFile: async (id: number, data: FormData) => {
  const response = await api.patch<BookActionResponse>(
    `/Books/${id}/file`,
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
},
};