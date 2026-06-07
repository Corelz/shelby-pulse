import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getStatusBg(status: string): string {
  switch (status) {
    case "online":
    case "confirmed":
    case "good":
      return "bg-emerald-400/10 text-emerald-400 border-emerald-400/20";
    case "degraded":
    case "warning":
    case "pending":
      return "bg-amber-400/10 text-amber-400 border-amber-400/20";
    case "offline":
    case "failed":
    case "critical":
      return "bg-red-400/10 text-red-400 border-red-400/20";
    default:
      return "bg-slate-400/10 text-slate-400 border-slate-400/20";
  }
}
