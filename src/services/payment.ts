import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getApi, getApiEndpoint } from "../config/environment";
import type {
  CreatePaymentRequest,
  PaymentDto,
  PaymentRequest,
} from "../types/payment";

export async function createPayment(
  body: CreatePaymentRequest,
): Promise<PaymentDto> {
  const response = await fetch(getApiEndpoint("payments"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok)
    throw new Error(`Payment creation failed (${response.status})`);
  return response.json();
}

export async function getPaymentStatus(
  id: number,
): Promise<PaymentDto["status"]> {
  const response = await fetch(getApiEndpoint(`payments/${id}`));
  if (!response.ok)
    throw new Error(`Payment verification failed (${response.status})`);
  const payment: PaymentDto = await response.json();
  return payment.status;
}

export const paymentApi = createApi({
  reducerPath: "accountApi",
  baseQuery: fetchBaseQuery({ baseUrl: getApi() }),
  tagTypes: ["Payments", "Payment"],
  endpoints: (builder) => ({
    getAllPayments: builder.query<PaymentDto[], void>({
      query: () => "/payments",
      providesTags: ["Payments"],
    }),
    findPaymentById: builder.query<PaymentDto, number>({
      query: (id) => `/payments/${id}`,
      providesTags: ["Payment"],
    }),
    createPayment: builder.mutation<PaymentDto, CreatePaymentRequest>({
      query: (body) => ({ url: "/payments", method: "POST", body }),
      invalidatesTags: ["Payment", "Payments"],
    }),
    updatePayment: builder.mutation<
      PaymentDto,
      { id: number; body: PaymentRequest }
    >({
      query: ({ id, body }) => ({
        url: `/payments/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Payment", "Payments"],
    }),
    deletePayment: builder.mutation<void, number>({
      query: (id) => ({ url: `/payments/${id}`, method: "DELETE" }),
      transformResponse: () => undefined,
      invalidatesTags: ["Payment", "Payments"],
    }),
  }),
});

export const {
  useGetAllPaymentsQuery,
  useFindPaymentByIdQuery,
  useCreatePaymentMutation,
  useUpdatePaymentMutation,
  useDeletePaymentMutation,
} = paymentApi;
