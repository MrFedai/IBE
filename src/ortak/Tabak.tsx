import type { ReactNode } from "react";

/** Ürünlerin tepeden görünen çizimleri. Üç sitede aynı çizim kullanılır; ağ ve görsel dosyası gerekmez. */
const Kase = ({ ic, kenar = "#F4F1EA" }: { ic: string; kenar?: string }) => (
  <>
    <circle cx="60" cy="60" r="50" fill={kenar} />
    <circle cx="60" cy="60" r="50" fill="none" stroke="#000" strokeOpacity=".1" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="40" fill={ic} />
    <circle cx="60" cy="60" r="40" fill="none" stroke="#000" strokeOpacity=".14" strokeWidth="2" />
  </>
);

const Duz = () => (
  <>
    <circle cx="60" cy="60" r="54" fill="#F4F1EA" />
    <circle cx="60" cy="60" r="54" fill="none" stroke="#000" strokeOpacity=".1" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="40" fill="#FBF9F5" stroke="#000" strokeOpacity=".07" strokeWidth="1.5" />
  </>
);

const Pilav = ({ x, y, r = 17 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#FFF6DC" stroke="#E4D3A2" strokeWidth="1.5" />
    {Array.from({ length: 11 }, (_, i) => {
      const a = i * 2.4;
      const u = r * 0.78 * Math.sqrt((i + 0.5) / 11);
      return (
        <ellipse key={i} cx={x + Math.cos(a) * u} cy={y + Math.sin(a) * u} rx="3" ry="1.2" fill="#EBDCAF" transform={`rotate(${i * 47} ${x + Math.cos(a) * u} ${y + Math.sin(a) * u})`} />
      );
    })}
  </g>
);

const Dagit = ({ n, r, cx = 60, cy = 60, ciz }: { n: number; r: number; cx?: number; cy?: number; ciz: (x: number, y: number, i: number) => ReactNode }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const a = i * 2.39996;
      const u = r * Math.sqrt((i + 0.5) / n);
      return <g key={i}>{ciz(cx + Math.cos(a) * u, cy + Math.sin(a) * u, i)}</g>;
    })}
  </>
);

const Limon = ({ x, y, r = 10 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#F5D547" />
    <circle cx={x} cy={y} r={r * 0.78} fill="#FBEFA6" />
    {[0, 60, 120].map((a) => (
      <line key={a} x1={x - r * 0.75} x2={x + r * 0.75} y1={y} y2={y} stroke="#F5D547" strokeWidth="1.5" transform={`rotate(${a} ${x} ${y})`} />
    ))}
  </g>
);

const CIZIM: Record<string, ReactNode> = {
  mercimek: (
    <>
      <Kase ic="#E39A35" />
      <path d="M36 58c10-14 26 10 46-6M40 72c12-8 22 6 38-2" stroke="#B8391B" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity=".75" />
      <Limon x={94} y={92} r={13} />
    </>
  ),
  yayla: (
    <>
      <Kase ic="#FBF4DF" kenar="#9DB7C4" />
      <path d="M40 54c12-10 24 12 42 0" stroke="#D98E2B" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" />
      <Dagit n={18} r={32} ciz={(x, y, i) => <ellipse cx={x} cy={y} rx="3" ry="1.5" fill="#4F8A4A" transform={`rotate(${i * 40} ${x} ${y})`} />} />
    </>
  ),
  kofte: (
    <>
      <Duz />
      <Pilav x={42} y={46} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${64 + i * 2} ${44 + i * 13}) rotate(-14)`}>
          <rect width="30" height="10.5" rx="5" fill="#7A4324" />
          <path d="M6 1.5v7.5M14 1v9M22 1.5v7.5" stroke="#4A2612" strokeWidth="1.6" />
        </g>
      ))}
      <circle cx="40" cy="78" r="10" fill="#D8412F" />
      <circle cx="40" cy="78" r="5.5" fill="#EC7A62" />
      <path d="M54 88c6-8 10-6 12 2" stroke="#4E8A3A" strokeWidth="5" fill="none" strokeLinecap="round" />
    </>
  ),
  tavuk: (
    <>
      <Duz />
      <circle cx="60" cy="60" r="34" fill="#D9702F" opacity=".85" />
      <Dagit n={13} r={27} ciz={(x, y, i) => <rect x={x - 6} y={y - 4.5} width="12" height="9" rx="3.5" fill={i % 2 ? "#F2CF97" : "#E6B873"} transform={`rotate(${i * 53} ${x} ${y})`} />} />
      <Dagit n={9} r={30} cx={62} cy={58} ciz={(x, y, i) => <rect x={x - 5} y={y - 1.7} width="10" height="3.4" rx="1.7" fill={["#4E8A3A", "#C9321F", "#F0B92E"][i % 3]} transform={`rotate(${i * 71} ${x} ${y})`} />} />
    </>
  ),
  kurufasulye: (
    <>
      <Duz />
      <Pilav x={38} y={60} r={19} />
      <ellipse cx="76" cy="60" rx="22" ry="27" fill="#C2491E" />
      <Dagit n={14} r={18} cx={76} cy={60} ciz={(x, y, i) => <ellipse cx={x} cy={y} rx="5" ry="3" fill="#F7E6C4" transform={`rotate(${i * 61} ${x} ${y})`} />} />
    </>
  ),
  balik: (
    <>
      <Duz />
      <path d="M26 62c14-20 42-20 56-4l12-9-2 13 3 12-13-7c-15 14-42 13-56-5z" fill="#E9C39A" stroke="#B98552" strokeWidth="1.5" />
      <path d="M42 54l6 17M54 51l6 21M66 52l5 18" stroke="#B98552" strokeWidth="2" strokeLinecap="round" />
      <Limon x={52} y={34} />
      <path d="M72 32c8-4 14 0 16 8M70 38c6-2 12 2 13 6" stroke="#4E8A3A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="48" cy="88" r="8" fill="#F2DC8C" />
      <circle cx="65" cy="90" r="7" fill="#F2DC8C" />
    </>
  ),
  tazefasulye: (
    <>
      <Duz />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${32 + (i % 3) * 5} ${38 + i * 5.2}q${26 - (i % 2) * 5} ${i % 2 ? -8 : 8} ${50 - (i % 3) * 5} 0`} stroke={i % 2 ? "#5C8F3B" : "#6FA548"} strokeWidth="5" fill="none" strokeLinecap="round" />
      ))}
      <circle cx="52" cy="54" r="6" fill="#D8412F" />
      <circle cx="70" cy="68" r="5" fill="#D8412F" />
    </>
  ),
  mercimekkofte: (
    <>
      <Duz />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 60} 60 60)`}>
          <ellipse cx="60" cy="31" rx="12" ry="15" fill="#7DB255" />
          <path d="M60 18v26" stroke="#A9D183" strokeWidth="1.5" />
          <rect x="54" y="21" width="12" height="21" rx="6" fill="#CF6A33" />
          <path d="M57 27h6M57 32h6M57 37h6" stroke="#A44A1C" strokeWidth="1.5" />
        </g>
      ))}
      <Limon x={60} y={60} r={9} />
    </>
  ),
  sutlac: (
    <>
      <Kase ic="#FBEFD2" kenar="#B5653A" />
      <path d="M34 50c8-16 34-18 44-6 10 10-4 14-12 10-10-4-14 8-22 8s-14-4-10-12z" fill="#8A4A1E" opacity=".8" />
      <path d="M62 76c8-8 20-6 22-2s-8 12-16 10-10-4-6-8z" fill="#A65F28" opacity=".7" />
    </>
  ),
  revani: (
    <>
      <Duz />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${34 + i * 22} ${38 + i * 14}) rotate(-12)`}>
          <path d="M16 0l16 16-16 16L0 16z" fill="#EBB040" stroke="#BF7F1E" strokeWidth="1.5" />
          <Dagit n={9} r={9} cx={16} cy={16} ciz={(x, y) => <circle cx={x} cy={y} r="1.3" fill="#FFF9E8" />} />
        </g>
      ))}
    </>
  ),
  ayran: (
    <>
      <circle cx="60" cy="60" r="38" fill="#C98A52" />
      <circle cx="60" cy="60" r="33" fill="#FFFDF6" />
      <Dagit n={16} r={27} ciz={(x, y, i) => <circle cx={x} cy={y} r={2 + (i % 4)} fill="#EFEADB" stroke="#DDD5BF" strokeWidth=".8" />} />
    </>
  ),
  limonata: (
    <>
      <circle cx="60" cy="60" r="38" fill="#CFE3E6" />
      <circle cx="60" cy="60" r="33" fill="#F4E27A" />
      <Limon x={54} y={62} r={16} />
      <path d="M72 40c10-2 14 6 10 14-8 0-13-6-10-14zM70 46c-6-8-2-14 4-16 4 6 2 13-4 16z" fill="#4F9A52" />
    </>
  ),
};

export function Tabak({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {CIZIM[id]}
    </svg>
  );
}
