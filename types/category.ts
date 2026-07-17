export type Category = {
  id: number;
  name: string;
  description: string;
  numberOfBooks: number;
};

export type CreateCategoryRequest = {
  name: string;
  description: string;
};

export type UpdateCategoryRequest = {
  categoryId: number;
  name: string;
  description?: string;
};
export type PaginatedCategoriesResponse = {
  items: Category[];
  totalCount: number;
  pageSize: number;
  currentPage: number;
  totalPages: number;
  nextPageUrl: string | null;
  prevPageUrl: string | null;
};