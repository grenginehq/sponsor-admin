import { configureStore } from "@reduxjs/toolkit";
import { categoryApi } from "../services/category";
import { eventApi } from "../services/event";
import { paymentApi } from "../services/payment";
import { sponsorApi } from "../services/sponsor";

export const store = configureStore({
  reducer: {
    [paymentApi.reducerPath]: paymentApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [eventApi.reducerPath]: eventApi.reducer,
    [sponsorApi.reducerPath]: sponsorApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      paymentApi.middleware,
      categoryApi.middleware,
      eventApi.middleware,
      sponsorApi.middleware,
    ),
});
