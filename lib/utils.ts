import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function formatDateUa(value: string) {
  return new Intl.DateTimeFormat("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(value));
}

export function extractGoogleMapSrc(value: string) {
  const iframeSrc = value.match(/src=["']([^"']+)["']/i)?.[1];
  return iframeSrc ?? value;
}
