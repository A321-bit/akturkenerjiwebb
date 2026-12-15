"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

const pad = (n: number) => String(n).padStart(2, "0");

// Süreli kampanya sayacı. Süre dolunca kendini gizler.
export default function CampaignCountdown({ end, label }: { end: string; label: string }) {
  const target = Date.parse(end);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const left = now === null ? null : target - now;
  if (left !== null && left <= 0) return null;

  const total = Math.max(0, Math.floor((left ?? 0) / 1000));
  const parts = [
    { v: Math.floor(total / 86400), l: "Gün" },
    { v: Math.floor((total % 86400) / 3600), l: "Saat" },
    { v: Math.floor((total % 3600) / 60), l: "Dk" },
    { v: total % 60, l: "Sn" },
  ];
  const endLabel = new Date(target).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });

  return (
    <div className="mb-4 rounded-xl bg-[#e8562a] p-3.5 text-white" role="timer" aria-label={`${label}: ${endLabel} tarihine kadar`}>
      <p className="flex items-center gap-1.5 text-[13.5px] font-bold">
        <Clock size={15} /> {label} · {endLabel} tarihine kadar
      </p>
      <div className="mt-2 grid grid-cols-4 gap-2 text-center">
        {parts.map((p) => (
          <div key={p.l} className="rounded-lg bg-white/15 py-1.5">
            <div className="font-display text-[1.4rem] font-bold leading-none tabular-nums">{left === null ? "--" : pad(p.v)}</div>
            <div className="mt-0.5 text-[11.5px] font-medium opacity-90">{p.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
