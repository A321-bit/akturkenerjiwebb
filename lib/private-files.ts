import type { SupabaseClient } from "@supabase/supabase-js";

// Kişisel veri içeren dosyalar (CV) herkese açık "media" kovasında değil, gizli kovada tutulur.
// Yalnız admin panelinde kısa süreli imzalı bağlantıyla açılır (KVKK m. 12 veri güvenliği).
export const PRIVATE_BUCKET = "ozel";
export const CV_PATH = /^is-basvurulari\/[0-9a-f-]{36}\.(pdf|docx?)$/;

let ready = false;

/** Gizli kova yoksa oluşturur (ilk kullanımda bir kez). */
export async function ensurePrivateBucket(client: SupabaseClient) {
  if (ready) return;
  const { data } = await client.storage.getBucket(PRIVATE_BUCKET);
  if (!data) {
    const { error } = await client.storage.createBucket(PRIVATE_BUCKET, { public: false, fileSizeLimit: "10MB" });
    if (error && !/already exists/i.test(error.message)) throw error;
  } else if (data.public) {
    throw new Error(`"${PRIVATE_BUCKET}" kovası herkese açık; gizli yapılmalı.`);
  }
  ready = true;
}

/** Kayıttaki CV: eski kayıtlarda tam adres, yenilerde gizli kovadaki yol. */
export async function cvLink(client: SupabaseClient, stored: string | null) {
  if (!stored) return null;
  if (/^https?:\/\//.test(stored)) return stored;
  const { data } = await client.storage.from(PRIVATE_BUCKET).createSignedUrl(stored, 60 * 60);
  return data?.signedUrl ?? null;
}
