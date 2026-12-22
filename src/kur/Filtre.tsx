import { useId, type ReactNode } from "react";
import { FILTRE, type Ihtiyac } from "./oyun";

/** Karşılaştırmada sınıfa gösterilebilen filtreler ("Acelesi var" görüntüye dokunmaz) */
const GOSTERIMLER = { gozluk: "Bulanık görme", renkkoru: "Renk körlüğü", telefon: "Telefonda tek el" } as const;
export type Gosterim = keyof typeof GOSTERIMLER;

/** Gizli ihtiyacın ekrandaki hali; null = filtresiz. Sabit: yanıp sönme, titreme, geçiş yok. "Acelesi var" süre sınırıdır, görüntüye dokunmaz. */
export function Filtre({ ihtiyac, children }: { ihtiyac: Ihtiyac | null; children: ReactNode }) {
  const kimlik = `ibe-doteranopi-${useId()}`; // aynı sayfada birden çok site olabilir
  if (!ihtiyac) return children;
  if (ihtiyac === "telefon")
    return <div data-filtre={ihtiyac} className="h-full bg-surface2"><div className="mx-auto h-full border-x-8 border-text" style={{ maxWidth: FILTRE.telefonPx }}>{children}</div></div>;
  return (
    <div data-filtre={ihtiyac} className="h-full" style={{ filter: ihtiyac === "gozluk" ? FILTRE.bulaniklik : ihtiyac === "renkkoru" ? `url(#${kimlik})` : undefined }}>
      {ihtiyac === "renkkoru" && (
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter id={kimlik}><feColorMatrix type="matrix" values={FILTRE.doteranopi.map((s) => [...s, 0, 0].join(" ")).join(" ") + " 0 0 0 1 0"} /></filter>
        </svg>
      )}
      {children}
    </div>
  );
}

/**
 * Teslim edilen siteler başkasının gözüyle: seçilen filtre bütün önizlemelere uygulanır. Yalnız gizli ihtiyaç açıklandıktan sonra gösterilir.
 * Geniş ekranda başlık satırının sağında (önizlemelerin boyu azalmaz), telefonda önizlemelerin hemen üstündedir.
 */
export function FiltreSec({ secili, sec, not }: { secili: Gosterim | null; sec: (g: Gosterim | null) => void; not?: string }) {
  return (
    <div role="group" aria-label="Siteleri filtreyle gör" data-test="filtre-sec" className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-1 min-[900px]:!col-[2] min-[900px]:row-start-1 min-[900px]:justify-self-end min-[900px]:max-w-[44rem] min-[900px]:justify-end min-[900px]:self-center">
      <span aria-hidden className="text-muted s18">Siteleri filtreyle gör</span>
      <div className="flex flex-wrap gap-1.5">
        {([[null, "Filtresiz"], ...Object.entries(GOSTERIMLER)] as [Gosterim | null, string][]).map(([g, ad]) => (
          <button key={ad} type="button" aria-pressed={g === secili} onClick={() => sec(g)} className={`dgm ${g === secili ? "!border-primary-ink !bg-primary-soft font-semibold" : ""}`}>{ad}</button>
        ))}
      </div>
      {not && <p className="basis-full text-right max-[899px]:text-left text-[0.9rem] text-muted s12">{not}</p>}
    </div>
  );
}
