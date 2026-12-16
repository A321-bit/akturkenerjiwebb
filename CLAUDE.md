@AGENTS.md

## Proje kuralları (Aktürk Enerji)

Bakım, kota ve acil durum rehberi: `docs/BAKIM-REHBERI.md`. Değişiklik yapmadan önce oku.

- Görseller yalnız `lib/imageLoader.ts` (`cdnImage` / `cdnThumb` / `cdnImageUrl`) üzerinden `/gorsel/...` yolundan verilir; Supabase storage adresi koda yazılmaz.
- Herkese açık sayfalar önbellekten verilir: `revalidate` ≥ 3600, `force-dynamic` / `revalidate = 0` / `cache: "no-store"` yok. Veritabanı okuyan fonksiyonlar `lib/data.ts` → `shared()` ile sarılır, hata boş liste olarak dönülmez.
- Admin panelden toplu kaydetme yapılmaz (her kayıt ISR kotası harcar).
- `npm run build` önce `scripts/check-guards.mjs` çalıştırır; kural bozulursa derleme durur. Bu kontrolü kapatma, kodu düzelt.
- Referans (proje) fotoğrafları her zaman `scripts/referans-cerceve/cerceve.py` ile çerçevelenir (Aralık 2026 onaylı tasarım: mavi başlık kutusu, turuncu büyük değer, akturkenerji.com, "kendi elektriğinizi güneşten üretin."). Başka çerçeve tasarımı (eski `scripts/generate-reference-frame*.js`, lacivert şeritli) kullanılmaz. Siteye, reklama ve sosyal medyaya giden referans görselleri bu çerçeveyle hazırlanır.
- Site metinleri profesyonel tonda; teşvik/hibe/devlet desteği/kredi içeriği yok; uydurma fiyat ya da bilgi yok.
