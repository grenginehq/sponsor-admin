import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getApi } from "../config/environment";
import type { Event, EventRequest } from "../types/event";

export const eventApi = createApi({
  reducerPath: "eventApi",
  baseQuery: fetchBaseQuery({ baseUrl: getApi() }),
  tagTypes: ["Events", "Event"],
  endpoints: (builder) => ({
    getAllEvents: builder.query<Event[], void>({
      query: () => "/events",
      providesTags: ["Events"],
    }),
    getEventById: builder.query<Event, number>({
      query: (id) => `/events/${id}`,
      providesTags: ["Event"],
    }),
    createEvent: builder.mutation<Event, EventRequest>({
      query: (body) => ({ url: "/events", method: "POST", body }),
      invalidatesTags: ["Event", "Events"],
    }),
    updateEvent: builder.mutation<Event, { id: number; body: EventRequest }>({
      query: ({ id, body }) => ({
        url: `/events/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Event", "Events"],
    }),
    deleteEvent: builder.mutation<void, number>({
      query: (id) => ({ url: `/events/${id}`, method: "DELETE" }),
      transformResponse: () => undefined,
      invalidatesTags: ["Event", "Events"],
    }),
  }),
});

export const {
  useGetAllEventsQuery,
  useGetEventByIdQuery,
  useCreateEventMutation,
  useUpdateEventMutation,
  useDeleteEventMutation,
} = eventApi;
