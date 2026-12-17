import type { Event } from './event';
import type { SponsorDto } from './sponsor';

export type PaymentStatus =
  | 'UNPAID'
  | 'PENDING'
  | 'PAID'
  | 'FAILED'
  | 'CANCELLED'
  | 'REFUNDED';

type EntityReference = { id: number };

export type PaymentDto = {
  id: number;
  reference: string | null;
  checkoutId: string | null;
  hostedCheckoutUrl?: string | null;
  hosted_checkout_url?: string | null;
  status: PaymentStatus | null;
  sponsor: SponsorDto | null;
  event: Event | null;
  paymentMethod: string | null;
  amount: number | null;
  currency: string | null;
  date: string;
};

export type PaymentRequest = {
  reference?: string | null;
  status?: PaymentStatus | null;
  sponsor?: EntityReference | null;
  event?: EntityReference | null;
  paymentMethod?: string | null;
  amount?: number | null;
  currency?: string | null;
};

export type CreatePaymentRequest = PaymentRequest & {
  reference: string;
  amount: number;
  currency: string;
};
