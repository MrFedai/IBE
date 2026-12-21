import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Maximize2 } from "lucide-react";
import projeler from "virtual:projeler";
import { useKatilimci } from "../katilim/kimlik";
import { pusulaIletisi, pusulaKaydet, pusulaKaydi } from "../katilim/pusulaKayit";
import { Gosterim, adres } from "../projeler/Projeler";

const KLASOR = "tasarım-pusulası";

/** Etkinlik 2: eklenen proje olduğu gibi, Projeler'deki yalıtılmış gösterimle açılır.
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
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2">
        <h2 className="text-[1.15rem] font-bold s18">Etkinlik 2: Tasarım Pusulası</h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="dgm" onClick={() => gosterim.current?.requestFullscreen?.().catch(() => {})}><Maximize2 aria-hidden />Tam ekran</button>
          <button type="button" className="dgm dgm-ana" onClick={() => git("/kur")}>Sıradaki: Etkinlik 3<ArrowRight aria-hidden /></button>
        </div>
      </div>
      <div ref={gosterim} className="flex min-h-[75dvh] flex-1 flex-col bg-surface min-[900px]:min-h-0 sunum:[&>iframe]:[zoom:calc(var(--punto)/1px)]">
        {varMi ? <Gosterim yol={adres(KLASOR, "index.html")} dosya="index.html" /> : <p className="m-auto p-6 text-muted">Tasarım Pusulası bu kopyada yok: <code>public/projeler/{KLASOR}/</code></p>}
      </div>
    </main>
  );
}
