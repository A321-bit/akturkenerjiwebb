import { NextResponse } from "next/server";
import { z } from "zod";
import { SITE_URL } from "@/lib/data";
import { publishAlbum } from "@/lib/social";
import { requireAdmin } from "@/lib/admin-guard";

// Çok fotoğraflı gönderiyi (Facebook albüm, Instagram kaydırmalı) hemen paylaşır.
// Görseller sitenin /gorsel/ yolundaki JPEG dosyaları olmalı.
export const maxDuration = 300;

const schema = z.object({
  caption: z.string().trim().min(1).max(2200),
  images: z
    .array(z.string().refine((u) => u.startsWith(`${SITE_URL}/gorsel/`) && /\.jpe?g$/i.test(u), "Görsel /gorsel/ altında JPEG olmalı."))
    .min(2)
    .max(10),
  platforms: z.array(z.enum(["facebook", "instagram"])).min(1),
});

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  const out = await publishAlbum(parsed.data);
  return NextResponse.json(out, { status: out.errors.length && !out.facebook && !out.instagram ? 502 : 200 });
}
