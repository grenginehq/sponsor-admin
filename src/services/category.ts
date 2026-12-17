import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getApi } from "../config/environment";
import type { Category, CategoryRequest } from "../types/category";

export const categoryApi = createApi({
  reducerPath: "categoryApi",
  baseQuery: fetchBaseQuery({ baseUrl: getApi() }),
  tagTypes: ["Categories", "Category"],
  endpoints: (builder) => ({
    getAllCategories: builder.query<Category[], void>({
      query: () => "/categories",
      providesTags: ["Categories"],
    }),
    getCategoryById: builder.query<Category, number>({
      query: (id) => `/categories/${id}`,
      providesTags: ["Category"],
    }),
    createCategory: builder.mutation<Category, CategoryRequest>({
      query: (body) => ({ url: "/categories", method: "POST", body }),
      invalidatesTags: ["Category", "Categories"],
    }),
    updateCategory: builder.mutation<
      Category,
      { id: number; body: CategoryRequest }
    >({
      query: ({ id, body }) => ({
        url: `/categories/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Category", "Categories"],
    }),
    deleteCategory: builder.mutation<void, number>({
      query: (id) => ({ url: `/categories/${id}`, method: "DELETE" }),
      transformResponse: () => undefined,
      invalidatesTags: ["Category", "Categories"],
    }),
  }),
});

export const {
  useGetAllCategoriesQuery,
  useGetCategoryByIdQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;
