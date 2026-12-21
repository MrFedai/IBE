import { useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Maximize2 } from "lucide-react";
import projeler from "virtual:projeler";
import { Gosterim, adres } from "../projeler/Projeler";

export const SUNUM_KLASORU = "IBE-Hafta12-Sunum";
export const SUNUM_DOSYASI = "site/index.html";

/** Akışın ilk adımı: Hafta 12 sunumu (eklenen proje olduğu gibi, yalıtılmış gösterimle). Sonra Etkinlik 1 gelir. */
export function Sunum({ gizli }: { gizli: boolean }) {
  const git = useNavigate();
  const gosterim = useRef<HTMLDivElement>(null);
  const varMi = projeler.some((p) => p.klasor.normalize() === SUNUM_KLASORU && p.dosyalar.includes(SUNUM_DOSYASI));
  return (
    <main className={gizli ? "hidden" : "flex min-h-0 flex-1 flex-col"}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2">
        <h2 className="text-[1.15rem] font-bold s18">Sunum: Hafta 12, Tasarım Süreci ve Tasarımcılar</h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="dgm" onClick={() => gosterim.current?.requestFullscreen?.().catch(() => {})}><Maximize2 aria-hidden />Tam ekran</button>
          <button type="button" className="dgm dgm-ana" onClick={() => git("/tasarimlar")}>Sıradaki: Etkinlik 1<ArrowRight aria-hidden /></button>
        </div>
      </div>
      <div ref={gosterim} className="flex min-h-[75dvh] flex-1 flex-col bg-surface min-[900px]:min-h-0">
        {varMi ? <Gosterim yol={adres(SUNUM_KLASORU, SUNUM_DOSYASI)} dosya={SUNUM_DOSYASI} />
          : <p className="m-auto p-6 text-muted">Sunum bu kopyada yok: <code>public/projeler/{SUNUM_KLASORU}/{SUNUM_DOSYASI}</code></p>}
      </div>
    </main>
  );
}
