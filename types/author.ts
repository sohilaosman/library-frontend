export type Author = {
  id: number;
  name: string;
  numberOfBooks: number;
};

export type CreateAuthorRequest = {
  name: string;
};

export type UpdateAuthorRequest = {
  authorId: number;
  name: string;
};

export type PaginatedAuthorsResponse = {
  items: Author[];
  totalCount: number;
  pageSize: number;
  currentPage: number;
  totalPages: number;
  nextPageUrl: string | null;
  prevPageUrl: string | null;
};