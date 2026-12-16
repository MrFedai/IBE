import type { ReactNode } from "react";
import { Golge, Yer, type Cizim } from "./Resim";

const Canta = ({ x, y, renk, koyu, children }: { x: number; y: number; renk: string; koyu: string; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M12 2v-8a10 10 0 0 1 20 0v8" fill="none" stroke={koyu} strokeWidth="3" />
    <path d="M0 0h44l4 56H-4z" fill={renk} />
    <path d="M0 0h44l.7 9H-.7z" fill={koyu} opacity=".35" />
    {children}
  </g>
);

export const ETICARET = {
  tanitim: {
    zemin: "#CFE6FB", en: 240,
    ciz: (
      <>
        <path d="M-400 100H0q60-16 120-6t120-4h400v200H-400z" fill="#fff" />
        {[[18, 22], [52, 46], [84, 16], [128, 12], [166, 30], [206, 14], [226, 50], [22, 70], [110, 40], [192, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 2.6 : 4} fill="#fff" />)}
        <Canta x={62} y={46} renk="#E5484D" koyu="#A8252C"><path d="M13 34l18-14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" /><circle cx="15" cy="22" r="4" fill="none" stroke="#fff" strokeWidth="3" /><circle cx="29" cy="33" r="4" fill="none" stroke="#fff" strokeWidth="3" /></Canta>
        <Canta x={120} y={52} renk="#F6B51E" koyu="#B97A06"><path d="M22 18l4 8 9 1-6.5 6 1.5 9-8-4-8 4 1.5-9-6.5-6 9-1z" fill="#fff" /></Canta>
        <g transform="translate(174 74)">
          <rect width="36" height="32" rx="2" fill="#2B9E83" />
          <rect x="-3" y="-6" width="42" height="11" rx="2" fill="#1E7A64" />
          <path d="M15-6h7v38h-7z" fill="#FFE08A" />
          <path d="M18-6c-14-2-14-14-6-13 5 1 6 8 6 13zM19-6c14-2 14-14 6-13-5 1-6 8-6 13z" fill="none" stroke="#FFE08A" strokeWidth="3.5" />
        </g>
        <path d="M26 108l10-26 10 26z" fill="#2B9E83" /><path d="M28 92l8-20 8 20z" fill="#37B899" /><path d="M34 108h4v6h-4z" fill="#8A5A34" />
      </>
    ),
  },
  tisort: {
    zemin: "#FFDCC9",
    ciz: (
      <>
        <Golge y={106} r={30} />
        <path d="M44 22L28 29 12 52l15 11 8-8v48h50V55l8 8 15-11-16-23-16-7c-5 9-27 9-32 0z" fill="#E5484D" />
        <path d="M44 22c5 9 27 9 32 0l5 2c-6 15-36 15-42 0z" fill="#B92F36" />
        <path d="M35 55v-9M85 55v-9M46 103c2-8 1-16-1-24M74 103c-2-6-2-12 0-18" stroke="#B92F36" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M66 52h14v13l-7 4-7-4z" fill="#F07378" />
      </>
    ),
  },
  yagmurluk: {
    zemin: "#BFE0F2",
    ciz: (
      <>
        {[[16, 22], [28, 50], [12, 78], [104, 26], [94, 10], [108, 62], [100, 92], [34, 8]].map(([x, y], i) => <path key={i} d={`M${x} ${y}c-4 6-4 9 0 9s4-3 0-9z`} fill="#3E8FC4" />)}
        <path d="M60 10c-16 0-21 12-19 25L27 44l-9 34 12 4 6-18-2 42h52l-2-42 6 18 12-4-9-34-14-9c2-13-3-25-19-25z" fill="#F7C21B" />
        <path d="M60 17c-10 0-14 8-13 17 2 8 8 12 13 12s11-4 13-12c1-9-3-17-13-17z" fill="#8A6206" />
        <path d="M60 46v60" stroke="#C99508" strokeWidth="2.5" />
        {[56, 70, 84].map((y) => <circle key={y} cx="65" cy={y} r="2.6" fill="#8A6206" />)}
        <path d="M40 80h13v10H40zM69 80h13v10H69z" fill="#DDA50C" />
      </>
    ),
  },
  bere: {
    zemin: "#D7DDF6",
    ciz: (
      <>
        <path d="M22 80c0-34 16-52 38-52s38 18 38 52z" fill="#3553B8" />
        <path d="M23 70c12-8 25-8 37 0s25 8 37 0l1 10H22z" fill="#fff" />
        {[34, 47, 60, 73, 86].map((x) => <path key={x} d={`M${x} 44l4 6-4 6-4-6z`} fill="#F4B3BC" />)}
        <rect x="16" y="78" width="88" height="20" rx="9" fill="#E5484D" />
        {[27, 38, 49, 60, 71, 82, 93].map((x) => <path key={x} d={`M${x} 81v14`} stroke="#B92F36" strokeWidth="2.5" strokeLinecap="round" />)}
        <circle cx="60" cy="24" r="13" fill="#fff" />
        <path d="M52 20l5 4M60 14v7M68 20l-5 4M54 31l4-3M66 31l-4-3" stroke="#C3CBE8" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  kosu: {
    zemin: "#DDF3C4",
    ciz: (
      <>
        <Golge x={70} y={98} r={48} />
        <path d="M6 44h16M2 56h16M6 68h10" stroke="#8CC152" strokeWidth="4" strokeLinecap="round" />
        <path d="M26 40c8 6 16 4 22-4l8-2c8 14 20 24 38 27 12 2 18 8 18 18v5H26c-5-14-5-30 0-44z" fill="#12A5A0" />
        <path d="M26 64c16 2 24 8 32 20H25c-2-7-1-14 1-20z" fill="#0B7F7B" />
        <path d="M84 60c18 2 28 8 28 19H92c-6-6-8-12-8-19z" fill="#FF8A3D" />
        <path d="M24 83h89c3 0 3 12-5 12H30c-6 0-8-8-6-12z" fill="#fff" />
        <path d="M25 90h86c-1 3-3 5-6 5H30c-3 0-5-2-5-5z" fill="#FF8A3D" />
        <path d="M56 46l-8 7M64 53l-8 7M73 58l-7 8" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
  },
  bez: {
    zemin: "#FFE7A3",
    ciz: (
      <>
        <Golge x={69} y={101} r={44} />
        <path d="M30 22h34l4 30c6 10 18 14 30 16 8 2 12 8 12 16v4H28c-4-22-2-44 2-66z" fill="#D7263D" />
        <path d="M84 64c18 3 26 8 26 22H80c-2-9 0-16 4-22z" fill="#fff" />
        <path d="M26 86h85v7c0 4-3 6-6 6H31c-4 0-6-4-5-13z" fill="#fff" />
        <path d="M27 91h84" stroke="#D7263D" strokeWidth="2.5" />
        <circle cx="42" cy="46" r="9" fill="#fff" /><path d="M42 39l2 4.5 5 .5-3.7 3.3 1.2 4.7-4.5-2.5-4.5 2.5 1.2-4.700L35 44l5-.5z" fill="#2449A8" />
        <path d="M56 30l12-2M57 38l13-2M59 46l12-3M62 54l12-5M68 62l11-7" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M30 22h34l.6 5H29z" fill="#A5162A" />
      </>
    ),
  },
  bot: {
    zemin: "#C9E3D3",
    ciz: (
      <>
        <path d="M-200 90l60-40 40 30 50-44 50 42 24-32 16 20 18-30 22 34 14-16 26 30 50-40 50 44 40-30 60 40v100h-520z" fill="#A9CFB8" />
        <Golge x={70} y={106} r={44} />
        <path d="M34 16h34l2 40c6 8 16 10 28 13 8 2 12 8 12 18v4H32c-3-26-2-50 2-75z" fill="#9A5B2C" />
        <path d="M33 14h36l1 10H32z" fill="#5E3416" />
        <path d="M86 66c16 3 24 8 24 22H82c-2-9 0-16 4-22z" fill="#7A4520" />
        <path d="M30 89h81v9h-6v5h-9v-5h-9v5h-9v-5h-9v5H59v-5h-7v5H33c-3-4-4-9-3-14z" fill="#33261D" />
        <path d="M56 32l14-1M56 41l14-1M57 50l14-2M61 59l13-5M67 67l11-7" stroke="#F3C04B" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
  },
  kulaklik: {
    zemin: "#E6D6FB",
    ciz: (
      <>
        <Golge y={108} r={34} />
        <path d="M24 74V58a36 36 0 0 1 72 0v16" fill="none" stroke="#3D2A66" strokeWidth="9" />
        <path d="M32 38a36 36 0 0 1 56 0" fill="none" stroke="#8A5CE0" strokeWidth="9" strokeLinecap="round" />
        <rect x="14" y="62" width="17" height="40" rx="8" fill="#8A5CE0" /><rect x="89" y="62" width="17" height="40" rx="8" fill="#8A5CE0" />
        <rect x="29" y="60" width="13" height="44" rx="6.5" fill="#3D2A66" /><rect x="78" y="60" width="13" height="44" rx="6.5" fill="#3D2A66" />
        <path d="M19 72v16M101 72v16" stroke="#CDB4FA" strokeWidth="3" strokeLinecap="round" />
        <path d="M56 64v24M50 72v8M62 70v12M68 74v4" stroke="#F0588C" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
  },
  klavye: {
    zemin: "#FFE0B8",
    ciz: (
      <>
        <Golge y={94} r={54} />
        <rect x="6" y="36" width="108" height="54" rx="8" fill="#2A3350" />
        {[0, 1, 2].map((s) => Array.from({ length: 9 }, (_, i) => <rect key={`${s}${i}`} x={12 + i * 10.9} y={42 + s * 11} width="8.8" height="8.8" rx="2" fill={s === 0 && i === 0 ? "#FF6B57" : s === 2 && i === 8 ? "#2FC7A1" : "#EEF1F8"} />))}
        <rect x="12" y="75" width="19.7" height="8.8" rx="2" fill="#A9B4D2" /><rect x="33.8" y="75" width="52.3" height="8.8" rx="2" fill="#EEF1F8" /><rect x="88.3" y="75" width="19.7" height="8.8" rx="2" fill="#A9B4D2" />
        <path d="M60 36c0-12 14-6 14-18" stroke="#2A3350" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  hoparlor: {
    zemin: "#FFD0DA",
    ciz: (
      <>
        <Golge y={100} r={44} />
        <path d="M40 38c0-16 40-16 40 0" stroke="#16324F" strokeWidth="4.5" fill="none" />
        <rect x="14" y="38" width="92" height="58" rx="22" fill="#167D9E" />
        <circle cx="42" cy="67" r="19" fill="#0E4F66" /><circle cx="42" cy="67" r="12" fill="#2BA9CE" /><circle cx="42" cy="67" r="5" fill="#0E4F66" />
        <circle cx="80" cy="67" r="14" fill="#0E4F66" /><circle cx="80" cy="67" r="8" fill="#2BA9CE" /><circle cx="80" cy="67" r="3" fill="#0E4F66" />
        <path d="M54 45h14" stroke="#FFD23F" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M96 26c4 2 7 5 8 9M100 16c8 3 13 9 14 17M24 26c-4 2-7 5-8 9M20 16c-8 3-13 9-14 17" stroke="#E0436B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  lamba: {
    zemin: "#26355E",
    ciz: (
      <>
        <path d="M38 50L10 112h100L82 50z" fill="#FFE58A" opacity=".28" />
        <Yer y={104} renk="#8D5B3A" />
        <path d="M60 52v44" stroke="#D9A441" strokeWidth="5" />
        <path d="M42 18h36l14 36H28z" fill="#FF8F6B" />
        <path d="M60 18h18l14 36H66z" fill="#F0714A" />
        <ellipse cx="60" cy="54" rx="32" ry="5" fill="#FFF3BF" />
        <path d="M40 104c0-8 8-11 20-11s20 3 20 11z" fill="#D9A441" />
        <rect x="88" y="92" width="22" height="6" rx="1.5" fill="#3FB68B" /><rect x="86" y="98" width="25" height="6" rx="1.5" fill="#E5484D" />
      </>
    ),
  },
  koltuk: {
    zemin: "#F8DDBF",
    ciz: (
      <>
        <Golge y={108} r={46} />
        <path d="M32 94l-5 14M88 94l5 14" stroke="#6E4424" strokeWidth="6" strokeLinecap="round" />
        <path d="M30 66V34c0-12 8-18 30-18s30 6 30 18v32z" fill="#2E8B6D" />
        <path d="M60 18v46M44 30v20M76 30v20" stroke="#226C54" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="30" y="62" width="60" height="20" rx="7" fill="#46B08D" />
        <path d="M12 62c0-12 20-12 20 0v18h56V62c0-12 20-12 20 0v28c0 5-3 8-8 8H20c-5 0-8-3-8-8z" fill="#2E8B6D" />
        <path d="M32 80h56" stroke="#226C54" strokeWidth="2.5" />
        <rect x="46" y="44" width="28" height="22" rx="5" fill="#FFC145" transform="rotate(-8 60 55)" />
      </>
    ),
  },
  termos: {
    zemin: "#CDEFE6",
    ciz: (
      <>
        <Golge y={108} r={26} />
        <path d="M48 14c-5-5 4-7 0-12M62 14c-5-5 4-7 0-12" stroke="#7FB8AA" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M38 34h44l-5 70a4 4 0 0 1-4 4H47a4 4 0 0 1-4-4z" fill="#F0643C" />
        <path d="M66 34h16l-5 70a4 4 0 0 1-4 4h-9z" fill="#CE4A25" />
        <path d="M39.5 56h41l-1.6 22H41z" fill="#FFF1DE" />
        <path d="M60 73c-9-6-8-13-3-13 2 0 3 2 3 2s1-2 3-2c5 0 6 7-3 13z" fill="#F0643C" />
        <rect x="34" y="24" width="52" height="11" rx="4" fill="#2A3350" /><rect x="42" y="16" width="36" height="10" rx="4" fill="#414C70" />
      </>
    ),
  },
} satisfies Record<string, Cizim>;
