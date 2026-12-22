import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Maximize2 } from "lucide-react";
import projeler from "virtual:projeler";
import { useKatilimci } from "../katilim/kimlik";
import { pusulaIletisi, pusulaKaydet, pusulaKaydi } from "../katilim/pusulaKayit";
import { Gosterim, adres } from "../projeler/Projeler";

const KLASOR = "tasarım-pusulası";

/** Etkinlik 1: eklenen proje olduğu gibi, Projeler'deki yalıtılmış gösterimle açılır.
 *  Yalıtılmış çerçevenin kendi depolaması yok; yanıtlar iletiyle gelir ve katılımcının kimliğiyle burada saklanır. */
export function Pusula({ gizli }: { gizli: boolean }) {
  const git = useNavigate();
  const gosterim = useRef<HTMLDivElement>(null);
  const ben = useKatilimci();
  const benId = ben?.id ?? null;
  const varMi = projeler.some((p) => p.klasor.normalize() === KLASOR && p.dosyalar.includes("index.html"));

  useEffect(() => {
    const cerceve = () => gosterim.current?.querySelector("iframe")?.contentWindow ?? null;
    const yukle = () => {
      const k = benId ? pusulaKaydi(benId) : null;
      cerceve()?.postMessage({ ibe: "pusula-yukle", v: 1, answers: k?.yanitlar ?? {}, completedCats: k?.biten ?? {} }, "*");
    };
    const dinle = (e: MessageEvent) => {
      if (!e.source || e.source !== cerceve()) return;
      const veri = e.data as { ibe?: unknown } | null;
      if (veri?.ibe === "pusula-hazir") return yukle();
      const ileti = pusulaIletisi(e.data);
      if (ileti && benId) pusulaKaydet(benId, ileti);
    };
    addEventListener("message", dinle);
    yukle(); // kişi değişince (çıkış / yeni giriş) çerçeve o kişinin yanıtlarına döner
    return () => removeEventListener("message", dinle);
  }, [benId]);

  return (
    <main className={gizli ? "hidden" : "flex min-h-0 flex-1 flex-col"}>
      <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-1.5 min-[900px]:flex-wrap min-[900px]:px-4 min-[900px]:py-2">
        <h2 className="min-w-0 truncate text-[1rem] font-bold s18 min-[900px]:text-[1.15rem]"><span className="max-[899px]:hidden">Etkinlik 1: </span>Tasarım Pusulası</h2>
        <div className="flex shrink-0 gap-2">
          <button type="button" className="dgm" aria-label="Tam ekran" onClick={() => gosterim.current?.requestFullscreen?.().catch(() => {})}><Maximize2 aria-hidden /><span className="max-[899px]:hidden">Tam ekran</span></button>
          <button type="button" className="dgm dgm-ana" onClick={() => git("/kur")} aria-label="Sıradaki: Etkinlik 2">Sıradaki<span className="max-[899px]:hidden">: Etkinlik 2</span><ArrowRight aria-hidden /></button>
        </div>
      </div>
      <div ref={gosterim} className="flex min-h-0 flex-1 flex-col bg-surface sunum:[&>iframe]:[zoom:calc(var(--punto)/1px)]">
        {varMi ? <Gosterim yol={adres(KLASOR, "index.html")} dosya="index.html" /> : <p className="m-auto p-6 text-muted">Tasarım Pusulası bu kopyada yok: <code>public/projeler/{KLASOR}/</code></p>}
      </div>
    </main>
  );
}
