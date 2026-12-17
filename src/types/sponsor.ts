export type SponsorDto = {
  id: number;
  firstName: string | null;
  lastName: string | null;
  emailAddress: string | null;
  mobileNumber: string | null;
};

export type SponsorRequest = {
  firstName: string;
  lastName: string;
  emailAddress: string;
  mobileNumber?: string | null;
};
