import type { ImageSourcePropType } from 'react-native';

export type SponsorEvent = {
  id: string;
  title: string;
  description: string;
  categories: readonly string[];
  label: string;
  image?: ImageSourcePropType;
  organizer: string;
  raised: number;
  goal: number;
  sponsors: number;
  deadline?: string;
  appealLabel?: string;
  verifiedOrganizer?: boolean;
};

export type EventCategory = {
  id?: number;
  category: string;
  title: string;
  summary: string;
  status?: string;
  featured?: boolean;
};

export type DonationCurrency = 'USD' | 'GBP' | 'EUR';
