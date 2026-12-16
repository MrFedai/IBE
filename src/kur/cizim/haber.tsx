import { Golge, Yer, type Cizim } from "./Resim";

const Agac = ({ x, y, r = 12 }: { x: number; y: number; r?: number }) => <><path d={`M${x} ${y}v${r * 1.6}`} stroke="#8A5A34" strokeWidth={r / 3} /><circle cx={x} cy={y - r / 3} r={r} fill="#3FA65A" /><circle cx={x - r / 3} cy={y - r / 1.5} r={r / 2.2} fill="#6CC47E" /></>;

const Pencereler = ({ xler, yler, en = 8, boy = 9, yanik = [] as number[], renk = "#CFE8F7" }: { xler: number[]; yler: number[]; en?: number; boy?: number; yanik?: number[]; renk?: string }) => (
  <>{yler.flatMap((y, j) => xler.map((x, i) => <rect key={`${x}-${y}`} x={x} y={y} width={en} height={boy} rx="1" fill={yanik.includes(j * xler.length + i) ? "#FFD95A" : renk} />))}</>
);

export const HABER = {
  tanitim: {
    zemin: "#BFE4F8", en: 240,
    ciz: (
      <>
        <circle cx="204" cy="24" r="13" fill="#FFCB3D" />
        <path d="M26 30c0-8 12-10 15-3 8-3 13 8 4 10H28c-6 0-7-6-2-7zM150 20c0-6 9-8 12-2 6-2 10 6 3 8h-14c-5 0-5-5-1-6z" fill="#fff" />
        <Yer y={96} renk="#7CC36A" />
        <rect x="22" y="56" width="132" height="42" fill="#F3D9B1" /><path d="M16 56h144l-8-10H24z" fill="#C4553B" />
        <path d="M74 98V30h28v68z" fill="#E9C591" /><path d="M70 30l18-18 18 18z" fill="#C4553B" />
        <circle cx="88" cy="42" r="8" fill="#fff" stroke="#7A4A2A" strokeWidth="2" /><path d="M88 37v5h4" stroke="#7A4A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
        <Pencereler xler={[28, 42, 56, 110, 124, 138]} yler={[62, 78]} boy={11} renk="#4E88B8" />
        <path d="M80 98V74a8 8 0 0 1 16 0v24z" fill="#7A4A2A" />
        <Agac x={10} y={78} /><Agac x={166} y={80} r={10} />
        <g transform="translate(174 40) rotate(7)">
          <rect x="3" y="4" width="50" height="64" rx="2" fill="#000" opacity=".15" /><rect width="50" height="64" rx="2" fill="#fff" />
          <rect x="5" y="5" width="40" height="9" fill="#26355E" /><rect x="5" y="18" width="22" height="17" fill="#F4803A" /><circle cx="12" cy="24" r="3" fill="#FFE08A" /><path d="M5 35l8-8 6 5 4-3 4 4v2z" fill="#3F8F45" />
          <path d="M31 20h14M31 26h14M31 32h10M5 42h40M5 48h40M5 54h28" stroke="#A7B0C2" strokeWidth="2.5" />
        </g>
      </>
    ),
  },
  kutuphane: {
    zemin: "#2A2F6B",
    ciz: (
      <>
        <path d="M96 12a13 13 0 1 0 12 19 11 11 0 0 1-12-19z" fill="#FFE58A" />
        {[[14, 18], [34, 10], [60, 14], [78, 26], [10, 42], [112, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="#fff" />)}
        <Yer y={100} renk="#1B1F4D" />
        <path d="M14 50l46-24 46 24z" fill="#F0DDBF" /><circle cx="60" cy="41" r="5" fill="#C9A66B" />
        <rect x="16" y="50" width="88" height="7" fill="#D9BE92" /><rect x="20" y="57" width="80" height="37" fill="#8A6B45" />
        <rect x="32" y="62" width="14" height="32" fill="#FFD95A" /><rect x="53" y="62" width="14" height="32" fill="#FFF0B3" /><rect x="74" y="62" width="14" height="32" fill="#FFD95A" />
        {[22, 45, 67, 90].map((x) => <rect key={x} x={x} y="57" width="8" height="37" fill="#F0DDBF" />)}
        <rect x="14" y="94" width="92" height="5" fill="#F0DDBF" /><rect x="8" y="99" width="104" height="6" fill="#D9BE92" />
      </>
    ),
  },
  otobus: {
    zemin: "#FFE08F",
    ciz: (
      <>
        <Yer y={94} renk="#8892A8" /><path d="M-60 107h26M-16 107h26M28 107h26M72 107h26M116 107h26M160 107h26" stroke="#fff" strokeWidth="3" />
        <rect x="8" y="30" width="104" height="60" rx="9" fill="#1E9A6E" /><rect x="8" y="66" width="104" height="8" fill="#fff" />
        {[15, 37, 59].map((x) => <rect key={x} x={x} y="40" width="19" height="20" rx="3" fill="#CDEBFA" />)}
        <path d="M86 40h19c4 0 7 3 7 7v15H86z" fill="#CDEBFA" /><path d="M95 62v28" stroke="#13694A" strokeWidth="2" />
        <rect x="38" y="21" width="44" height="13" rx="3" fill="#26355E" /><path d="M44 27.500h20M69 24l5 3.5-5 3.500z" stroke="#FFD23F" strokeWidth="3" fill="#FFD23F" />
        {[32, 88].map((x) => <g key={x}><circle cx={x} cy="90" r="11" fill="#26304A" /><circle cx={x} cy="90" r="4.5" fill="#DDE3F0" /></g>)}
        <rect x="106" y="76" width="6" height="7" rx="2" fill="#FFF3BF" />
      </>
    ),
  },
  yurt: {
    zemin: "#F9CDBD",
    ciz: (
      <>
        <Yer y={102} renk="#B9876E" />
        <rect x="28" y="24" width="64" height="78" fill="#F7F0E4" /><rect x="24" y="17" width="72" height="9" rx="2" fill="#2B7A78" />
        <Pencereler xler={[36, 54, 72]} yler={[33, 52, 71]} en={12} boy={12} yanik={[1, 3, 8]} renk="#6FB4D6" />
        <rect x="52" y="88" width="16" height="14" fill="#2B7A78" />
        <path d="M16 102V30M22 102V30M16 40h6M16 52h6M16 64h6M16 76h6M16 88h6" stroke="#8A5A34" strokeWidth="2.5" />
        <path d="M100 46h10v-8M110 38H98" stroke="#33415C" strokeWidth="3" fill="none" strokeLinecap="round" /><rect x="90" y="32" width="22" height="10" rx="3" fill="#F4803A" /><path d="M100 46v14" stroke="#33415C" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M92 24v20c-4 4-8 2-8-4V24z" fill="#F4803A" opacity=".85" />
      </>
    ),
  },
  basketbol: {
    zemin: "#BCD7FF",
    ciz: (
      <>
        <rect x="18" y="8" width="72" height="50" rx="3" fill="#fff" stroke="#26355E" strokeWidth="3.5" /><rect x="40" y="24" width="28" height="22" fill="none" stroke="#E5484D" strokeWidth="3" />
        <path d="M34 54l6 30M44 54l4 32M54 54v33M64 54l-4 32M74 54l-6 30M36 62h36M38 72h32M40 82h28" stroke="#8FA0BF" strokeWidth="2" fill="none" />
        <ellipse cx="54" cy="53" rx="22" ry="5" fill="none" stroke="#F0562E" strokeWidth="4.5" />
        <circle cx="88" cy="86" r="23" fill="#F08A2C" /><path d="M65 86h46M88 63v46M72 70c9 9 9 23 0 32M104 70c-9 9-9 23 0 32" stroke="#6B3410" strokeWidth="2.5" fill="none" />
      </>
    ),
  },
  salon: {
    zemin: "#D8F0C0",
    ciz: (
      <>
        <Yer y={98} renk="#6E7FA3" />
        <circle cx="60" cy="34" r="25" fill="#fff" stroke="#7438C8" strokeWidth="5" /><path d="M60 19v15l11 7" stroke="#26304A" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[0, 90, 180, 270].map((a) => <path key={a} d="M60 13v4" stroke="#7438C8" strokeWidth="3" transform={`rotate(${a} 60 34)`} />)}
        <path d="M24 84h72" stroke="#8892A8" strokeWidth="6" />
        <rect x="18" y="66" width="11" height="36" rx="4" fill="#E5484D" /><rect x="30" y="71" width="8" height="26" rx="3" fill="#26304A" /><rect x="91" y="66" width="11" height="36" rx="4" fill="#E5484D" /><rect x="82" y="71" width="8" height="26" rx="3" fill="#26304A" />
        <path d="M11 84h7M102 84h7" stroke="#8892A8" strokeWidth="6" strokeLinecap="round" />
      </>
    ),
  },
  voleybol: {
    zemin: "#FFCF8F",
    ciz: (
      <>
        <Yer y={104} renk="#E79B4C" />
        <path d="M-400 62H520M-400 98H520" stroke="#fff" strokeWidth="5" /><path d="M-400 74H520M-400 86H520" stroke="#fff" strokeWidth="1.8" />
        {Array.from({ length: 44 }, (_, i) => <path key={i} d={`M${-200 + i * 12} 62v36`} stroke="#fff" strokeWidth="1.8" />)}
        <circle cx="60" cy="42" r="32" fill="#fff" /><path d="M60 42c-2-14 4-26 14-30 12 5 19 16 18 30-10-8-22-8-32 0z" fill="#2563D6" /><path d="M60 42c13-5 26-3 32 5-2 13-11 23-23 26 2-13-1-24-9-31z" fill="#FFCB2E" /><path d="M60 42c9 9 10 22 4 32-13 1-25-5-31-17 12 0 22-6 27-15z" fill="#2563D6" /><path d="M60 42c-11 8-22 7-31 5-2-13 4-25 14-32 2 12 7 22 17 27z" fill="#FFCB2E" />
        <circle cx="60" cy="42" r="32" fill="none" stroke="#1C3C78" strokeWidth="2.5" />
      </>
    ),
  },
  konser: {
    zemin: "#3A1E5E",
    ciz: (
      <>
        <path d="M20 0L4 100h44zM100 0L72 100h44z" fill="#FF7BB0" opacity=".28" /><path d="M60 0L30 100h60z" fill="#FFE58A" opacity=".28" />
        <Yer y={96} renk="#1F0F38" />
        <path d="M56 12l10-2 6 46h-10z" fill="#8A4B22" /><rect x="52" y="4" width="17" height="11" rx="3" fill="#5E3014" transform="rotate(-8 60 10)" />
        <path d="M50 56c-12-2-19 8-12 18-12 8-8 30 22 30s40-18 28-32c-4-5-2-8 0-12 2-6-6-9-12-5-8 5-16 4-26 1z" fill="#F0562E" /><circle cx="65" cy="73" r="8" fill="#5E1B0B" /><rect x="52" y="89" width="22" height="5" rx="2" fill="#5E1B0B" transform="rotate(-6 63 91)" />
        <path d="M60 14l5 76M64 13l5 76" stroke="#FFF3D6" strokeWidth="1.5" />
        <path d="M16 44V26l14-4v18" stroke="#5FE0C8" strokeWidth="3.5" fill="none" /><circle cx="12" cy="45" r="5" fill="#5FE0C8" /><circle cx="26" cy="41" r="5" fill="#5FE0C8" />
        <path d="M104 62V40" stroke="#FFD23F" strokeWidth="3.5" /><circle cx="100" cy="63" r="5" fill="#FFD23F" /><path d="M104 40c7 2 9 6 7 12" stroke="#FFD23F" strokeWidth="3.5" fill="none" />
      </>
    ),
  },
  sergi: {
    zemin: "#F3E6D2",
    ciz: (
      <>
        <Yer y={100} renk="#B98A5E" />
        <path d="M34 4l-18 14M34 4l18 14M88 8l-14 12M88 8l14 12" stroke="#8A7A66" strokeWidth="1.8" />
        <rect x="10" y="18" width="50" height="62" fill="#C9962F" /><rect x="15" y="23" width="40" height="52" fill="#7FCDEB" /><circle cx="44" cy="34" r="6" fill="#FFCB3D" /><path d="M15 62l14-20 10 13 6-7 10 14v13H15z" fill="#2E8B6D" /><path d="M15 68q10-5 20 0t20 0v7H15z" fill="#2563D6" />
        <rect x="68" y="20" width="42" height="42" fill="#26304A" /><rect x="72" y="24" width="34" height="34" fill="#FFF8EA" /><circle cx="83" cy="36" r="8" fill="#E5484D" /><path d="M86 54l8-18 9 18z" fill="#FFCB3D" /><rect x="76" y="46" width="11" height="8" fill="#7438C8" />
        <path d="M82 100V84a7 7 0 0 1 14 0v16z" fill="#E5484D" /><circle cx="89" cy="72" r="6" fill="#8A5A34" />
      </>
    ),
  },
  film: {
    zemin: "#1F4663",
    ciz: (
      <>
        {[[12, 14], [30, 6], [104, 10], [112, 34], [8, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="#fff" />)}
        <Yer y={98} renk="#2E7A52" />
        <g transform="rotate(-12 20 46)"><rect x="18" y="28" width="84" height="14" rx="2" fill="#fff" />{[24, 44, 64, 84].map((x) => <path key={x} d={`M${x} 28h10l-7 14h-10z`} fill="#26304A" />)}</g>
        <rect x="18" y="46" width="84" height="52" rx="3" fill="#26304A" />{[18, 38, 58, 78].map((x) => <path key={x} d={`M${x + 8} 46h11l-7 11h-11z`} fill="#fff" />)}
        <path d="M50 66l24 13-24 13z" fill="#FFCB3D" />
        <path d="M2 80h20l-3 28H5z" fill="#fff" /><path d="M6 80l2 28M12 80v28M18 80l-2 28" stroke="#E5484D" strokeWidth="3" /><circle cx="6" cy="78" r="5" fill="#FFE9A8" /><circle cx="13" cy="75" r="6" fill="#FFF3CF" /><circle cx="19" cy="78" r="5" fill="#FFE9A8" />
      </>
    ),
  },
  lab: {
    zemin: "#D9D2FB",
    ciz: (
      <>
        <Yer y={102} renk="#8E7FD1" />
        <path d="M44 14h24v30l24 48c3 6-1 10-7 10H27c-6 0-10-4-7-10l24-48z" fill="#fff" opacity=".85" />
        <path d="M36 62h40l15 31c2 5 0 7-5 7H26c-5 0-7-2-5-7z" fill="#17B890" /><path d="M36 62q10-5 20 0t20 0l4 8H32z" fill="#4FE0BC" />
        <circle cx="46" cy="82" r="5" fill="#C8FFF0" /><circle cx="64" cy="76" r="3.5" fill="#C8FFF0" /><circle cx="70" cy="90" r="4" fill="#C8FFF0" /><circle cx="56" cy="50" r="3.5" fill="#4FE0BC" /><circle cx="60" cy="36" r="2.5" fill="#4FE0BC" /><circle cx="54" cy="4" r="4" fill="#4FE0BC" />
        <rect x="40" y="10" width="32" height="6" rx="3" fill="#6B57C4" />
        <path d="M94 44h16v46a8 8 0 0 1-16 0z" fill="#fff" opacity=".85" /><path d="M94 62h16v28a8 8 0 0 1-16 0z" fill="#F0588C" /><rect x="91" y="40" width="22" height="5" rx="2.5" fill="#6B57C4" />
      </>
    ),
  },
  gozlem: {
    zemin: "#141B45",
    ciz: (
      <>
        {[[14, 12], [38, 22], [22, 46], [60, 10], [108, 56], [46, 46], [112, 84]].map(([x, y], i) => <path key={i} d={`M${x} ${y! - 4}l1 3 3 1-3 1-1 3-1-3-3-1 3-1z`} fill="#FFF3BF" />)}
        <circle cx="94" cy="24" r="12" fill="#F4A261" /><ellipse cx="94" cy="24" rx="21" ry="5" fill="none" stroke="#FFE0B8" strokeWidth="3" transform="rotate(-18 94 24)" />
        <Yer y={106} renk="#2D3777" />
        <path d="M54 78L36 108M58 78v30M62 78l18 30" stroke="#C9962F" strokeWidth="4.5" strokeLinecap="round" />
        <g transform="rotate(-34 58 72)"><rect x="24" y="62" width="48" height="20" rx="3" fill="#E8ECF8" /><rect x="70" y="58" width="28" height="28" rx="3" fill="#F0562E" /><rect x="94" y="56" width="6" height="32" rx="2" fill="#FFD9A0" /><rect x="12" y="66" width="13" height="12" rx="2" fill="#8892C4" /><rect x="44" y="62" width="6" height="20" fill="#F0562E" /></g>
        <circle cx="58" cy="76" r="6" fill="#C9962F" />
      </>
    ),
  },
  robot: {
    zemin: "#C6F0EC",
    ciz: (
      <>
        <Golge y={110} r={34} />
        <path d="M60 20V8" stroke="#33415C" strokeWidth="3.5" /><circle cx="60" cy="7" r="5" fill="#E5484D" />
        <rect x="32" y="18" width="56" height="38" rx="10" fill="#F4803A" /><rect x="39" y="25" width="42" height="24" rx="7" fill="#26304A" /><circle cx="51" cy="36" r="5" fill="#5FE0F0" /><circle cx="69" cy="36" r="5" fill="#5FE0F0" /><path d="M54 44h12" stroke="#5FE0F0" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="26" y="30" width="6" height="14" rx="3" fill="#33415C" /><rect x="88" y="30" width="6" height="14" rx="3" fill="#33415C" /><rect x="54" y="56" width="12" height="6" fill="#33415C" />
        <rect x="36" y="61" width="48" height="32" rx="7" fill="#F4803A" /><rect x="45" y="68" width="30" height="16" rx="3" fill="#FFF3D6" /><path d="M49 78l5-5 5 4 6-6 6 5" stroke="#17A38A" strokeWidth="2.5" fill="none" />
        <path d="M36 68L20 76v10M84 68l17-9V48" stroke="#33415C" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M95 48c0-8 12-8 12 0M14 86c0 8 12 8 12 0" stroke="#33415C" strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="30" y="93" width="60" height="16" rx="8" fill="#33415C" />{[40, 53, 67, 80].map((x) => <circle key={x} cx={x} cy="101" r="4" fill="#C9D3E6" />)}
      </>
    ),
  },
} satisfies Record<string, Cizim>;
