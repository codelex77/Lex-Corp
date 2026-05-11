import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-BW", {
    style: "currency",
    currency: "BWP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-BW", {
    dateStyle: "medium",
  }).format(new Date(date));
}

export function formatDateTime(date: Date | string): string {
  return new Intl.DateTimeFormat("en-BW", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export function getRelativeTime(date: Date | string): string {
  const now = new Date();
  const then = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (diffInSeconds < 60) return "Just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  return formatDate(date);
}

export const CATEGORIES = [
  { value: "plumbing", label: "Plumbing", icon: "Wrench" },
  { value: "electrical", label: "Electrical", icon: "Zap" },
  { value: "cleaning", label: "Cleaning", icon: "Sparkles" },
  { value: "gardening", label: "Gardening", icon: "Flower2" },
  { value: "painting", label: "Painting", icon: "Paintbrush" },
  { value: "carpentry", label: "Carpentry", icon: "Hammer" },
  { value: "moving", label: "Moving", icon: "Truck" },
  { value: "beauty", label: "Beauty", icon: "Scissors" },
  { value: "catering", label: "Catering", icon: "UtensilsCrossed" },
  { value: "other", label: "Other", icon: "Circle" },
] as const;

export const BOOKING_STATUSES = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
  confirmed: { label: "Confirmed", color: "bg-blue-100 text-blue-800" },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-800" },
  completed: { label: "Completed", color: "bg-green-100 text-green-800" },
  cancelled: { label: "Cancelled", color: "bg-gray-100 text-gray-800" },
} as const;

export const LOCATIONS = [
  "Gaborone",
  "Francistown",
  "Molepolole",
  "Selebi-Phikwe",
  "Maun",
  "Serowe",
  "Kanye",
  "Ramotswa",
  "Lobatse",
  "Tsabong",
  "Kuwazulu",
  "Mochudi",
] as const;