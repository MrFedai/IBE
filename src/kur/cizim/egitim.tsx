import { Golge, Yer, type Cizim } from "./Resim";

const Yazi = ({ x, y, boy, renk, children }: { x: number; y: number; boy: number; renk: string; children: string }) => (
  <text x={x} y={y} fontSize={boy} fontWeight="700" fontFamily='"IBM Plex Sans", sans-serif' textAnchor="middle" fill={renk}>{children}</text>
);

const Zar = ({ x, y, aci, renk, noktalar }: { x: number; y: number; aci: number; renk: string; noktalar: number[][] }) => (
  <g transform={`translate(${x} ${y}) rotate(${aci})`}>
    <rect x="-22" y="-22" width="44" height="44" rx="9" fill={renk} /><path d="M-22 10v3c0 5 4 9 9 9h26c5 0 9-4 9-9v-3c0 5-4 9-9 9h-26c-5 0-9-4-9-9z" fill="#000" opacity=".18" />
    {noktalar.map(([a, b]) => <circle key={`${a}${b}`} cx={a! * 11} cy={b! * 11} r="4.5" fill="#fff" />)}
  </g>
);

export const EGITIM = {
  tanitim: {
    zemin: "#FFD9A0", en: 240,
    ciz: (
      <>
        <Yer y={98} renk="#A9693B" />
        <rect x="18" y="14" width="58" height="46" rx="3" fill="#1F6B57" stroke="#8A5A34" strokeWidth="4" />
        <path d="M26 50l12-18 10 10 16-20" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M58 22h7v7" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="88" y="42" width="72" height="50" rx="4" fill="#26304A" /><rect x="93" y="47" width="62" height="40" fill="#5CC3F0" /><path d="M116 56l18 11-18 11z" fill="#fff" /><path d="M80 92h88l5 7H75z" fill="#C3CCDE" />
        <rect x="178" y="86" width="46" height="12" rx="2" fill="#E5484D" /><path d="M184 89h34v6h-34z" fill="#FFF3DE" /><rect x="182" y="74" width="40" height="12" rx="2" fill="#2563D6" /><path d="M188 77h30v6h-30z" fill="#FFF3DE" /><rect x="180" y="62" width="42" height="12" rx="2" fill="#17A38A" /><path d="M186 65h32v6h-32z" fill="#FFF3DE" />
        <path d="M188 46v10c0 6 26 6 26 0V46z" fill="#33294F" /><path d="M201 30l32 13-32 13-32-13z" fill="#4B3B78" /><path d="M228 44v14" stroke="#FFCB2E" strokeWidth="2.5" /><circle cx="228" cy="60" r="3.5" fill="#FFCB2E" />
        <path d="M34 78h26l-3 21H37z" fill="#7438C8" /><path d="M41 78L36 58M47 78V54M53 78l6-18" stroke="#E5484D" strokeWidth="4" strokeLinecap="round" /><path d="M47 60v-8" stroke="#2563D6" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  cizim: {
    zemin: "#C9E6FF",
    ciz: (
      <>
        <rect x="16" y="20" width="76" height="90" rx="3" fill="#000" opacity=".12" /><rect x="12" y="16" width="76" height="90" rx="3" fill="#fff" />
        {[22, 34, 46, 58, 70, 80].map((x) => <path key={x} d={`M${x} 12v9`} stroke="#33415C" strokeWidth="3" strokeLinecap="round" />)}
        <path d="M28 58l20-11 20 11-20 11z" fill="#FFD95A" /><path d="M28 58v24l20 12V69z" fill="#F4A12E" /><path d="M68 58v24L48 94V69z" fill="#D97A16" /><path d="M28 58l20-11 20 11v24L48 94 28 82z" fill="none" stroke="#26304A" strokeWidth="2.5" strokeLinejoin="round" />
        <g transform="translate(66 84) rotate(-48)"><path d="M0 0l14-7v14z" fill="#F7D9B0" /><path d="M0 0l5-2.5v5z" fill="#26304A" /><rect x="14" y="-7" width="46" height="14" fill="#E5484D" /><rect x="14" y="-2.5" width="46" height="5" fill="#F58A8D" /><rect x="60" y="-7" width="6" height="14" fill="#C3CCDE" /><rect x="66" y="-7" width="9" height="14" rx="3" fill="#FFB0C0" /></g>
      </>
    ),
  },
  foto: {
    zemin: "#FFD6A8",
    ciz: (
      <>
        <Golge y={100} r={48} />
        <path d="M42 26l6-11h24l6 11z" fill="#1E2740" /><rect x="10" y="26" width="100" height="70" rx="10" fill="#33415C" /><rect x="10" y="44" width="100" height="34" fill="#E5484D" />
        <rect x="20" y="20" width="16" height="7" rx="2" fill="#1E2740" /><rect x="88" y="33" width="14" height="7" rx="2" fill="#FFE58A" />
        <circle cx="60" cy="62" r="29" fill="#E8ECF5" /><circle cx="60" cy="62" r="23" fill="#1E2740" /><circle cx="60" cy="62" r="16" fill="#2F7FD1" /><circle cx="60" cy="62" r="8" fill="#123A6B" /><circle cx="53" cy="54" r="4.5" fill="#fff" opacity=".9" />
      </>
    ),
  },
  renk: {
    zemin: "#E9E4DC",
    ciz: (
      <>
        {["#E5322D", "#F27A1A", "#FFC91F", "#8CC63E", "#1FA05A", "#17A6A0", "#1E88D8", "#2D4FC4", "#6A3BC0", "#A233B0", "#D82C86", "#E5305A"].map((r, i) => {
          const u = (a: number, y: number) => `${60 + Math.cos(a) * y} ${60 + Math.sin(a) * y}`;
          const a = (i * Math.PI) / 6 - Math.PI / 2, b = a + Math.PI / 6;
          return <path key={r} d={`M${u(a, 22)}L${u(a, 52)}A52 52 0 0 1 ${u(b, 52)}L${u(b, 22)}A22 22 0 0 0 ${u(a, 22)}z`} fill={r} stroke="#E9E4DC" strokeWidth="2" />;
        })}
        <circle cx="54" cy="56" r="9" fill="#E5322D" opacity=".85" /><circle cx="66" cy="56" r="9" fill="#1E88D8" opacity=".8" /><circle cx="60" cy="66" r="9" fill="#FFC91F" opacity=".85" />
      </>
    ),
  },
  python: {
    zemin: "#FFE48A",
    ciz: (
      <>
        <path d="M6 100h108l-8 9H14z" fill="#8892A8" /><rect x="16" y="34" width="88" height="66" rx="5" fill="#26304A" /><rect x="22" y="40" width="76" height="54" fill="#12182B" />
        <path d="M28 50h14M34 60h20M34 70h12M28 80h18" stroke="#5FE0C8" strokeWidth="3.5" strokeLinecap="round" /><path d="M47 50h8M51 70h8" stroke="#F0588C" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M112 92c0 14-26 12-26-2s18-14 16-28-26-6-28-20c-2-12 4-20 12-24" stroke="#1F9A5B" strokeWidth="11" fill="none" strokeLinecap="round" /><path d="M110 92c0 10-21 9-21-2s18-14 16-28-26-6-28-20" stroke="#7BD88A" strokeWidth="3" fill="none" strokeDasharray="5 6" />
        <ellipse cx="88" cy="17" rx="14" ry="10" fill="#1F9A5B" /><circle cx="90" cy="13" r="3.5" fill="#fff" /><circle cx="91" cy="13" r="1.8" fill="#12182B" /><path d="M101 19l9 2M110 21l4-3M110 21l3 4" stroke="#E5322D" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  web: {
    zemin: "#D3F3DA",
    ciz: (
      <>
        <Golge y={104} r={46} />
        <rect x="8" y="16" width="104" height="84" rx="6" fill="#fff" /><path d="M8 22a6 6 0 0 1 6-6h92a6 6 0 0 1 6 6v10H8z" fill="#2D4FC4" />
        <circle cx="17" cy="24" r="3" fill="#FF6B57" /><circle cx="26" cy="24" r="3" fill="#FFCB2E" /><circle cx="35" cy="24" r="3" fill="#4FD08A" /><rect x="44" y="20" width="60" height="8" rx="4" fill="#fff" opacity=".85" />
        <circle cx="44" cy="66" r="25" fill="#3FB0EE" /><path d="M30 52c8-2 10 4 18 2 4 4-2 8-6 10s0 8-6 8-8-6-15-6c0-6 4-11 9-14zM50 74c6-4 12-2 16 4-4 6-9 10-14 12-4-4-6-12-2-16zM56 44c6 2 10 7 12 13-6 2-12-2-14-6z" fill="#37B36B" />
        <rect x="76" y="42" width="28" height="9" rx="2" fill="#F4803A" /><path d="M77 60h26M77 68h26M77 76h16" stroke="#B5BED2" strokeWidth="3.5" strokeLinecap="round" /><rect x="76" y="84" width="20" height="9" rx="4" fill="#2D4FC4" />
      </>
    ),
  },
  veri: {
    zemin: "#DCD6F7",
    ciz: (
      <>
        <Golge x={48} y={106} r={38} />
        {[["#17A38A", "#4FD6BC", 76], ["#F4803A", "#FFB07C", 50], ["#2563D6", "#7FB0FF", 24]].map(([koyu, acik, y]) => <g key={koyu} transform={`translate(0 ${y})`}><path d="M14 0v18c0 14 68 14 68 0V0z" fill={koyu as string} /><ellipse cx="48" cy="0" rx="34" ry="10" fill={acik as string} /><circle cx="26" cy="17" r="2.8" fill="#fff" /><path d="M36 20h18" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" /></g>)}
        <circle cx="88" cy="74" r="17" fill="#fff" stroke="#33294F" strokeWidth="5" /><path d="M100 87l12 14" stroke="#33294F" strokeWidth="7" strokeLinecap="round" /><path d="M80 70h16M80 78h10" stroke="#E5484D" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
  },
  ingilizce: {
    zemin: "#FFD3DC",
    ciz: (
      <>
        <path d="M18 14h56c6 0 10 4 10 10v30c0 6-4 10-10 10H38L22 78V64h-4c-6 0-10-4-10-10V24c0-6 4-10 10-10z" fill="#2449A8" /><Yazi x={46} y={41} boy={22} renk="#fff">Hello</Yazi>
        <path d="M102 50H56c-6 0-10 4-10 10v26c0 6 4 10 10 10h26l16 14V96h4c6 0 10-4 10-10V60c0-6-4-10-10-10z" fill="#D7263D" stroke="#FFD3DC" strokeWidth="4" /><circle cx="64" cy="73" r="4.5" fill="#fff" /><circle cx="79" cy="73" r="4.5" fill="#fff" /><circle cx="94" cy="73" r="4.5" fill="#fff" />
      </>
    ),
  },
  ispanyolca: {
    zemin: "#BFE8E0",
    ciz: (
      <>
        <Golge y={110} r={30} />
        <g transform="translate(9 15) scale(.85)">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d="M60 100L49 24q11-9 22 0z" fill={["#C8102E", "#FFC61E"][i % 2]} transform={`rotate(${-64 + i * 16} 60 100)`} />)}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d="M60 100V48" stroke="#6E2A14" strokeWidth="2.5" transform={`rotate(${-64 + i * 16} 60 100)`} />)}
        {[-48, -16, 16, 48].map((a) => <circle key={a} cx="60" cy="31" r="4.5" fill="#fff" transform={`rotate(${a} 60 100)`} />)}
        </g>
        <circle cx="60" cy="100" r="6" fill="#6E2A14" /><circle cx="60" cy="100" r="2.5" fill="#FFC61E" />
      </>
    ),
  },
  yazma: {
    zemin: "#F6DDB6",
    ciz: (
      <>
        <Yer y={100} renk="#8F5B36" />
        <rect x="10" y="88" width="56" height="13" rx="2" fill="#1E7A64" /><path d="M16 91h46v7H16z" fill="#FFF6E4" /><rect x="14" y="75" width="50" height="13" rx="2" fill="#B8324A" /><path d="M20 78h40v7H20z" fill="#FFF6E4" />
        <rect x="26" y="12" width="60" height="78" rx="2" fill="#fff" transform="rotate(6 56 50)" /><g transform="rotate(6 56 50)"><path d="M38 24h36" stroke="#26304A" strokeWidth="5" /><path d="M34 36h44M34 45h44M34 54h44M34 63h30" stroke="#B5BED2" strokeWidth="3" /><path d="M34 45h24" stroke="#FFCB2E" strokeWidth="7" opacity=".6" /></g>
        <path d="M66 82c10-26 24-48 46-60-2 26-16 48-38 56z" fill="#3D6FD9" /><path d="M66 84c12-22 24-40 42-56" stroke="#1C3C78" strokeWidth="2.5" fill="none" /><path d="M66 82l-5 12 10-7z" fill="#26304A" />
      </>
    ),
  },
  olasilik: {
    zemin: "#C4EBCB",
    ciz: (
      <>
        <Golge x={64} y={108} r={46} />
        <Zar x={42} y={72} aci={-14} renk="#E5322D" noktalar={[[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]]} /><Zar x={85} y={84} aci={12} renk="#2563D6" noktalar={[[-1, -1], [0, 0], [1, 1]]} />
        <circle cx="84" cy="32" r="20" fill="#F0B21C" /><circle cx="84" cy="32" r="14.5" fill="#FFD65C" /><path d="M84 22l3 7 7 .5-5.5 4.5 2 7-6.5-4-6.5 4 2-7-5.5-4.5 7-.5z" fill="#C98A08" /><path d="M56 20c3-7 8-11 14-13M112 44c1-7 0-13-4-18" stroke="#3F9A5E" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  istatistik: {
    zemin: "#D3E0FA",
    ciz: (
      <>
        <rect x="10" y="12" width="100" height="94" rx="5" fill="#fff" />
        <path d="M20 22v74h82" stroke="#33415C" strokeWidth="3" fill="none" /><rect x="28" y="70" width="13" height="25" fill="#17A38A" /><rect x="46" y="58" width="13" height="37" fill="#F4803A" /><rect x="64" y="64" width="13" height="31" fill="#E5484D" /><rect x="82" y="46" width="13" height="49" fill="#7438C8" />
        <circle cx="48" cy="36" r="16" fill="#FFCB2E" /><path d="M48 36V20a16 16 0 0 1 15 21z" fill="#2563D6" /><path d="M48 36l15 5a16 16 0 0 1-13 11z" fill="#E5484D" />
      </>
    ),
  },
  analiz: {
    zemin: "#F2C9A6",
    ciz: (
      <>
        <rect x="6" y="14" width="108" height="84" rx="4" fill="#8A5A34" /><rect x="12" y="20" width="96" height="72" fill="#1F5B4A" />
        <path d="M24 82h76M30 88V28" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" /><path d="M46 82V56c8-16 18-20 32-8v34z" fill="#FFCB2E" opacity=".55" /><path d="M34 76c8-4 12-32 28-34 16 0 18 22 36-6" stroke="#FFCB2E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M96 48c-6-3-7 3-7 10v8c0 7-2 11-7 8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="18" y="98" width="84" height="6" rx="2" fill="#6E4424" /><rect x="28" y="93" width="16" height="5" rx="1.5" fill="#fff" /><rect x="50" y="93" width="11" height="5" rx="1.5" fill="#F58A8D" /><rect x="78" y="90" width="18" height="8" rx="2" fill="#33415C" />
      </>
    ),
  },
} satisfies Record<string, Cizim>;
