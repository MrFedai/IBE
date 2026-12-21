import { Tabak } from "../../ortak/Tabak";
import { Golge, Yer, type Cizim } from "./Resim";

const Kase = ({ ic, kenar }: { ic: string; kenar: string }) => (
  <>
    <ellipse cx="62" cy="66" rx="51" ry="50" fill="#000" opacity=".12" />
    <circle cx="60" cy="60" r="51" fill={kenar} /><circle cx="60" cy="60" r="41" fill="#fff" opacity=".5" /><circle cx="60" cy="60" r="39" fill={ic} />
  </>
);

/** Çorba, sütlaç, ayran ve limonata örnek sitelerin tabaklarıdır. */
export const YEMEK = {
  tanitim: {
    zemin: "#FFE3A8", en: 240,
    ciz: (
      <>
        <Yer y={98} renk="#F3B45C" />
        <path d="M14 98V58h30v40M196 98V44h34v54M40 98V70h20v28M176 98V64h22v34" fill="#F6C879" />
        {[[20, 64], [32, 64], [20, 78], [32, 78], [204, 52], [217, 52], [204, 66], [217, 66], [204, 80], [217, 80]].map(([x, y], i) => <rect key={i} x={x} y={y} width="6" height="7" fill="#FFF3D1" />)}
        <path d="M44 62H22M40 74H12M46 86H26" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <rect x="62" y="24" width="44" height="40" rx="4" fill="#E5484D" />
        <path d="M62 34h44" stroke="#B92F36" strokeWidth="3" />
        <path d="M76 42v14M72 42v6c0 4 8 4 8 0v-6M93 56V42c-5 2-6 8-5 10h5" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M62 66h52l8 18h24c2-14 10-20 18-20" stroke="#2B7A78" strokeWidth="9" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M66 70c-12 2-18 12-16 24h50c0-16-14-28-34-24z" fill="#2B7A78" />
        <path d="M168 94l-14-52h-10" stroke="#24504F" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M150 62c10-2 16 6 18 22" stroke="#2B7A78" strokeWidth="9" fill="none" strokeLinecap="round" />
        {[72, 168].map((x) => <g key={x}><circle cx={x} cy="96" r="14" fill="#2A3350" /><circle cx={x} cy="96" r="6" fill="#DDE3F0" /></g>)}
        <circle cx="160" cy="58" r="4.5" fill="#FFF6D6" />
        <path d="M112 66l4-26c1-7 14-7 16 0l2 14 16 4" stroke="#3553B8" strokeWidth="10" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M116 66h14l4 18" stroke="#26355E" strokeWidth="9" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="124" cy="22" r="11" fill="#F2B98C" /><path d="M112 22a12 12 0 0 1 24-2l4 3h-13z" fill="#E5484D" />
      </>
    ),
  },
  mercimek: { zemin: "#C9E7D6", ciz: <Tabak id="mercimek" /> },
  yayla: { zemin: "#F9D3C2", ciz: <Tabak id="yayla" /> },
  balikcorba: {
    zemin: "#BFE3F2",
    ciz: (
      <>
        <Kase ic="#F2D27C" kenar="#2F6DB5" />
        <path d="M32 58c9-13 26-14 37-3l10-7-2 11 3 11-11-6c-11 11-28 9-37-6z" fill="#F7F3EA" stroke="#B9A98A" strokeWidth="1.5" />
        <circle cx="42" cy="56" r="2" fill="#4A4030" /><path d="M50 51c3 4 3 9 0 13M57 51c3 4 3 9 0 13" stroke="#CDBE9F" strokeWidth="1.8" fill="none" />
        {[[46, 82], [84, 76], [72, 36]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="6.5" fill="#F4803A" /><circle cx={x} cy={y} r="3" fill="#FBB27C" /></g>)}
        {[[60, 86], [44, 36], [88, 60], [62, 74], [56, 30]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q5-6 9 0q-4 6-9 0z`} fill="#3F9A4E" />)}
      </>
    ),
  },
  pizza: {
    zemin: "#D5E8B8",
    ciz: (
      <>
        <ellipse cx="62" cy="66" rx="51" ry="50" fill="#000" opacity=".12" />
        <circle cx="60" cy="60" r="51" fill="#D98B3A" /><circle cx="60" cy="60" r="44" fill="#D6402B" /><circle cx="60" cy="60" r="41" fill="#FFCF57" />
        {[[42, 40], [74, 34], [88, 60], [72, 84], [40, 80], [28, 58], [60, 58]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="8" fill="#C9322B" /><circle cx={x! - 2} cy={y! - 2} r="2.2" fill="#E8675B" /></g>)}
        {[[56, 42], [78, 48], [52, 74], [84, 76], [34, 68], [60, 26]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q6-5 10 1q-6 5-10-1z`} fill="#3F9A4E" />)}
        {[[46, 58], [68, 70], [66, 44], [58, 92], [36, 48]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill="none" stroke="#33312E" strokeWidth="2.2" />)}
        <path d="M60 9v102M16 34l88 52M16 86l88-52" stroke="#B86F22" strokeWidth="1.8" />
      </>
    ),
  },
  sandvic: {
    zemin: "#FFD3C4",
    ciz: (
      <>
        <Golge y={100} r={48} />
        <path d="M14 46c0-20 20-28 46-28s46 8 46 28z" fill="#D98B3A" /><path d="M22 40c4-11 18-15 34-16" stroke="#F0B56C" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M10 50q8-8 16 0t17 0 17 0 17 0 17 0 16 0v8H10z" fill="#57A845" />
        <rect x="14" y="56" width="92" height="9" rx="3" fill="#E5402F" />
        <path d="M12 65h96l-16 11-12-9z" fill="#FFCB45" />
        <path d="M14 68h94c2 12-4 14-12 13s-12 4-22 2-14 2-24 1-14 1-24-1-14-6-12-15z" fill="#F3DDB8" /><path d="M26 76h14M54 78h18M84 76h12" stroke="#C99A5E" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M14 84h92c0 12-6 15-14 15H28c-8 0-14-3-14-15z" fill="#D98B3A" />
        <path d="M60 4v18" stroke="#8A5A34" strokeWidth="2.5" /><circle cx="60" cy="7" r="5.5" fill="#57A845" />
      </>
    ),
  },
  salata: {
    zemin: "#F7CFE0",
    ciz: (
      <>
        <Kase ic="#4F9E3D" kenar="#FFFFFF" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d="M60 60c-12-12-10-28 0-34 10 6 12 22 0 34z" fill={i % 2 ? "#7CC457" : "#3B8A35"} transform={`rotate(${i * 40} 60 60)`} />)}
        {[[40, 50], [78, 46], [66, 80]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="9.5" fill="#DE3B30" /><circle cx={x} cy={y} r="6.5" fill="#F27A6B" /><path d={`M${x! - 6} ${y}h12M${x} ${y! - 6}v12`} stroke="#DE3B30" strokeWidth="1.8" /></g>)}
        {[[58, 40], [86, 66], [42, 76]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="7.5" fill="#D8F0B4" stroke="#4C9A3A" strokeWidth="2" /><circle cx={x} cy={y} r="1.8" fill="#8DC463" /></g>)}
        {[[60, 60], [52, 66], [70, 62], [54, 88], [30, 62], [74, 92], [90, 54]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#9C1F45" />)}
      </>
    ),
  },
  pasta: {
    zemin: "#CFE4FA",
    ciz: (
      <>
        <Golge y={101} r={50} />
        <ellipse cx="60" cy="96" rx="52" ry="9" fill="#fff" /><ellipse cx="60" cy="94" rx="40" ry="5" fill="#DCE5F2" />
        <path d="M18 52l72-18 12 12v44H18z" fill="#6B3A22" />
        <path d="M18 62h84v6H18zM18 77h84v6H18z" fill="#FFE9D2" />
        <path d="M18 52l72-18 12 12v6c-4 0-4 8-9 8s-4-6-9-6-5 10-10 10-5-9-10-9-5 6-10 6-5-5-10-5-5 8-10 8-5-7-10-7-4 4-14-1z" fill="#3B1D10" />
        <path d="M58 40c-3-8 4-14 12-12 8 1 10 8 6 12z" fill="#fff" /><circle cx="68" cy="22" r="8" fill="#E02F45" /><path d="M69 15c1-6 5-9 10-9" stroke="#3F8F45" strokeWidth="2.5" fill="none" strokeLinecap="round" /><circle cx="65.5" cy="19.5" r="2" fill="#fff" opacity=".8" />
      </>
    ),
  },
  dondurma: {
    zemin: "#FFC9B8",
    ciz: (
      <>
        <path d="M36 58h48l-22 56c-1 2-3 2-4 0z" fill="#E7A14B" />
        <path d="M42 72l26 26M50 60l24 24M62 60l16 14M78 72L54 100M70 60L46 84M58 60L41 74" stroke="#B9742A" strokeWidth="2" />
        <circle cx="44" cy="46" r="19" fill="#FFF8E8" /><circle cx="76" cy="46" r="19" fill="#8FD08A" /><circle cx="60" cy="27" r="19" fill="#FFF8E8" />
        <path d="M26 54c4 12 12 8 15 5s8 8 14 3 8 6 14 2 9 5 14 1 11 1 12-9c-20 6-50 6-69-2z" fill="#FFF8E8" />
        <path d="M44 20c4-11 28-12 33 1-4 8-8 1-12 6s-7-3-11 0-8-1-10-7z" fill="#C22F55" />
        {[[80, 40], [88, 50], [72, 52], [52, 38], [40, 44]].map(([x, y], i) => <path key={i} d={`M${x} ${y}l4 3`} stroke="#3F8F45" strokeWidth="3" strokeLinecap="round" />)}
      </>
    ),
  },
  sutlac: { zemin: "#BFDDF0", ciz: <Tabak id="sutlac" /> },
  ayran: { zemin: "#9CCBEF", ciz: <Tabak id="ayran" /> },
  limonata: { zemin: "#FFB7A1", ciz: <Tabak id="limonata" /> },
  salgam: {
    zemin: "#DCEBC3",
    ciz: (
      <>
        <Golge y={108} r={28} />
        <path d="M36 18h48l-6 86c0 3-2 4-5 4H47c-3 0-5-1-5-4z" fill="#fff" opacity=".75" />
        <path d="M38 34h44l-5 66c0 3-2 4-4 4H47c-2 0-4-1-4-4z" fill="#8E1B4B" /><ellipse cx="60" cy="34" rx="22" ry="5" fill="#B83268" />
        <path d="M46 42l3 50" stroke="#D65C8D" strokeWidth="4" strokeLinecap="round" />
        <path d="M66 10l14 52c-4 4-9 3-11-2L60 12z" fill="#6B2C91" /><path d="M66 10l-6 2c-4-6-2-10 2-10s6 4 4 8z" fill="#57A845" />
        <path d="M92 78c10-2 18 4 18 14s-8 14-16 12-12-10-10-18z" fill="#F4F0F8" /><path d="M92 78c10-2 18 4 18 14H85c-1-6 2-12 7-14z" fill="#8E3FA8" /><path d="M98 78c-2-8 2-12 8-14M100 78c2-6 6-8 12-7" stroke="#57A845" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
} satisfies Record<string, Cizim>;
