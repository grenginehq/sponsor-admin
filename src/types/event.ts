import type { Category } from './category';

export type Event = {
  id: number;
  name: string | null;
  totalAmount: number | null;
  raisedAmount: number | null;
  category: Category | null;
  description: string | null;
  noOfSponsors: number | null;
  date: string | null;
  organizer: string | null;
  image: string | null;
};

export type EventRequest = Omit<Event, 'id' | 'category'> & {
  category?: Pick<Category, 'id'> | null;
};
