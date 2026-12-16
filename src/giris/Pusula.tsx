import { useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Maximize2 } from "lucide-react";
import projeler from "virtual:projeler";
import { Gosterim, adres } from "../projeler/Projeler";

const KLASOR = "tasarım-pusulası";

/** Etkinlik 1: eklenen proje olduğu gibi, Projeler'deki yalıtılmış gösterimle açılır. */
export function Pusula({ gizli }: { gizli: boolean }) {
  const git = useNavigate();
  const gosterim = useRef<HTMLDivElement>(null);
  const varMi = projeler.some((p) => p.klasor.normalize() === KLASOR && p.dosyalar.includes("index.html"));
  return (
    <main className={gizli ? "hidden" : "flex min-h-0 flex-1 flex-col"}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2">
        <h2 className="text-[1.15rem] font-bold s18">Etkinlik 1: Tasarım Pusulası</h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="dgm" onClick={() => gosterim.current?.requestFullscreen?.().catch(() => {})}><Maximize2 aria-hidden />Tam ekran</button>
          <button type="button" className="dgm dgm-ana" onClick={() => git("/tasarimlar")}>Sıradaki: Etkinlik 2<ArrowRight aria-hidden /></button>
        </div>
      </div>
      <div ref={gosterim} className="flex min-h-[75dvh] flex-1 flex-col bg-surface min-[900px]:min-h-0 sunum:[&>iframe]:[zoom:calc(var(--punto)/1px)]">
        {varMi ? <Gosterim yol={adres(KLASOR, "index.html")} dosya="index.html" /> : <p className="m-auto p-6 text-muted">Tasarım Pusulası bu kopyada yok: <code>public/projeler/{KLASOR}/</code></p>}
      </div>
    </main>
  );
}
