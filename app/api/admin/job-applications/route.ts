import { NextResponse } from "next/server";
import { adminClient } from "@/lib/data";
import { requireAdmin } from "@/lib/admin-guard";
import { cvLink } from "@/lib/private-files";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const client = adminClient();
  const { data, error } = await client
    .from("job_applications")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  // CV'ler gizli kovada: panelde 1 saat geçerli imzalı bağlantıyla açılır.
  const rows = await Promise.all(data.map(async (r) => ({ ...r, cv_url: await cvLink(client, r.cv_url) })));
  return NextResponse.json(rows);
}
