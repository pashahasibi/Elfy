import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Combineert Tailwind-klassen en lost conflicten tussen klassen op. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
