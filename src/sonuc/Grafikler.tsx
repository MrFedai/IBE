import { motion } from "framer-motion";
import { ADIMLAR, TASARIMLAR, TASARIM_ADI, sonlandi, sureYaz, type Olcumler, type TasarimId } from "../olcum/durum";

/** Tek ölçütün üç tasarımdaki değeri. Ölçülmeyen tasarım çubuk yerine bunu yazar. */
export function CubukGrafik({ baslik, yon, degerler, yaz, enCok, bos = () => "Ölçülmedi" }: {
  baslik: string;
  yon: string;
  degerler: Record<TasarimId, number | null>;
  yaz: (n: number) => string;
  /** Sabit ölçek (ör. 5 puan, %100). Verilmezse en büyük değer. */
  enCok?: number;
  /** Değeri olmayan tasarımın yazısı (ör. denendi ama bitmedi: "Tamamlanmadı") */
  bos?: (t: TasarimId) => string;
}) {
  const tavan = enCok ?? Math.max(...TASARIMLAR.map((t) => degerler[t] ?? 0), 1e-9);
  return (
    <figure className="kart flex min-w-0 flex-col p-3">
      <figcaption className="flex items-baseline justify-between gap-2">
        <span className="font-semibold s18">{baslik}</span>
        <span className="text-[0.72rem] text-muted s12">{yon}</span>
      </figcaption>
      <dl className="mt-2 flex flex-1 flex-col justify-evenly gap-1.5">
        {TASARIMLAR.map((t) => {
          const v = degerler[t];
          return (
            <div key={t} className="grid grid-cols-[3.4rem_1fr] items-center gap-2">
              <dt className="text-[0.8rem] text-muted s12">{TASARIM_ADI[t]}</dt>
              <dd className="flex min-w-0 items-center gap-2">
                {v === null ? (
                  <span className="text-[0.8rem] text-muted s18">{bos(t)}</span>
                ) : (
                  <>
                    <span className="flex h-3.5 min-w-0 flex-1 border-l border-line2">
                      <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }} className="h-full origin-left rounded-r-[4px]" style={{ width: `${Math.min(100, (v / tavan) * 100)}%`, background: `var(--${t})` }} />
                    </span>
                    <span className="w-12 shrink-0 text-right tabular-nums text-[0.9rem] font-semibold s18">{yaz(v)}</span>
                  </>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </figure>
  );
}

const ADIM_MS = [5, 10, 15, 30, 60, 120, 300, 600].map((s) => s * 1000);

/** Tek katılımcının adımlara varış zamanı: dik çizgi hızlı, uzun yatay çizgi takılma demek. */
export function AdimGrafigi({ olcumler }: { olcumler: Olcumler }) {
  const cizilen = TASARIMLAR.filter((t) => sonlandi(olcumler[t]));
  const G = 560, Y = 250, SOL = 150, SAG = 14, UST = 12, ALT = 26;
  const son = Math.max(...cizilen.map((t) => olcumler[t].birikenMs), 1000);
  const aralik = ADIM_MS.find((a) => son / a <= 6) ?? 1_200_000;
  const x = (ms: number) => SOL + (ms / son) * (G - SOL - SAG);
  const y = (n: number) => UST + ((6 - n) / 5) * (Y - UST - ALT);

  return (
    <figure className="kart flex min-w-0 flex-col p-3">
      <figcaption>
        <span className="font-semibold s18">Adım adım ilerleme</span>
        <span className="block text-[0.78rem] text-muted s12">Uzun yatay çizgi, o adımda takılındığını gösterir.</span>
      </figcaption>
      {cizilen.length === 0 ? (
        <p className="grid flex-1 place-items-center py-8 text-muted">Görev bitince burada görünür.</p>
      ) : (
        <>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.82rem] s12">
            {cizilen.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="h-0.5 w-5 rounded-full" style={{ background: `var(--${t})` }} />
                {TASARIM_ADI[t]} <span className="tabular-nums text-muted">{sureYaz(olcumler[t].birikenMs)}{olcumler[t].durum === "birakildi" && ", bırakıldı"}</span>
              </li>
            ))}
          </ul>
          <svg viewBox={`0 0 ${G} ${Y}`} className="mt-1 min-h-0 w-full flex-1 sunum:max-h-[60vh]" role="img" aria-label="Adımlara varış süreleri; değerler tabloda da var">
            {ADIMLAR.map((a, i) => (
              <g key={a}>
                <line x1={SOL} x2={G - SAG} y1={y(i + 1)} y2={y(i + 1)} stroke="var(--line)" />
                <text x={SOL - 8} y={y(i + 1) + 4} textAnchor="end" fontSize="11.5" fill="var(--muted)">{a}</text>
              </g>
            ))}
            {Array.from({ length: Math.floor(son / aralik) + 1 }, (_, i) => (
              <text key={i} x={x(i * aralik)} y={Y - 6} textAnchor="middle" fontSize="11" fill="var(--muted)" className="tabular-nums">{sureYaz(i * aralik)}</text>
            ))}
            {cizilen.map((t) => {
              const o = olcumler[t];
              const noktalar = Object.entries(o.adimlar).map(([n, ms]) => [Number(n), ms] as const).sort((a, b) => a[0] - b[0]);
              let yol = "";
              noktalar.forEach(([n, ms], i) => { yol += i === 0 ? `M${x(ms)} ${y(n)}` : `H${x(ms)}V${y(n)}`; });
              const sonN = noktalar[noktalar.length - 1]?.[0] ?? 1;
              if (o.durum === "birakildi") yol += `H${x(o.birikenMs)}`;
              return (
                <g key={t}>
                  <path d={yol} fill="none" stroke={`var(--${t})`} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                  <circle cx={x(o.birikenMs)} cy={y(sonN)} r="5" fill={`var(--${t})`} stroke="var(--surface)" strokeWidth="2" />
                </g>
              );
            })}
          </svg>
        </>
      )}
    </figure>
  );
}
