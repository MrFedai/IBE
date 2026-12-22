import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { ChartColumn, Columns3, FolderOpen, House, LogOut, Maximize, Minimize, Moon, Pause, Play, Projector, RotateCcw, Sun, UserRound } from "lucide-react";
import { cikisYap, tamAd, useKatilimci } from "../katilim/kimlik";
import { teslimleriSil, useTeslimler } from "../kur/gecmis";
import { useLab } from "../olcum/baglam";
import { useTelefon } from "../ortak/telefon";
import { TASARIM_ADI, onerilenSira, sonlandi } from "../olcum/durum";
import { GOREV } from "../veri/menu";

const TEMA_ANAHTARI = "ibe-tema-v2";
const SUNUM_ANAHTARI = "ibe-sunum";

function useTema() {
  const [tema, setTema] = useState<"dark" | "light">(() => {
    try { return localStorage.getItem(TEMA_ANAHTARI) === "light" ? "light" : "dark"; } catch { return "dark"; }
  });
  useEffect(() => { document.documentElement.dataset.theme = tema; }, [tema]);
  /** Depoya yalnız kullanıcı düğmeye basınca yazılır: varsayılan değişirse açılışta yazılmış eski kayıt kalmaz. */
  const degis = () => {
    const yeni = tema === "dark" ? "light" : "dark";
    setTema(yeni);
    try { localStorage.setItem(TEMA_ANAHTARI, yeni); } catch { /* depolama kapalı */ }
  };
  return [tema, degis] as const;
}

/** Projektör modu: büyük yazı (index.css, `data-sunum`) + tam ekran. Saklanan tercih açılışta yalnız yazıyı büyütür: tam ekran tıklama ister. */
function useSunum() {
  const [sunum, setSunum] = useState(() => {
    try { return localStorage.getItem(SUNUM_ANAHTARI) === "1"; } catch { return false; }
  });
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute("data-sunum", sunum);
    try { if (sunum) localStorage.setItem(SUNUM_ANAHTARI, "1"); else localStorage.removeItem(SUNUM_ANAHTARI); } catch { /* depolama kapalı */ }
  }, [sunum]);
  return [sunum, () => { setSunum(!sunum); void tamEkran(!sunum); }] as const;
}

/** Tarayıcı çubuklarını gizler. Esc, açık pencereyi kapatabilsin diye (destekleyen tarayıcıda) sayfaya bırakılır. */
export async function tamEkran(ac: boolean) {
  try {
    if (!ac) return document.fullscreenElement ? await document.exitFullscreen() : undefined;
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    const k = (navigator as Navigator & { keyboard?: { lock?: (k: string[]) => Promise<void> } }).keyboard;
    await k?.lock?.(["Escape"]);
  } catch {
    /* tarayıcı izin vermezse F11 aynı işi görür */
  }
}

/** Telefonda tam ekran (adres çubuğu gizlenir, site ve yansıtılan alan büyür). Tarayıcı desteklemiyorsa (iPhone Safari) düğme çıkmaz. */
function useTamEkran() {
  const [acik, setAcik] = useState(() => !!document.fullscreenElement);
  useEffect(() => {
    const f = () => setAcik(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", f);
    return () => document.removeEventListener("fullscreenchange", f);
  }, []);
  return [document.fullscreenEnabled, acik, () => void tamEkran(!acik)] as const;
}

export type Sayfa = "giris" | "sunum" | "katil" | "pusula" | "lab" | "kur" | "sonuclar" | "projeler" | "izle";

export function UstBar({ sayfa }: { sayfa: Sayfa }) {
  const { d, gonder } = useLab();
  const git = useNavigate();
  const telefon = useTelefon();
  const [tema, temaDegis] = useTema();
  const [sunum, sunumDegis] = useSunum();
  const [tamDestek, tamAcik, tamDegis] = useTamEkran();
  const onay = useRef<HTMLDialogElement>(null);
  const cikis = useRef<HTMLDialogElement>(null);
  const ben = useKatilimci();
  const teslimVar = useTeslimler().length > 0;
  const siradaki = onerilenSira(d.katilimciNo).find((t) => !sonlandi(d.olcumler[t]));
  /** Görev ve Sıfırla yalnız örnek sitelerin (Şelale, Spiral, Çevik) ekranlarında anlamlı */
  const etkinlik1 = sayfa === "lab" || sayfa === "sonuclar";
  /** Telefonda ve projektör modunda (o ekranlarda) gezinme düğmelerinin yalnız simgesi görünür, adı ekran okuyucuda kalır:
   *  telefonda üst çubuk dört satırdan ikiye iner, site ekrana erken gelir */
  const kisa = `max-[899px]:sr-only ${etkinlik1 ? "sunum:sr-only" : ""}`;
  const hepsiSilinir = d.gecmis.length > 0 || teslimVar;
  const calisiyor = d.etkinlik === "calisiyor";
  const adli = !!ben && sayfa !== "katil";
  /** Telefonda durum yazısı markanın altında: düğme satırında yer tutmaz (yedi düğme tek satıra sığar) */
  const durumUstte = telefon && !sunum;
  const durum = etkinlik1 && (
    <p className={`text-[0.75rem] leading-tight text-muted s12 ${durumUstte ? "" : "mr-1 text-right"}`}>
      {d.aktif ? `${TASARIM_ADI[d.aktif]} ${calisiyor ? "sürüyor" : "duraklatıldı"}` : siradaki ? `Sırada ${TASARIM_ADI[siradaki]}` : "Üç görev de bitti"}
    </p>
  );

  const bitir = (tip: "sifirla" | "hepsiniSil") => { gonder({ tip }); if (tip === "hepsiniSil") teslimleriSil(); onay.current?.close(); git("/tasarimlar"); };

  return (
    <header className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line px-4 py-2 max-[899px]:gap-x-2">
      <div className={`shrink-0 ${etkinlik1 ? "sunum:hidden" : ""}`}>
        <h1 className="etiket flex items-center gap-2 s18"><span aria-hidden className="size-[1.25em] shrink-0 rounded-[50%_0] bg-primary" />İBE Laboratuvarı</h1>
        <p className="text-[0.75rem] text-muted max-[899px]:hidden sunum:hidden">Sunum ve iki etkinlik</p>
        {durumUstte && durum}
      </div>
      {etkinlik1 && (
        <p className="order-last w-full min-w-0 text-[0.9rem] min-[1200px]:order-none min-[1200px]:w-auto min-[1200px]:flex-1 sunum:order-none sunum:w-auto sunum:flex-1 sunum:basis-[20rem] sunum:leading-tight s18">
          <span className="text-muted">Görev: </span>{GOREV}
        </p>
      )}
      {/* Ad düğme grubunun dışında: telefonda başlığın satırında kalır, simge düğmeleri altında tek satıra sığar (üçüncü satır olmaz).
          Geniş ekranda -mr-3 grupla arasını gap-2'ye indirir. */}
      {adli && (
        <button type="button" className="dgm ml-auto min-[900px]:-mr-3" data-test="katilimci" aria-label={`Katılımcı: ${tamAd(ben)}. Çıkış için aç`} onClick={() => cikis.current?.showModal()}>
          <UserRound aria-hidden /><span className="max-w-[12rem] truncate max-[899px]:max-w-[7rem]">{tamAd(ben)}</span>
        </button>
      )}
      {/* Örnek site ekranlarında telefonda yedi düğme: aralık yalnız sığmayınca daralır (düğme en çok 2.85rem + 2 px çerçeve; 390'da öbür sayfalarla aynı) */}
      <div className={`${adli ? "" : "ml-auto"} flex flex-wrap items-center gap-2 ${etkinlik1 ? "max-[899px]:w-full max-[899px]:gap-x-[min(0.5rem,(100%-7*2.85rem-14px)/6)]" : ""}`}>
        {!durumUstte && durum}
        {/* Etkinliği ilk "Görevi başlat" açar; bu düğme yalnız duraklatıp sürdürür */}
        {sayfa === "lab" && d.etkinlik !== "hazir" && (
          <button type="button" className="dgm" onClick={() => { gonder({ tip: calisiyor ? "duraklat" : "etkinlikBaslat", simdi: Date.now() }); if (!calisiyor && d.aktif && !telefon) git(`/tasarim/${d.aktif}`); }}>
            {calisiyor ? <Pause aria-hidden /> : <Play aria-hidden />}
            <span className="max-[899px]:sr-only">{calisiyor ? "Duraklat" : "Sürdür"}</span>
          </button>
        )}
        {etkinlik1 && <button type="button" className="dgm" onClick={() => onay.current?.showModal()}><RotateCcw aria-hidden /><span className={kisa}>Sıfırla</span></button>}
        {sayfa !== "giris" && sayfa !== "katil" && <button type="button" className="dgm" onClick={() => git("/")}><House aria-hidden /><span className={kisa}>Etkinlikler</span></button>}
        {sayfa !== "sonuclar" && <button type="button" className="dgm" onClick={() => git("/sonuclar")}><ChartColumn aria-hidden /><span className={kisa}>Sonuçlar</span></button>}
        {sayfa !== "projeler" && <button type="button" className="dgm" onClick={() => git("/projeler")}><FolderOpen aria-hidden /><span className={kisa}>Projeler</span></button>}
        {sayfa === "sonuclar" && <button type="button" className="dgm dgm-ana" onClick={() => git("/tasarimlar")}><Columns3 aria-hidden /><span className="max-[899px]:sr-only">Tasarımlara dön</span></button>}
        <button type="button" className={`dgm dgm-ikon max-[899px]:hidden ${sunum ? "!border-primary-ink !bg-primary-soft" : ""}`} aria-label="Projektör modu: büyük yazı ve tam ekran" aria-pressed={sunum} onClick={sunumDegis}><Projector aria-hidden /></button>
        {telefon && tamDestek && <button type="button" className={`dgm dgm-ikon ${tamAcik ? "!border-primary-ink !bg-primary-soft" : ""}`} aria-label={tamAcik ? "Tam ekrandan çık" : "Tam ekran"} aria-pressed={tamAcik} onClick={tamDegis}>{tamAcik ? <Minimize aria-hidden /> : <Maximize aria-hidden />}</button>}
        <button type="button" className="dgm dgm-ikon" aria-label={tema === "dark" ? "Açık temaya geç" : "Koyu temaya geç"} onClick={temaDegis}>{tema === "dark" ? <Sun aria-hidden /> : <Moon aria-hidden />}</button>
      </div>

      <dialog ref={cikis} aria-labelledby="cikis-baslik" className="kart m-auto w-[min(30rem,92vw)] rounded-[14px] p-5 text-text backdrop:bg-black/60">
        <h2 id="cikis-baslik" className="text-[1.05rem] font-bold s18">{ben ? tamAd(ben) : "Katılımcı"}</h2>
        <p className="mt-1 text-muted">Çıkış yaparsan giriş ekranı açılır ve yeni katılımcı kendi adını yazar. Sonuçların silinmez; Sonuçlar sayfasında adınla kalır.</p>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button type="button" className="dgm" onClick={() => cikis.current?.close()}>Vazgeç</button>
          <button type="button" className="dgm dgm-ana" onClick={() => { cikis.current?.close(); cikisYap(); }}><LogOut aria-hidden />Çıkış yap</button>
        </div>
      </dialog>

      <dialog ref={onay} aria-labelledby="sifirla-baslik" className="kart m-auto w-[min(30rem,92vw)] rounded-[14px] p-5 text-text backdrop:bg-black/60">
        <h2 id="sifirla-baslik" className="text-[1.05rem] font-bold s18">Etkinlik sıfırlansın mı?</h2>
        <p className="mt-1 text-muted">{d.kimlik?.ad ?? `Katılımcı ${d.katilimciNo}`} için üç tasarımın ölçümleri silinir ve siteler baştan açılır. Proje boyutu yanıtı ve Yöntemi sen uygula teslimleri kalır.</p>
        {hepsiSilinir && <p className="mt-2 text-muted">Bütün katılımcıları sil: herkesin örnek site ölçümleri, proje boyutu yanıtları ve Yöntemi sen uygula teslimleri silinir, geri getirilemez. Adlar, Pusula yanıtları ve bakış kayıtları kalır.</p>}
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button type="button" className="dgm" onClick={() => onay.current?.close()}>Vazgeç</button>
          {hepsiSilinir && <button type="button" className="dgm !text-neg" onClick={() => bitir("hepsiniSil")}>Bütün katılımcıları sil</button>}
          <button type="button" className="dgm dgm-ana" onClick={() => bitir("sifirla")}>Bu katılımcıyı sıfırla</button>
        </div>
      </dialog>
    </header>
  );
}
