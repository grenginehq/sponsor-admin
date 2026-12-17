import type { Route } from "../types/component";
import foodBankImage from "../assets/images/foodbank.jpg";
import type { Event } from "../types/event";
export const routes: Route[] = [
  {
    text: "Dashboard",
    path: "/",
    icon: "dashboard",
  },
  {
    text: "Payments",
    path: "/payments",
    icon: "payments",
  },
  {
    text: "Sponsor Categories",
    path: "/sponsor-categories",
    icon: "categoriesCard",
  },
  {
    text: "Sponsor Events",
    path: "/sponsor-events",
    icon: "sponsorEvents",
  },
  {
    text: "Users",
    path: "/users",
    icon: "users",
  },
];

export const payments = [
  {
    date: "2026-08-10",
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    totalAmount: 12000,
    status: "Success",
    currency: "GBP",
  },
  {
    date: "2026-08-11",
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    totalAmount: 30000,
    status: "Success",
    currency: "GBP",
  },
  {
    date: "2026-08-12",
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    totalAmount: 35000,
    status: "Success",
    currency: "GBP",
  },
  {
    date: "2026-08-13",
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    totalAmount: 25000,
    status: "Success",
    currency: "GBP",
  },
  {
    date: "2026-08-14",
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    totalAmount: 30000,
    status: "Success",
    currency: "GBP",
  },
];

export const users = [
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
  {
    name: "Sarah Opoku",
    email: "sarahopoku@gmail.com",
    countryCode: "+44",
    mobileNumber: "7087456799",
  },
];

export const events: Event[] = [
  {
    category: "Medical",
    image: foodBankImage,
    title: "Bethseda Community Food Bank",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    date: "Mondays (except Bank Holidays)",
    totalAmount: 10000,
    totalReceived: 7500,
    currency: "GBP",
  },
  {
    category: "Medical",
    image: foodBankImage,
    title: "Bethseda Community Food Bank",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    date: "Mondays (except Bank Holidays)",
    totalAmount: 10000,
    totalReceived: 7500,
    currency: "GBP",
  },
  {
    category: "Medical",
    image: foodBankImage,
    title: "Bethseda Community Food Bank",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    date: "Mondays (except Bank Holidays)",
    totalAmount: 10000,
    totalReceived: 7500,
    currency: "GBP",
  },
  {
    category: "Medical",
    image: foodBankImage,
    title: "Bethseda Community Food Bank",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    date: "Mondays (except Bank Holidays)",
    totalAmount: 10000,
    totalReceived: 7500,
    currency: "GBP",
  },
  {
    category: "Medical",
    image: foodBankImage,
    title: "Bethseda Community Food Bank",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    date: "Mondays (except Bank Holidays)",
    totalAmount: 10000,
    totalReceived: 7500,
    currency: "GBP",
  },
  {
    category: "Medical",
    image: foodBankImage,
    title: "Bethseda Community Food Bank",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    date: "Mondays (except Bank Holidays)",
    totalAmount: 10000,
    totalReceived: 7500,
    currency: "GBP",
  },
];

export const categories = [
  { name: "Medical", id: 1 },
  { name: "Burial", id: 2 },
  { name: "Banquet", id: 3 },
  { name: "Naming Ceremony", id: 4 },
  { name: "Cycle Marathon", id: 5 },
];
