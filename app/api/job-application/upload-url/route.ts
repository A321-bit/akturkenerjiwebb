import { NextResponse } from "next/server";
import { adminClient } from "@/lib/data";
import { rateLimit } from "@/lib/rate-limit";
import { PRIVATE_BUCKET, ensurePrivateBucket } from "@/lib/private-files";

// CV dosyası tarayıcıdan doğrudan gizli Supabase kovasına yüklenir (imzalı URL ile),
// büyük dosyalar serverless fonksiyon body limitine takılmasın diye.
// Dosya herkese açık değildir; admin panelinde imzalı bağlantıyla açılır.
export async function POST(req: Request) {
  const limited = rateLimit(req, "cv-upload", 5, 10 * 60e3);
  if (limited) return limited;
  const body = await req.json().catch(() => null);
  const filename = typeof body?.filename === "string" ? body.filename : "";
  // Yalnız CV formatları.
  const ext = (filename.includes(".") ? filename.split(".").pop() : "pdf")?.toLowerCase();
  if (!ext || !["pdf", "doc", "docx"].includes(ext)) {
    return NextResponse.json({ error: "Yalnızca PDF, DOC veya DOCX yükleyebilirsiniz." }, { status: 400 });
  }
  const path = `is-basvurulari/${crypto.randomUUID()}.${ext}`;

  const client = adminClient();
  try {
    await ensurePrivateBucket(client);
  } catch (e) {
    console.error("[cv-upload]", e);
    return NextResponse.json({ error: "CV yüklenemedi, lütfen daha sonra tekrar deneyin." }, { status: 500 });
  }
  const { data, error } = await client.storage.from(PRIVATE_BUCKET).createSignedUploadUrl(path);
  if (error || !data) {
    return NextResponse.json({ error: "CV yüklenemedi, lütfen daha sonra tekrar deneyin." }, { status: 500 });
  }

  return NextResponse.json({ bucket: PRIVATE_BUCKET, path: data.path, token: data.token });
}
