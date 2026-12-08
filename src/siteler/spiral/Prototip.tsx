import { useState } from "react";
import { BellRing, Check } from "lucide-react";
import type { OzellikId, Secenek } from "./risk";

const TAM_ASAMA = ["Alındı", "Ocakta", "Tabakta", "Bankoda", "Teslim"];
const KISA_ASAMA = ["Alındı", "Hazırlanıyor", "Hazır"];

/** Denenebilir küçük prototipler. Sipariş bittiğinde aynı bileşen gerçek sayfada da kullanılır. */
export function Prototip({ id, secenek, urunAdi }: { id: OzellikId; secenek: Exclude<Secenek, "ertele">; urunAdi: string }) {
  if (id === "takip") return <Takip asamalar={secenek === "tam" ? TAM_ASAMA : KISA_ASAMA} />;
  if (id === "iptal") return <Iptal urunAdi={urunAdi} tam={secenek === "tam"} />;
  return <Bildirim urunAdi={urunAdi} tam={secenek === "tam"} />;
}

function Takip({ asamalar }: { asamalar: string[] }) {
  const [a, setA] = useState(0);
  return (
    <div>
      <ol className="flex">
        {asamalar.map((ad, i) => (
          <li key={ad} className="min-w-0 flex-1 text-center text-[0.7rem]" aria-current={i === a ? "step" : undefined}>
            <span className="relative mx-auto mb-1 grid h-5 place-items-center">
              <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2" style={{ background: i <= a ? "var(--sp-vurgu)" : "var(--sp-cizgi)" }} />
              <span className="relative grid size-5 place-items-center rounded-full text-white" style={{ background: i <= a ? "var(--sp-vurgu)" : "var(--sp-cizgi)" }}>{i <= a && <Check aria-hidden className="size-3" />}</span>
            </span>
            <span className={i === a ? "font-bold" : ""}>{ad}</span>
          </li>
        ))}
      </ol>
      <button type="button" className="mt-2 text-[0.78rem] font-semibold text-[var(--sp-vurgu)] underline" onClick={() => setA((x) => (x + 1) % asamalar.length)}>
        {a === asamalar.length - 1 ? "Baştan göster" : "Sonraki aşamayı göster"}
      </button>
    </div>
  );
}

function Iptal({ urunAdi, tam }: { urunAdi: string; tam: boolean }) {
  const [iptal, setIptal] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 text-[0.82rem]">
      <span>
        <b className={iptal ? "line-through" : ""}>{urunAdi}</b>
        <span className="block text-[0.72rem] text-[var(--sp-soluk)]">{iptal ? "İptal edildi" : tam ? "Teslime kadar iptal edilebilir" : "İlk 2 dakika iptal edilebilir"}</span>
      </span>
      <button type="button" className="sp-ikincil !px-3 !py-1.5" onClick={() => setIptal(!iptal)}>{iptal ? "Geri al" : "İptal et"}</button>
    </div>
  );
}

function Bildirim({ urunAdi, tam }: { urunAdi: string; tam: boolean }) {
  const iletiler = tam ? ["siparişin alındı", "hazırlanıyor", "hazır, bankodan alabilirsin"] : ["hazır, bankodan alabilirsin"];
  const [n, setN] = useState(0);
  return (
    <div className="flex items-center gap-4">
      <div className="h-24 w-32 shrink-0 rounded-t-2xl border-x-4 border-t-4 border-[var(--sp-murekkep)] bg-[var(--sp-vurgu-acik)] p-1.5">
        {n > 0 && (
          <p role="status" className="flex gap-1 rounded-md bg-white p-1.5 text-[0.66rem] leading-tight">
            <BellRing aria-hidden className="size-3 shrink-0 text-[var(--sp-vurgu)]" />
            {urunAdi}: {iletiler[(n - 1) % iletiler.length]}
          </p>
        )}
      </div>
      <button type="button" className="sp-ikincil !px-3 !py-1.5" onClick={() => setN(n + 1)}>Bildirimi dene</button>
    </div>
  );
}
