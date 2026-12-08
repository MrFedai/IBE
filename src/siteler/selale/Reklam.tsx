import type { CSSProperties } from "react";

export type ReklamId = "ust" | "yan" | "alt";

const ICERIK: Record<ReklamId, { baslik: string; metin: string; stil: CSSProperties; kapat: string }> = {
  ust: { baslik: "KAMPÜS KIRTASİYE", metin: "2 deftere 1 silgi. Yalnız bu dönem!", stil: { background: "#f7d21e", color: "#7a0c0c" }, kapat: "left-1 bottom-0.5" },
  yan: { baslik: "HALI YIKAMA", metin: "Yurt odasına kadar servis. Arayın, gelelim.", stil: { background: "#b9e3f5", color: "#12315c" }, kapat: "right-1 top-1" },
  alt: { baslik: "TOST EVİ", metin: "Sıra beklemeden tost. Yemekhanenin tam karşısı.", stil: { background: "#e8562a", color: "#fff" }, kapat: "right-1 bottom-0.5" },
};

/** Reklamlar akışın içindedir: birbirinin üstüne binmez, içeriği daraltır. Hepsi kapatılabilir ve geri gelmez. */
export function Reklam({ id, kapat, className }: { id: ReklamId; kapat: (id: ReklamId) => void; className?: string }) {
  const r = ICERIK[id];
  return (
    <aside aria-label={`Reklam: ${r.baslik}`} style={r.stil} className={`relative border-2 border-dashed border-black/40 px-2 py-5 text-center ${className ?? ""}`}>
      {/* Reklam düğme gibi durur ama göreve götürmez */}
      <button type="button" data-yanlis="Reklama tıkladı" className="w-full">
        <span className="sl-komik block text-[0.95rem] font-bold leading-tight break-words">{r.baslik}</span>
        <span className="block text-[0.68rem]">{r.metin}</span>
        <span className="mt-1 inline-block border border-current px-2 text-[0.68rem] font-bold">TIKLA</span>
      </button>
      <button type="button" onClick={() => kapat(id)} aria-label={`${r.baslik} reklamını kapat`} className={`absolute ${r.kapat} px-1 text-[0.6rem] underline opacity-80`}>
        reklamı kapat
      </button>
    </aside>
  );
}
