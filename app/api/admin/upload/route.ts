import { NextResponse } from "next/server";
import { adminClient } from "@/lib/data";
import { requireAdmin } from "@/lib/admin-guard";

// Dosya, bu route'a değil doğrudan tarayıcıdan Supabase Storage'a yüklenir
// (imzalı URL ile). Vercel'in serverless fonksiyonlarında ~4.5MB request body
// limiti var; drone/kamera fotoğrafları bunu kolayca aşıp "yükleme reddedildi"
// hatasına yol açıyordu. Bu route artık sadece küçük bir JSON isteğiyle imzalı
// yükleme URL'i üretiyor, büyük dosya asla bu fonksiyondan geçmiyor.
//
// { variants: true }: fotoğraf için aynı adlı iki kopya ("-opt.webp" tam boy +
// "-opt-800.webp" küçük kopya) için imzalı URL döner. lib/imageLoader telefonlarda
// ve küçük resimlerde 800'lük kopyayı seçer; bu yüzden fotoğraflar hep çift yüklenir.
export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  const client = adminClient();
  const bucket = client.storage.from("media");

  if (body?.variants === true) {
    const id = crypto.randomUUID();
    const paths = { full: `${id}-opt.webp`, small: `${id}-opt-800.webp` };
    const [full, small] = await Promise.all([bucket.createSignedUploadUrl(paths.full), bucket.createSignedUploadUrl(paths.small)]);
    if (full.error || small.error || !full.data || !small.data) {
      return NextResponse.json(
        { error: (full.error ?? small.error)?.message ?? "İmzalı yükleme URL'i oluşturulamadı." },
        { status: 500 }
      );
    }
    return NextResponse.json({
      full: { path: full.data.path, token: full.data.token },
      small: { path: small.data.path, token: small.data.token },
      publicUrl: bucket.getPublicUrl(paths.full).data.publicUrl,
    });
  }

  const filename = typeof body?.filename === "string" ? body.filename : "";
  const ext = filename.includes(".") ? filename.split(".").pop() : "jpg";
  const path = `${crypto.randomUUID()}.${ext}`;

  const { data, error } = await bucket.createSignedUploadUrl(path);
  if (error || !data) {
    return NextResponse.json(
      { error: error?.message ?? "İmzalı yükleme URL'i oluşturulamadı." },
      { status: 500 }
    );
  }

  const { data: pub } = bucket.getPublicUrl(path);
  return NextResponse.json({ path: data.path, token: data.token, publicUrl: pub.publicUrl });
}
