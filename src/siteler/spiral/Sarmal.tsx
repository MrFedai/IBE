import { motion } from "framer-motion";

const TUR = 3;
const nokta = (t: number) => {
  const a = Math.PI + t * 2 * Math.PI;
  const r = 9 + t * 22;
  return { x: 100 + Math.cos(a) * r, y: 84 + Math.sin(a) * r };
};
const yol = (son: number) => {
  const n = Math.max(2, Math.ceil(son * 48));
  return Array.from({ length: n + 1 }, (_, i) => {
    const p = nokta((son * i) / n);
    return `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }).join("");
};
const TAM = yol(TUR);

export const BOLGELER = ["Planlama", "Risk analizi", "Mühendislik", "Müşteri değerlendirmesi"] as const;

/** Boehm sarmalı: `tur` 0–3 arası ilerleme; her çeyrek bir bölge. */
export function Sarmal({ tur, className }: { tur: number; className?: string }) {
  const p = nokta(tur);
  const bolge = tur >= TUR ? -1 : Math.floor((tur % 1) * 4 + 1e-6);
  const yazi = (i: number) => ({ fontSize: 10.5, fontWeight: bolge === i ? 700 : 400, fill: bolge === i ? "var(--sp-vurgu)" : "var(--sp-soluk)" });
  return (
    <svg viewBox="0 0 200 168" className={className} role="img" aria-label={bolge < 0 ? "Üç döngü tamamlandı" : `Döngü ${Math.floor(tur) + 1}, ${BOLGELER[bolge]}`}>
      <path d="M100 4v160M4 84h192" stroke="var(--sp-cizgi)" />
      <path d={TAM} fill="none" stroke="var(--sp-cizgi)" strokeWidth="3" strokeLinecap="round" />
      {tur > 0 && <path d={yol(tur)} fill="none" stroke="var(--sp-vurgu)" strokeWidth="3" strokeLinecap="round" />}
      <motion.circle initial={false} animate={{ cx: p.x, cy: p.y }} transition={{ duration: 0.4 }} r="5.5" fill="var(--sp-vurgu)" stroke="var(--sp-kagit)" strokeWidth="2" />
      <text x="4" y="12" {...yazi(0)}>Planlama</text>
      <text x="196" y="12" textAnchor="end" {...yazi(1)}>Risk analizi</text>
      <text x="196" y="163" textAnchor="end" {...yazi(2)}>Mühendislik</text>
      <text x="4" y="163" {...yazi(3)}>Değerlendirme</text>
    </svg>
  );
}
