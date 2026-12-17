import type { Event } from './event';

export type CategoryRequest = {
  name: string;
  description: string;
};

export type Category = {
  id: number;
  name: string | null;
  description: string | null;
  events: Event[] | null;
};
