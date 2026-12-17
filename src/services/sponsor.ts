import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getApi } from "../config/environment";
import type { SponsorDto, SponsorRequest } from "../types/sponsor";

export const sponsorApi = createApi({
  reducerPath: "sponsorApi",
  baseQuery: fetchBaseQuery({ baseUrl: getApi() }),
  tagTypes: ["Sponsors", "Sponsor"],
  endpoints: (builder) => ({
    getAllSponsors: builder.query<SponsorDto[], void>({
      query: () => "/sponsors",
      providesTags: ["Sponsors"],
    }),
    findSponsorById: builder.query<SponsorDto, number>({
      query: (id) => `/sponsors/${id}`,
      providesTags: ["Sponsor"],
    }),
    createSponsor: builder.mutation<SponsorDto, SponsorRequest>({
      query: (body) => ({ url: "/sponsors", method: "POST", body }),
      invalidatesTags: ["Sponsor", "Sponsors"],
    }),
    updateSponsor: builder.mutation<
      SponsorDto,
      { id: number; body: SponsorRequest }
    >({
      query: ({ id, body }) => ({
        url: `/sponsors/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Sponsor", "Sponsors"],
    }),
    deleteSponsor: builder.mutation<void, number>({
      query: (id) => ({ url: `/sponsors/${id}`, method: "DELETE" }),
      transformResponse: () => undefined,
      invalidatesTags: ["Sponsor", "Sponsors"],
    }),
  }),
});

export const {
  useGetAllSponsorsQuery,
  useFindSponsorByIdQuery,
  useCreateSponsorMutation,
  useUpdateSponsorMutation,
  useDeleteSponsorMutation,
} = sponsorApi;
