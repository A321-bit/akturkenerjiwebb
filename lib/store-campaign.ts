// Mağaza ürünlerinde süreli kampanya (geri sayım). Fiyat veritabanında elle
// ayarlanır; burası yalnızca hangi üründe, ne zamana kadar sayaç gösterileceğini
// belirler. Süre bitince sayaç kendiliğinden kaybolur (fiyatı eski haline
// döndürmek ayrıca yapılır).

export type StoreCampaign = {
  /** Bitiş anı (Türkiye saati). */
  end: string;
  label: string;
};

export const STORE_CAMPAIGNS: Record<string, StoreCampaign> = {
  "10-kw-on-grid-gunes-paneli-paketi": { end: "2026-12-31T23:59:59+03:00", label: "Yılın son kampanyası" },
  "15-kw-on-grid-gunes-paneli-paketi": { end: "2026-12-31T23:59:59+03:00", label: "Yılın son kampanyası" },
};

export function campaignFor(slug: string): StoreCampaign | undefined {
  const c = STORE_CAMPAIGNS[slug];
  return c && Date.parse(c.end) > Date.now() ? c : undefined;
}
