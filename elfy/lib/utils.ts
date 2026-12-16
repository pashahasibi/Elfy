import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

// This check can be removed, it is just for tutorial purposes
export const hasEnvVars =
  isValidHttpUrl(supabaseUrl) &&
  Boolean(
    supabaseKey &&
      supabaseKey !== "your-publishable-or-anon-key" &&
      supabaseKey.trim().length > 0,
  );
