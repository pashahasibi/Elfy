import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// Clear container placeholder env vars so .env.local values can take effect.
if (process.env.NEXT_PUBLIC_SUPABASE_URL === "your-project-url") {
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
}
if (
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ===
  "your-publishable-or-anon-key"
) {
  delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
}

const envCandidates = [
  path.join(process.cwd(), ".env.local"),
  path.join(process.cwd(), "elfy", ".env.local"),
];
for (const envPath of envCandidates) {
  if (fs.existsSync(envPath)) {
    process.loadEnvFile(envPath);
    break;
  }
}

const nextConfig: NextConfig = {
  output: "standalone",
};

export default nextConfig;
