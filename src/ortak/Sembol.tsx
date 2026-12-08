import type { TasarimId } from "../olcum/durum";

/** Yöntemin akışını anlatan küçük işaret: basamak · sarmal · döngü */
export function Sembol({ id, className }: { id: TasarimId; className?: string }) {
  const ortak = { fill: "none", stroke: `var(--${id})`, strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {id === "selale" && <path {...ortak} d="M4 6h7v6h7v6h7v8m-3.5-3.5L25 26l3.5-3.5" />}
      {id === "spiral" && <path {...ortak} d="M16 16c0-2 3-2 3 .5 0 3.500-6.500 3.500-6.500-1 0-6 11-6 11 1.500 0 8-15.500 8-15.500-2C8 4.500 28 4 28 17.500" />}
      {id === "cevik" && <path {...ortak} d="M26 13A10.500 10.500 0 0 0 6.500 11.500M6 5.500v6h6M6 19a10.500 10.500 0 0 0 19.500 1.500M26 26.500v-6h-6" />}
    </svg>
  );
}
