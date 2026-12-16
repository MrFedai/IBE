import { Golge, Yer, type Cizim } from "./Resim";

const Dis = ({ renk = "#fff", golge = "#D5E3EE" }: { renk?: string; golge?: string }) => (
  <>
    <path d="M60 30c-9-7-32-9-36 12-3 16 6 24 8 36 2 13 3 28 11 28 9 0 6-28 17-28s8 28 17 28c8 0 9-15 11-28 2-12 11-20 8-36-4-21-27-19-36-12z" fill={golge} />
    <path d="M56 30c-9-7-28-9-32 12-3 16 6 24 8 36 2 12 3 24 9 27 4-8 4-31 17-31 12 0 12 14 15 24 8-12 6-36 12-50 3-9 2-18-2-24-9-3-20-1-27 6z" fill={renk} />
  </>
);

const Parilti = ({ x, y, r = 7, renk = "#FFCB2E" }: { x: number; y: number; r?: number; renk?: string }) => <path d={`M${x} ${y - r}l${r * 0.28} ${r * 0.72} ${r * 0.72} ${r * 0.28}-${r * 0.72} ${r * 0.28}-${r * 0.28} ${r * 0.72}-${r * 0.28}-${r * 0.72}-${r * 0.72}-${r * 0.28} ${r * 0.72}-${r * 0.28}z`} fill={renk} />;

const Goz = ({ iris }: { iris: string }) => (
  <>
    <path d="M6 60c14-24 34-34 54-34s40 10 54 34c-14 24-34 34-54 34S20 84 6 60z" fill="#fff" />
    <circle cx="60" cy="60" r="25" fill={iris} /><circle cx="60" cy="60" r="12" fill="#12182B" /><circle cx="51" cy="50" r="6" fill="#fff" />
    <path d="M6 60c14-24 34-34 54-34s40 10 54 34" stroke="#33294F" strokeWidth="5" fill="none" strokeLinecap="round" />
  </>
);

export const SAGLIK = {
  tanitim: {
    zemin: "#BFEBE3", en: 240,
    ciz: (
      <>
        <Yer y={102} renk="#6CC3B2" />
        <rect x="10" y="34" width="70" height="68" fill="#fff" /><rect x="6" y="28" width="78" height="8" rx="2" fill="#2563D6" /><circle cx="45" cy="18" r="13" fill="#E5484D" /><path d="M45 11v14M38 18h14" stroke="#fff" strokeWidth="4.5" />
        {[44, 62].map((y) => [17, 37, 59].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="14" height="11" rx="1" fill="#7FC4EE" />))}<rect x="35" y="80" width="20" height="22" fill="#2563D6" /><path d="M45 80v22" stroke="#fff" strokeWidth="2" />
        <path d="M94 120c0-34 10-46 32-46s32 12 32 46z" fill="#fff" /><path d="M114 74l12 18 12-18-6-4h-12z" fill="#3FB0EE" /><path d="M120 60h12v14l-6 6-6-6z" fill="#E3A477" />
        <circle cx="126" cy="46" r="20" fill="#F2BB90" /><path d="M105 46c-3-30 45-30 42 0-3-9-10-13-17-14-9 5-20 4-25 14z" fill="#5A3217" /><circle cx="119" cy="48" r="2.2" fill="#33210F" /><circle cx="133" cy="48" r="2.2" fill="#33210F" /><path d="M119 55c4 5 10 5 14 0" stroke="#A5502E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M112 76c-4 14 0 22 6 24M140 76c4 10 2 16 0 20" stroke="#33415C" strokeWidth="3" fill="none" /><circle cx="140" cy="100" r="5" fill="#33415C" /><circle cx="140" cy="100" r="2" fill="#C9D3E6" />
        <rect x="172" y="34" width="58" height="56" rx="6" fill="#fff" /><path d="M172 40a6 6 0 0 1 6-6h46a6 6 0 0 1 6 6v9h-58z" fill="#E5484D" /><path d="M185 29v10M217 29v10" stroke="#33415C" strokeWidth="4" strokeLinecap="round" />
        {[0, 1, 2].map((s) => [0, 1, 2, 3].map((k) => <rect key={`${s}${k}`} x={179 + k * 12} y={55 + s * 11} width="8" height="7" rx="1.5" fill={s === 1 && k === 2 ? "#17A38A" : "#D5DDEC"} />))}
        <circle cx="222" cy="86" r="13" fill="#17A38A" /><path d="M216 86l4.5 5 8-9" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  diskontrol: {
    zemin: "#8FD3F0",
    ciz: (
      <>
        <g transform="translate(-10 4) scale(.94)"><Dis /></g>
        <circle cx="38" cy="50" r="2.8" fill="#33415C" /><circle cx="56" cy="50" r="2.8" fill="#33415C" /><path d="M40 58c4 6 10 6 14 0" stroke="#33415C" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M92 50l12 58" stroke="#5E6C8A" strokeWidth="5" strokeLinecap="round" /><circle cx="90" cy="34" r="18" fill="#5E6C8A" /><circle cx="90" cy="34" r="13.5" fill="#E9F6FD" /><path d="M82 38l12-12M89 42l8-8" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
  },
  distasi: {
    zemin: "#FFC9D6",
    ciz: (
      <>
        <g transform="translate(-6 10) scale(.9)"><Dis /></g>
        <g transform="rotate(-24 70 44)"><rect x="50" y="34" width="76" height="11" rx="5.5" fill="#17A38A" /><rect x="22" y="35" width="32" height="9" rx="3" fill="#17A38A" />{[24, 30, 36, 42, 48].map((x, i) => <rect key={x} x={x} y="43" width="5" height="13" rx="1.5" fill={i % 2 ? "#fff" : "#3FB0EE"} />)}</g>
        {[[26, 72, 6], [36, 80, 8], [48, 74, 6], [30, 62, 4]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#E3F6FF" stroke="#8CCBEA" strokeWidth="1.5" />)}
        <Parilti x={98} y={72} r={10} /><Parilti x={16} y={26} r={8} /><Parilti x={106} y={96} r={6} />
      </>
    ),
  },
  disteli: {
    zemin: "#FFD98A",
    ciz: (
      <>
        <path d="M8 44c20-16 38-14 52-6 14-8 32-10 52 6-6 36-28 54-52 54S14 80 8 44z" fill="#D7364B" /><path d="M18 48h84c-6 26-22 38-42 38S24 74 18 48z" fill="#7A1428" />
        {[20, 33, 46.5, 60, 73.5, 87].map((x, i) => <rect key={x} x={x} y="47" width="13" height={[16, 21, 24, 24, 21, 16][i]} rx="4" fill="#fff" />)}
        <path d="M20 57h80" stroke="#5E6C8A" strokeWidth="2.5" />{[26.5, 39.5, 53, 66.5, 80, 93.5].map((x, i) => <rect key={x} x={x - 4} y="53" width="8" height="8" rx="2" fill={["#2563D6", "#17A38A", "#7438C8"][i % 3]} />)}
        <path d="M34 80c14-8 38-8 52 0-8 5-16 7-26 7s-18-2-26-7z" fill="#F58A9A" /><Parilti x={102} y={24} r={10} renk="#fff" />
      </>
    ),
  },
  gozmuayene: {
    zemin: "#CFE0B4",
    ciz: (
      <>
        <rect x="26" y="8" width="68" height="100" rx="4" fill="#000" opacity=".12" /><rect x="22" y="5" width="68" height="100" rx="4" fill="#fff" /><rect x="22" y="5" width="68" height="7" rx="3" fill="#33415C" />
        <path d="M66 18H47v22h19M47 29h16" stroke="#12182B" strokeWidth="5" fill="none" />
        <path d="M34 48h13M40.5 48v13M76 48H63v13h13M63 54.500h11" stroke="#12182B" strokeWidth="3.5" fill="none" />
        <path d="M32 69v9h7M46 78v-9h7M60 69v9M72 69h8v9h-8z" stroke="#12182B" strokeWidth="2.6" fill="none" />
        <path d="M32 87h48" stroke="#17A38A" strokeWidth="3.5" /><path d="M32 95h48" stroke="#E5484D" strokeWidth="3.5" />
        <path d="M86 84l10 32" stroke="#8A5A34" strokeWidth="6" strokeLinecap="round" /><circle cx="84" cy="70" r="17" fill="#33415C" /><circle cx="84" cy="70" r="11" fill="#1E2740" /><path d="M77 66c2-4 5-5 9-5" stroke="#8EA0C2" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  gozluk: {
    zemin: "#E2D4FA",
    ciz: (
      <>
        <rect x="26" y="8" width="66" height="78" rx="4" fill="#fff" /><path d="M36 18v16M28.5 26h15" stroke="#E5484D" strokeWidth="5" transform="translate(4 0)" /><path d="M54 22h28M54 31h20M36 44h46" stroke="#B5BED2" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M8 76C10 60 18 54 26 52M112 76c-2-16-10-22-18-24" stroke="#33294F" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="33" cy="82" r="22" fill="#9ADCF2" opacity=".85" /><circle cx="87" cy="82" r="22" fill="#9ADCF2" opacity=".85" /><circle cx="33" cy="82" r="22" fill="none" stroke="#E5484D" strokeWidth="6" /><circle cx="87" cy="82" r="22" fill="none" stroke="#E5484D" strokeWidth="6" />
        <path d="M54 78c3-6 9-6 12 0" stroke="#E5484D" strokeWidth="6" fill="none" /><path d="M23 82l12-12M76 84l14-14" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  goztansiyon: {
    zemin: "#FFC79E",
    ciz: (
      <>
        <g transform="translate(-4 -6) scale(.92)"><Goz iris="#1F9A6E" /></g>
        <path d="M60 14V4M40 18l-5-9M80 18l5-9" stroke="#33294F" strokeWidth="4.5" strokeLinecap="round" transform="translate(-9 0)" />
        <circle cx="88" cy="88" r="25" fill="#fff" stroke="#2449A8" strokeWidth="5" /><path d="M73 94a16 16 0 0 1 8-20" stroke="#17A38A" strokeWidth="5" fill="none" /><path d="M83 73a16 16 0 0 1 13 1" stroke="#FFCB2E" strokeWidth="5" fill="none" /><path d="M98 76a16 16 0 0 1 5 18" stroke="#E5484D" strokeWidth="5" fill="none" /><path d="M88 92l-7-11" stroke="#12182B" strokeWidth="3.5" strokeLinecap="round" /><circle cx="88" cy="92" r="4" fill="#12182B" />
      </>
    ),
  },
  bebek: {
    zemin: "#BBE3FF",
    ciz: (
      <>
        <path d="M22 120c0-24 16-34 38-34s38 10 38 34z" fill="#FFCB2E" /><path d="M46 88c4 10 24 10 28 0z" fill="#fff" />
        <circle cx="20" cy="56" r="8" fill="#F0B088" /><circle cx="100" cy="56" r="8" fill="#F0B088" /><circle cx="60" cy="52" r="40" fill="#FAC9A2" />
        <path d="M60 12c-8 6-6 16 3 15 7-1 6-9 0-8" stroke="#8A4B22" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="45" cy="50" r="4.5" fill="#33210F" /><circle cx="75" cy="50" r="4.5" fill="#33210F" /><circle cx="46.5" cy="48.5" r="1.5" fill="#fff" /><circle cx="76.5" cy="48.5" r="1.5" fill="#fff" /><circle cx="34" cy="62" r="6.5" fill="#F58A7B" opacity=".7" /><circle cx="86" cy="62" r="6.5" fill="#F58A7B" opacity=".7" />
        <ellipse cx="60" cy="71" rx="15" ry="9" fill="#17A38A" /><circle cx="60" cy="71" r="5" fill="#fff" /><circle cx="60" cy="80" r="7" fill="none" stroke="#0E7A66" strokeWidth="3" />
      </>
    ),
  },
  asi: {
    zemin: "#D2F2C4",
    ciz: (
      <>
        <g transform="rotate(-42 60 60)">
          <path d="M-4 60h22" stroke="#7C8AA6" strokeWidth="2.5" /><path d="M16 55h10v10H16z" fill="#7C8AA6" /><rect x="25" y="46" width="60" height="28" rx="4" fill="#fff" /><rect x="25" y="46" width="36" height="28" rx="4" fill="#3FB0EE" /><rect x="60" y="46" width="6" height="28" fill="#33415C" />
          <path d="M36 46v9M46 46v9M56 46v9M76 46v9" stroke="#33415C" strokeWidth="2.5" /><rect x="66" y="55" width="40" height="9" fill="#C3CCDE" /><rect x="84" y="40" width="6" height="40" rx="3" fill="#2449A8" /><rect x="104" y="45" width="7" height="30" rx="3" fill="#2449A8" />
        </g>
        <g transform="rotate(28 86 90)"><rect x="62" y="80" width="48" height="20" rx="10" fill="#F2B184" /><rect x="76" y="80" width="20" height="20" fill="#FCD9BC" />{[[82, 86], [90, 86], [82, 94], [90, 94]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.8" fill="#C98355" />)}</g>
        <path d="M22 104c-5 0-8-4-8-8 0-6 8-13 8-13s8 7 8 13c0 4-3 8-8 8z" fill="#3FB0EE" />
      </>
    ),
  },
  gelisim: {
    zemin: "#FFE9A3",
    ciz: (
      <>
        <Yer y={106} renk="#8CCB6B" />
        <rect x="12" y="8" width="22" height="98" rx="2" fill="#F4803A" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M34 ${18 + i * 10}h${i % 2 ? -7 : -12}`} stroke="#fff" strokeWidth="3" />)}
        <path d="M36 29h48" stroke="#E5484D" strokeWidth="3" strokeDasharray="5 4" />
        <path d="M62 84v20M78 84v20" stroke="#2449A8" strokeWidth="9" strokeLinecap="round" /><path d="M56 62h28l4 26H52z" fill="#17A38A" /><path d="M57 66L46 80M83 66l12-12" stroke="#F0B088" strokeWidth="7" strokeLinecap="round" />
        <circle cx="70" cy="46" r="16" fill="#FAC9A2" /><path d="M53 46c-2-22 36-22 34 0-6-8-12-9-17-9s-12 2-17 9z" fill="#5A3217" /><circle cx="64" cy="48" r="2" fill="#33210F" /><circle cx="76" cy="48" r="2" fill="#33210F" /><path d="M65 54c3 4 7 4 10 0" stroke="#A5502E" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M104 106V90" stroke="#3F8F45" strokeWidth="3.5" /><path d="M104 94c-9 0-12-6-12-11 8 0 12 4 12 11zM104 88c0-8 5-12 12-12 0 7-4 12-12 12z" fill="#3F9A4E" />
      </>
    ),
  },
  diyetisyen: {
    zemin: "#F9CFC0",
    ciz: (
      <>
        <ellipse cx="62" cy="65" rx="47" ry="46" fill="#000" opacity=".12" /><circle cx="60" cy="60" r="47" fill="#fff" /><circle cx="60" cy="60" r="37" fill="#EEF2F8" />
        <path d="M60 60V23a37 37 0 0 0-32 55.500z" fill="#57A845" /><path d="M60 60l-32 18.500a37 37 0 0 0 64 0z" fill="#F4A12E" /><path d="M60 60l32 18.500A37 37 0 0 0 60 23z" fill="#E5484D" />
        <path d="M60 23v37l-32 18.500M60 60l32 18.5" stroke="#fff" strokeWidth="4" fill="none" />
        {[[38, 46], [48, 38], [44, 58]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="6" fill="#8FD36B" /><path d={`M${x} ${y}v8`} stroke="#D8F0B4" strokeWidth="3" strokeLinecap="round" /></g>)}
        {[[48, 80], [60, 88], [72, 80], [60, 74]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="5.5" ry="3.5" fill="#FFE3A8" transform={`rotate(${i * 35} ${x} ${y})`} />)}
        <path d="M78 44c-5-4-12-1-11 7 1 6 5 11 8 11 2 0 2-1 3-1s1 1 3 1c3 0 7-5 8-11 1-8-6-11-11-7z" fill="#FFD3CC" /><path d="M78 44c0-4 2-7 5-8" stroke="#3F8F45" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M4 24v16c0 5 8 5 8 0V24M8 24v72" stroke="#5E6C8A" strokeWidth="3.5" fill="none" strokeLinecap="round" transform="translate(-2 0)" /><path d="M114 96V24c-6 4-8 18-6 34h6" fill="#5E6C8A" stroke="#5E6C8A" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      </>
    ),
  },
  kilo: {
    zemin: "#BFD0FB",
    ciz: (
      <>
        <Golge y={106} r={50} />
        <rect x="12" y="18" width="96" height="86" rx="14" fill="#fff" /><rect x="12" y="92" width="96" height="12" rx="6" fill="#C9D3E6" />
        <path d="M30 56a30 30 0 0 1 60 0z" fill="#26304A" /><path d="M37 54a23 23 0 0 1 46 0" stroke="#fff" strokeWidth="3" strokeDasharray="2 5" fill="none" /><path d="M60 54l10-17" stroke="#FF6B57" strokeWidth="3.5" strokeLinecap="round" /><circle cx="60" cy="54" r="4" fill="#FF6B57" />
        <path d="M34 66c8-4 13 2 13 10s-4 14-9 14-8-6-8-13c0-5 1-9 4-11zM86 66c-8-4-13 2-13 10s4 14 9 14 8-6 8-13c0-5-1-9-4-11z" fill="#17A38A" opacity=".85" />
        {[[30, 62], [36, 60], [42, 61], [90, 62], [84, 60], [78, 61]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" fill="#17A38A" />)}
      </>
    ),
  },
  butce: {
    zemin: "#C8EFD0",
    ciz: (
      <>
        <Golge y={106} r={42} />
        <path d="M36 84h12v20H36zM74 84h12v20H74z" fill="#E0688A" /><ellipse cx="60" cy="68" rx="42" ry="30" fill="#F58FAD" /><path d="M86 44l16-8-2 20z" fill="#E0688A" /><ellipse cx="103" cy="70" rx="9" ry="12" fill="#E0688A" /><circle cx="102" cy="66" r="1.8" fill="#7A2440" /><circle cx="102" cy="74" r="1.8" fill="#7A2440" /><circle cx="88" cy="60" r="3.2" fill="#33210F" />
        <path d="M20 62c-9-1-10-10-4-12 4-1 5 4 1 5" stroke="#E0688A" strokeWidth="3.5" fill="none" strokeLinecap="round" /><path d="M48 43c8-3 16-3 24 0" stroke="#A83C5E" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="60" cy="20" r="15" fill="#F0B21C" /><circle cx="60" cy="20" r="10.5" fill="#FFD65C" /><path d="M58 13v13c5 0 8-3 8-7M54 19l9-4M54 23l9-4" stroke="#A36E05" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M50 64c-6-5-14-1-13 8 1 7 6 13 9 13 2 0 2-1 4-1s2 1 4 1c3 0 8-6 9-13 1-9-7-13-13-8z" fill="#57A845" /><path d="M50 64c0-4 2-7 6-8" stroke="#8A5A34" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
  },
} satisfies Record<string, Cizim>;
