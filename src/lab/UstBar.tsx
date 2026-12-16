import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { ChartColumn, Columns3, FolderOpen, House, Moon, Pause, Play, Projector, RotateCcw, Sun } from "lucide-react";
import { useLab } from "../olcum/baglam";
import { useTelefon } from "../ortak/telefon";
import { TASARIM_ADI, onerilenSira, sonlandi } from "../olcum/durum";
import { GOREV } from "../veri/menu";

const TEMA_ANAHTARI = "ibe-tema";

function useTema() {
  const [tema, setTema] = useState<"dark" | "light">(() => {
    try { return localStorage.getItem(TEMA_ANAHTARI) === "light" ? "light" : "dark"; } catch { return "dark"; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    try { localStorage.setItem(TEMA_ANAHTARI, tema); } catch { /* depolama kapalı */ }
  }, [tema]);
  return [tema, () => setTema((t) => (t === "dark" ? "light" : "dark"))] as const;
}

/** Tarayıcı çubuklarını gizler. Esc, Şelale bildirimini kapatabilsin diye (destekleyen tarayıcıda) sayfaya bırakılır. */
async function projektor() {
  try {
    if (document.fullscreenElement) return await document.exitFullscreen();
    await document.documentElement.requestFullscreen();
    const k = (navigator as Navigator & { keyboard?: { lock?: (k: string[]) => Promise<void> } }).keyboard;
    await k?.lock?.(["Escape"]);
  } catch {
    /* tarayıcı izin vermezse F11 aynı işi görür */
  }
}

export type Sayfa = "giris" | "pusula" | "lab" | "kur" | "sonuclar" | "projeler";

export function UstBar({ sayfa }: { sayfa: Sayfa }) {
  const { d, gonder } = useLab();
  const git = useNavigate();
  const telefon = useTelefon();
  const [tema, temaDegis] = useTema();
  const onay = useRef<HTMLDialogElement>(null);
  const siradaki = onerilenSira(d.katilimciNo).find((t) => !sonlandi(d.olcumler[t]));
  /** Katılımcı, görev ve Sıfırla yalnız Etkinlik 2'nin ekranlarında anlamlı */
  const etkinlik2 = sayfa === "lab" || sayfa === "sonuclar";
  const calisiyor = d.etkinlik === "calisiyor";

  const bitir = (tip: "sifirla" | "hepsiniSil") => { gonder({ tip }); onay.current?.close(); git("/tasarimlar"); };

  return (
    <header className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line bg-surface px-4 py-2">
      <div className="shrink-0">
        <h1 className="text-[1.05rem] font-bold leading-tight">İBE Laboratuvarı</h1>
        <p className="text-[0.75rem] text-muted max-[899px]:hidden">Tasarım süreci, üç etkinlik</p>
      </div>
      {etkinlik2 && (
        <p className="order-last w-full min-w-0 text-[0.9rem] min-[1200px]:order-none min-[1200px]:w-auto min-[1200px]:flex-1">
          <span className="text-muted">Görev: </span>{GOREV}
        </p>
      )}
      <div className="ml-auto flex flex-wrap items-center gap-2">
        {etkinlik2 && (
          <p className="mr-1 text-right text-[0.75rem] leading-tight text-muted">
            <span className="block font-medium text-text">Katılımcı {d.katilimciNo}</span>
            {d.aktif ? `${TASARIM_ADI[d.aktif]} ${calisiyor ? "sürüyor" : "duraklatıldı"}` : siradaki ? `Sırada ${TASARIM_ADI[siradaki]}` : "Üç görev de bitti"}
          </p>
        )}
        {sayfa === "lab" && (
          <button type="button" className={`dgm ${calisiyor ? "" : "dgm-ana"}`} onClick={() => { gonder({ tip: calisiyor ? "duraklat" : "etkinlikBaslat", simdi: Date.now() }); if (!calisiyor && d.aktif && !telefon) git(`/tasarim/${d.aktif}`); }}>
            {calisiyor ? <Pause aria-hidden /> : <Play aria-hidden />}
            {calisiyor ? "Duraklat" : d.etkinlik === "duraklatildi" ? "Sürdür" : "Etkinliği başlat"}
          </button>
        )}
        {etkinlik2 && <button type="button" className="dgm" onClick={() => onay.current?.showModal()}><RotateCcw aria-hidden />Sıfırla</button>}
        {sayfa !== "giris" && <button type="button" className="dgm" onClick={() => git("/")}><House aria-hidden />Etkinlikler</button>}
        {sayfa !== "sonuclar" && <button type="button" className="dgm" onClick={() => git("/sonuclar")}><ChartColumn aria-hidden />Sonuçlar</button>}
        {sayfa !== "projeler" && <button type="button" className="dgm" onClick={() => git("/projeler")}><FolderOpen aria-hidden />Projeler</button>}
        {sayfa === "sonuclar" && <button type="button" className="dgm dgm-ana" onClick={() => git("/tasarimlar")}><Columns3 aria-hidden />Tasarımlara dön</button>}
        <button type="button" className="dgm dgm-ikon max-[899px]:hidden" aria-label="Projektör modu: tarayıcı çubuklarını gizle ya da göster" onClick={projektor}><Projector aria-hidden /></button>
        <button type="button" className="dgm dgm-ikon" aria-label={tema === "dark" ? "Açık temaya geç" : "Koyu temaya geç"} onClick={temaDegis}>{tema === "dark" ? <Sun aria-hidden /> : <Moon aria-hidden />}</button>
      </div>

      <dialog ref={onay} aria-labelledby="sifirla-baslik" className="kart m-auto w-[min(30rem,92vw)] rounded-[14px] p-5 text-text backdrop:bg-black/60">
        <h2 id="sifirla-baslik" className="text-[1.05rem] font-bold">Etkinlik sıfırlansın mı?</h2>
        <p className="mt-1 text-muted">Katılımcı {d.katilimciNo} için üç tasarımın ölçümleri ve proje boyutu yanıtı silinir ve siteler baştan açılır.</p>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button type="button" className="dgm" onClick={() => onay.current?.close()}>Vazgeç</button>
          {d.gecmis.length > 0 && <button type="button" className="dgm !text-neg" onClick={() => bitir("hepsiniSil")}>Bütün katılımcıları sil ({d.gecmis.length + 1})</button>}
          <button type="button" className="dgm dgm-ana" onClick={() => bitir("sifirla")}>Bu katılımcıyı sıfırla</button>
        </div>
      </dialog>
    </header>
  );
}
