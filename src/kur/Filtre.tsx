import type { ReactNode } from "react";
import { FILTRE, type Ihtiyac } from "./oyun";

/** Gizli ihtiyacın ekrandaki hali. Sabit: yanıp sönme, titreme, geçiş yok. "Acelesi var" süre sınırıdır, görüntüye dokunmaz. */
export function Filtre({ ihtiyac, children }: { ihtiyac: Ihtiyac; children: ReactNode }) {
  if (ihtiyac === "telefon")
    return <div data-filtre={ihtiyac} className="h-full bg-surface2"><div className="mx-auto h-full border-x-8 border-text" style={{ maxWidth: FILTRE.telefonPx }}>{children}</div></div>;
  return (
    <div data-filtre={ihtiyac} className="h-full" style={{ filter: ihtiyac === "gozluk" ? FILTRE.bulaniklik : ihtiyac === "renkkoru" ? "url(#ibe-doteranopi)" : undefined }}>
      {ihtiyac === "renkkoru" && (
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter id="ibe-doteranopi"><feColorMatrix type="matrix" values={FILTRE.doteranopi.map((s) => [...s, 0, 0].join(" ")).join(" ") + " 0 0 0 1 0"} /></filter>
        </svg>
      )}
      {children}
    </div>
  );
}
