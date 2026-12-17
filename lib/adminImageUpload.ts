// Admin panelindeki tüm fotoğraf yüklemeleri (tek görsel, galeri, blog editörü) bu fonksiyondan geçer.
// Fotoğraf tarayıcıda "-opt.webp" + "-opt-800.webp" olarak sıkıştırılıp doğrudan Storage'a yüklenir;
// böylece mağaza ve referans sayfaları telefonda tam boy JPEG indirmez. WebP üretilemezse eski
// tek dosyalı JPEG yoluna döner.
import { supabasePublic } from "@/lib/supabase";
import { encodeImageVariants, processImageForUpload } from "@/lib/imageProcessing";

async function signedUpload(body: Record<string, unknown>) {
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error ?? "Yükleme başlatılamadı.");
  return json;
}

export async function uploadAdminImage(file: File, opts: { watermark?: boolean } = {}): Promise<string> {
  const media = supabasePublic.storage.from("media");

  const variants = await encodeImageVariants(file, opts).catch(() => null);
  if (variants) {
    const s = await signedUpload({ variants: true });
    const [a, b] = await Promise.all([
      media.uploadToSignedUrl(s.full.path, s.full.token, variants.full, { contentType: "image/webp" }),
      media.uploadToSignedUrl(s.small.path, s.small.token, variants.small, { contentType: "image/webp" }),
    ]);
    if (a.error || b.error) throw a.error ?? b.error;
    return s.publicUrl as string;
  }

  const processed = await processImageForUpload(file, opts);
  const s = await signedUpload({ filename: processed.name });
  const { error } = await media.uploadToSignedUrl(s.path, s.token, processed);
  if (error) throw error;
  return s.publicUrl as string;
}
