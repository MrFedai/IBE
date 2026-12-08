import { useEffect, useState, useSyncExternalStore } from "react";
import { useLab } from "../olcum/baglam";
import { TASARIMLAR, TASARIM_ADI, type TasarimId } from "../olcum/durum";
import { Sembol } from "../ortak/Sembol";
import { Panel } from "./Panel";

const telefonSorgu = matchMedia("(max-width: 899px)");
const useTelefon = () =>
  useSyncExternalStore(
    (f) => { telefonSorgu.addEventListener("change", f); return () => telefonSorgu.removeEventListener("change", f); },
    () => telefonSorgu.matches,
  );

export function Lab({ gizli, tamEkran }: { gizli: boolean; tamEkran: TasarimId | null }) {
  const { d, gonder } = useLab();
  const telefon = useTelefon();
  const [sekme, setSekme] = useState<TasarimId>("selale");
  const gorunen = tamEkran ?? (telefon ? sekme : null);

  // Görevi süren site ekrandan çıkarsa saati dursun.
  const { aktif } = d;
  useEffect(() => {
    if (aktif && gorunen && gorunen !== aktif) gonder({ tip: "duraklat", simdi: Date.now() });
    // `aktif` bilerek bağımlılık değil: yalnız görünüm değişince bakılır
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gorunen, gonder]);

  return (
    <main className={gizli ? "hidden" : "flex min-h-0 flex-1 flex-col"}>
      {telefon && !tamEkran && (
        <div role="group" aria-label="Tasarım seç" className="sticky top-0 z-30 grid grid-cols-3 gap-1 border-b border-line bg-surface p-2">
          {TASARIMLAR.map((t) => (
            <button key={t} type="button" aria-pressed={sekme === t} onClick={() => setSekme(t)} className={`dgm !px-1 ${sekme === t ? "!border-primary-ink !bg-primary-soft" : ""}`}>
              <Sembol id={t} className="!size-5" />{TASARIM_ADI[t]}
            </button>
          ))}
        </div>
      )}
      <div className={`grid min-h-0 flex-1 ${gorunen ? "grid-cols-1" : "grid-cols-3 gap-3 p-3"}`}>
        {TASARIMLAR.map((t) => (
          <Panel key={t} id={t} gizli={gorunen !== null && gorunen !== t} tamEkran={tamEkran === t} telefon={telefon} gecis={setSekme} />
        ))}
      </div>
    </main>
  );
}
