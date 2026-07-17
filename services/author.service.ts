import { api } from "@/lib/api";
import {
  Author,
  CreateAuthorRequest,
  UpdateAuthorRequest,
  PaginatedAuthorsResponse,
} from "@/types/author";

import { Book } from "@/types/book";

export const authorService = {
  getAll: async () => {
    const response = await api.get<Author[]>("/Authors");
    return response.data;
  },

  getPaginated: async (pageNumber: number, pageSize: number) => {
    const response = await api.get<PaginatedAuthorsResponse>(
      `/Authors/pagination?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );

    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<Author>(`/Authors/${id}`);
    return response.data;
  },

  create: async (data: CreateAuthorRequest) => {
    const response = await api.post<number>("/Authors", data);
    return response.data;
  },

  update: async (id: number, data: UpdateAuthorRequest) => {
    const response = await api.put(`/Authors/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/Authors/${id}`);
    return response.data;
  },

  getBooksByAuthor: async (authorName: string) => {
  const response = await api.get<Book[]>(
    `/Authors/${encodeURIComponent(authorName)}/books`
  );

  return response.data;
},
};