import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { hasEnvVars } from "@/lib/utils";

export async function GET() {
  if (!hasEnvVars) {
    return NextResponse.json(
      { ok: false, error: "Supabase environment variables not configured" },
      { status: 500 },
    );
  }

  const supabase = await createClient();

  const [authResult, todoResult] = await Promise.all([
    supabase.auth.getSession(),
    supabase.from("todos").select("id, title").limit(3),
  ]);

  const storageResult = await supabase.storage.listBuckets();

  return NextResponse.json({
    ok: !authResult.error,
    auth: {
      connected: !authResult.error,
      error: authResult.error?.message ?? null,
    },
    database: {
      todosAvailable: !todoResult.error,
      rows: todoResult.data ?? [],
      error: todoResult.error?.message ?? null,
      code: todoResult.error?.code ?? null,
    },
    storage: {
      connected: !storageResult.error,
      error: storageResult.error?.message ?? null,
    },
  });
}
