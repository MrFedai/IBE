import type { ReactNode } from "react";

/** Elle çizilmiş renkli görsel. Zemini kendindedir; temanın renginden bağımsız her yerde aynı görünür. */
export interface Cizim {
  zemin: string;
  /** 120 birim yüksekliğinde; öğeler 120, tanıtımlar 240 geniş */
  ciz: ReactNode;
  en?: number;
}

export const Resim = ({ cizim }: { cizim: Cizim }) => (
  <svg viewBox={`0 0 ${cizim.en ?? 120} 120`} overflow="visible" aria-hidden>{cizim.ciz}</svg>
);

/** Nesnenin yere düşen gölgesi */
export const Golge = ({ x = 60, y = 102, r = 36 }: { x?: number; y?: number; r?: number }) => <ellipse cx={x} cy={y} rx={r} ry={r / 9} fill="#000" opacity=".14" />;

/** Zemin şeridi; geniş kutuda da kenara kadar uzanır */
export const Yer = ({ y, renk }: { y: number; renk: string }) => <rect x="-400" y={y} width="1040" height="200" fill={renk} />;
