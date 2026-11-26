import type { Metadata } from "next";

// Geçici teşekkür sayfası (arama motorlarına kapalı, menüde ve site haritasında yok).
export const metadata: Metadata = {
  title: "Yılın En İyi Mali Müşaviri · Behçet Melih BAĞRIYANIK",
  description: "Aktürk Enerji ailesinden yılın en iyi mali müşavirine teşekkür.",
  robots: { index: false, follow: false },
};

const NAVY = "#0b1f4b";
const YELLOW = "#ffd200";

const CONFETTI = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 0.37) % 6,
  dur: 5 + ((i * 1.3) % 4),
  size: 6 + ((i * 7) % 8),
  color: i % 3 === 0 ? "#ffffff" : i % 2 ? YELLOW : "#1e3a8a",
  rot: (i * 47) % 360,
}));

const CSS = `
@keyframes mm-fall { 0% { transform: translateY(-10vh) rotate(0deg); opacity: 0 } 10% { opacity: 1 } 100% { transform: translateY(110vh) rotate(720deg); opacity: .9 } }
@keyframes mm-pop { 0% { transform: scale(.6); opacity: 0 } 60% { transform: scale(1.08); opacity: 1 } 100% { transform: scale(1) } }
@keyframes mm-shine { 0% { background-position: -200% 0 } 100% { background-position: 200% 0 } }
@keyframes mm-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
.mm-confetti { position: absolute; top: 0; animation: mm-fall linear infinite; border-radius: 2px }
.mm-pop { animation: mm-pop .9s cubic-bezier(.2,.9,.3,1.3) both }
.mm-shine { background: linear-gradient(100deg, ${YELLOW} 20%, #fff7c2 45%, ${YELLOW} 70%); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: mm-shine 3s linear infinite }
.mm-bob { animation: mm-bob 3.2s ease-in-out infinite }
@media (prefers-reduced-motion: reduce) { .mm-confetti, .mm-shine, .mm-bob, .mm-pop { animation: none } }
`;

function Trophy() {
  return (
    <svg viewBox="0 0 200 200" className="mm-bob mx-auto h-40 w-40 drop-shadow-[0_10px_30px_rgba(255,210,0,.45)] sm:h-52 sm:w-52" aria-hidden>
      <defs>
        <linearGradient id="mm-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3a0" />
          <stop offset=".45" stopColor={YELLOW} />
          <stop offset="1" stopColor="#c99700" />
        </linearGradient>
      </defs>
      <path d="M60 30h80v40c0 30-18 52-40 52S60 100 60 70z" fill="url(#mm-gold)" />
      <path d="M60 42H34c0 26 12 40 30 42M140 42h26c0 26-12 40-30 42" fill="none" stroke="url(#mm-gold)" strokeWidth="9" strokeLinecap="round" />
      <rect x="90" y="120" width="20" height="26" fill="url(#mm-gold)" />
      <rect x="66" y="146" width="68" height="14" rx="4" fill="url(#mm-gold)" />
      <rect x="56" y="160" width="88" height="20" rx="5" fill={NAVY} stroke={YELLOW} strokeWidth="3" />
      <text x="100" y="175" textAnchor="middle" fontSize="11" fontWeight="800" fill={YELLOW} letterSpacing="1">2026</text>
      <path d="M100 52l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill={NAVY} opacity=".85" />
    </svg>
  );
}

export default function YilinMaliMusaviri() {
  return (
    <main className="relative isolate overflow-hidden" style={{ background: NAVY }}>
      <style>{CSS}</style>
      {/* sarı-lacivert çizgiler */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.13]"
        style={{ backgroundImage: `repeating-linear-gradient(90deg, ${YELLOW} 0 60px, transparent 60px 120px)` }}
      />
      <div className="absolute inset-0 -z-10" style={{ background: `radial-gradient(60% 50% at 50% 30%, rgba(255,210,0,.22), transparent 70%)` }} />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            className="mm-confetti"
            style={{ left: `${c.left}%`, width: c.size, height: c.size * 0.6, background: c.color, animationDelay: `${c.delay}s`, animationDuration: `${c.dur}s`, transform: `rotate(${c.rot}deg)` }}
          />
        ))}
      </div>

      <section className="mx-auto max-w-4xl px-4 pb-20 pt-14 text-center sm:pt-20">
        <p className="mm-pop inline-block rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em]" style={{ borderColor: YELLOW, color: YELLOW }}>
          Aktürk Enerji Ödülleri · 2026
        </p>
        <div className="mt-8">
          <Trophy />
        </div>
        <h1 className="mm-pop mt-6 text-3xl font-extrabold text-white sm:text-5xl" style={{ animationDelay: ".15s" }}>
          Yılın En İyi Mali Müşaviri
        </h1>
        <p className="mm-pop mt-4 text-2xl font-black tracking-wide sm:text-4xl" style={{ color: YELLOW, animationDelay: ".3s" }}>
          Behçet Melih BAĞRIYANIK
        </p>
        <p className="mm-shine mm-pop mt-8 pr-2 text-[14vw] font-black italic leading-none tracking-tight sm:text-8xl" style={{ animationDelay: ".45s" }}>
          ŞAMPİYON!
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          Sarı-lacivert bir yürek, kuruşu kuruşuna hesap. Beyannameler gol gibi, KDV dengesi kupa gibi.
          Bu sezonun tartışmasız şampiyonu belli!
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            { k: "Beyanname", v: "Zamanında, eksiksiz", e: "⚽" },
            { k: "KDV dengesi", v: "Ofsayta düşmeden", e: "🏆" },
            { k: "Taraftarlık", v: "1907'den beri sarı-lacivert", e: "💛💙" },
          ].map((x, i) => (
            <div
              key={x.k}
              className="mm-pop rounded-2xl border p-5 text-left backdrop-blur"
              style={{ borderColor: "rgba(255,210,0,.35)", background: "rgba(255,255,255,.06)", animationDelay: `${0.6 + i * 0.12}s` }}
            >
              <p className="text-2xl">{x.e}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-widest" style={{ color: YELLOW }}>{x.k}</p>
              <p className="mt-1 text-lg font-semibold text-white">{x.v}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-xl rounded-2xl p-6" style={{ background: YELLOW, color: NAVY }}>
          <p className="text-lg font-extrabold">Teşekkürler Melih Bey!</p>
          <p className="mt-2 text-sm font-medium">
            Bütün yıl rakamlarımızı şampiyon disipliniyle yönettiğiniz için Aktürk Enerji ailesi olarak gönülden teşekkür ederiz.
            Nice şampiyonluklara!
          </p>
        </div>

        <p className="mt-10 text-xs text-white/50">Bu sayfa Aktürk Enerji ailesinden küçük bir teşekkür jestidir.</p>
      </section>
    </main>
  );
}
