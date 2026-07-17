import { api } from "@/lib/api";
import {
  Category,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  PaginatedCategoriesResponse,

} from "@/types/category";
import { Book } from "@/types/book";
import { Author } from "@/types/author";

export const categoryService = {
  getAll: async () => {
    const response = await api.get<Category[]>("/Categories");
    return response.data;
  },


getPaginated: async (pageNumber: number, pageSize: number) => {
  const response = await api.get<PaginatedCategoriesResponse>(
    `/Categories/pagination?pageNumber=${pageNumber}&PageSize=${pageSize}`
  );

  return response.data;
},

  getById: async (id: number) => {
    const response = await api.get<Category>(`/Categories/${id}`);
    return response.data;
  },

  create: async (data: CreateCategoryRequest) => {
    const response = await api.post<Category>("/Categories", data);
    return response.data;
  },

  update: async (id: number, data: UpdateCategoryRequest) => {
    const response = await api.put<Category>(`/Categories/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/Categories/${id}`);
    return response.data;
  },
  getBooksByCategory: async (categoryName: string) => {
  const response = await api.get<Book[]>(
    `/Categories/${encodeURIComponent(categoryName)}/books`
  );

  return response.data;
  },
  getAuthorsByCategory: async (categoryName: string) => {
  const response = await api.get<Author[]>(
    `/Categories/${encodeURIComponent(categoryName)}/authors`
  );

  return response.data;
},

};