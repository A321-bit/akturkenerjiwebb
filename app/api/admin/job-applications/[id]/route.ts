import { NextResponse } from "next/server";
import { adminClient } from "@/lib/data";
import { requireAdmin } from "@/lib/admin-guard";
import { CV_PATH, PRIVATE_BUCKET } from "@/lib/private-files";

const LEGACY_CV = /\/storage\/v1\/object\/public\/media\/(is-basvurulari\/[^?#]+)$/;

// Başvuru silinince CV dosyası da silinir (KVKK: silme talebi ve saklama süresi sonu).
export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await ctx.params;
  const client = adminClient();
  const { data: row } = await client.from("job_applications").select("cv_url").eq("id", id).maybeSingle();
  const { error } = await client.from("job_applications").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const cv: string | null = row?.cv_url ?? null;
  if (cv && CV_PATH.test(cv)) await client.storage.from(PRIVATE_BUCKET).remove([cv]);
  else {
    const legacy = cv?.match(LEGACY_CV)?.[1];
    if (legacy) await client.storage.from("media").remove([decodeURIComponent(legacy)]);
  }
  return NextResponse.json({ ok: true });
}
