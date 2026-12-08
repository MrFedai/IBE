import { useEffect, useState, type MouseEvent } from "react";
import { useNavigate } from "react-router";
import { Lightbulb, Maximize2, Minimize2 } from "lucide-react";
import { SiteSaglayici, siteEtkin, useLab, useSure } from "../olcum/baglam";
import { ADIMLAR, TASARIM_ADI, TASARIM_ALT, onerilenSira, sonlandi, sureYaz, type TasarimId } from "../olcum/durum";
import { Sembol } from "../ortak/Sembol";
import { CevikSite } from "../siteler/cevik/CevikSite";
import { SelaleSite } from "../siteler/selale/SelaleSite";
import { SpiralSite } from "../siteler/spiral/SpiralSite";
import { GorevKarti } from "./GorevKarti";
import { KavramPaneli } from "./KavramPaneli";

const SITE = { selale: SelaleSite, spiral: SpiralSite, cevik: CevikSite };
const ETKILESIMLI = "button, a, input, select, textarea, label, option, summary";

export function Panel({ id, gizli, tamEkran, telefon, gecis }: { id: TasarimId; gizli: boolean; tamEkran: boolean; telefon: boolean; gecis: (t: TasarimId) => void }) {
  const { d, gonder } = useLab();
  const git = useNavigate();
  const sure = useSure(id);
  const o = d.olcumler[id];
  const [kavram, setKavram] = useState<null | { surdur: boolean }>(null);
  const Site = SITE[id];
  const kurulum = d.kurulum[id];
  useEffect(() => setKavram(null), [kurulum]); // sıfırlanan sitenin açıklaması açık kalmasın
  const etkin = siteEtkin(d, id) && !kavram;
  const varilan = Object.keys(o.adimlar).length;

  /* Yakalama (capture) evresinde dinlenmez: araya giren çizim, denetimli radyo / onay kutusunun seçimini geri alıyor. */
  /** Yanlış tıklama: tıklanabilir olmayan yere ya da göreve götürmeyen öğeye (data-yanlis) tıklama. Üç sitede aynı kural. */
  const tikla = (e: MouseEvent) => {
    const hedef = e.target as Element;
    const yanlis = !!hedef.closest("[data-yanlis]") || !(hedef.closest(ETKILESIMLI) || hedef.hasAttribute("data-gecerli"));
    gonder({ tip: "tik", id, yanlis });
  };

  const kavramAc = () => {
    const suruyor = d.aktif === id && d.etkinlik === "calisiyor";
    if (suruyor) gonder({ tip: "duraklat", simdi: Date.now() });
    setKavram({ surdur: suruyor });
  };
  const kavramKapat = () => {
    if (kavram?.surdur) gonder({ tip: "etkinlikBaslat", simdi: Date.now() });
    setKavram(null);
  };

  const siradaki = onerilenSira(d.katilimciNo).find((t) => t !== id && !sonlandi(d.olcumler[t])) ?? null;
  const sonrakineGec = (t: TasarimId) => {
    setKavram(null);
    gonder({ tip: "gorevBaslat", id: t, simdi: Date.now() });
    if (tamEkran) git(`/tasarim/${t}`);
    else if (telefon) gecis(t);
  };

  return (
    <section
      aria-label={`${TASARIM_ADI[id]} tasarımı`}
      data-tasarim={id}
      className={`min-h-0 min-w-0 flex-col ${gizli ? "hidden" : "flex"} ${tamEkran || telefon ? "" : "kart overflow-hidden"} ${d.aktif === id && !tamEkran && !telefon ? "!border-primary-ink" : ""}`}
    >
      <header className={`border-b border-line bg-surface px-3 py-2 ${tamEkran ? "flex flex-wrap items-center gap-x-8 gap-y-1" : ""}`}>
        <div className={`flex items-center gap-2 ${tamEkran ? "" : "justify-between"}`}>
          <h2 className="flex min-w-0 items-center gap-2">
            <Sembol id={id} className="size-7 shrink-0" />
            <span className="text-[1.15rem] font-bold">{TASARIM_ADI[id]}</span>
            <span className="truncate text-[0.8rem] text-muted">{TASARIM_ALT[id]}</span>
          </h2>
          <div className="flex shrink-0 gap-1.5">
            <button type="button" className="dgm !px-2.5 text-[0.8rem]" onClick={kavram ? kavramKapat : kavramAc} aria-pressed={!!kavram}><Lightbulb aria-hidden />Kavramlar</button>
            <button type="button" className="dgm !px-2.5 text-[0.8rem]" onClick={() => git(tamEkran ? "/" : `/tasarim/${id}`)}>
              {tamEkran ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}{tamEkran ? "Yan yana" : "Tam ekran"}
            </button>
          </div>
        </div>

        <div className={`flex items-end gap-3 ${tamEkran ? "min-w-0 flex-1" : "mt-2"}`}>
          <p className="font-mono text-[1.5rem] font-semibold leading-none" data-test={`sure-${id}`} aria-label="Görev süresi">{sureYaz(sure)}</p>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.75rem] text-muted">
              {o.durum === "bitti" ? "Görev tamamlandı" : o.durum === "birakildi" ? `${varilan}. adımda bırakıldı` : varilan === 0 ? "6 adımlık görev" : `Sıradaki: ${ADIMLAR[varilan]}`}
            </p>
            <div className="mt-1 flex gap-1" role="img" aria-label={`6 adımın ${varilan} tanesi tamam`}>
              {ADIMLAR.map((a, i) => <span key={a} className="h-1.5 flex-1 rounded-full" style={{ background: i < varilan ? `var(--${id})` : "var(--line2)" }} />)}
            </div>
          </div>
          <dl className="flex shrink-0 gap-3 text-center text-[0.7rem] leading-tight text-muted" data-test={`sayac-${id}`}>
            <Sayac ad="Yanlış" n={o.yanlisTiklama} />
            <Sayac ad="Hata" n={o.hatalar.length} />
            <Sayac ad="Bildirim" n={o.geriBildirimler.length} />
          </dl>
        </div>
      </header>

      {/* Tam ekranda site büyütülür ki arka sıradan okunsun. Telefonda site ekran boyu kadar yer alır; geniş ekranda kalan yüksekliği doldurur. */}
      <div className="relative min-h-[34rem] flex-1 overflow-hidden min-[900px]:min-h-0">
        <div className={`@container h-full ${tamEkran ? "min-[1500px]:[zoom:1.35]" : ""} max-[899px]:absolute max-[899px]:inset-0`} inert={!etkin} onClick={tikla}>
          <SiteSaglayici id={id}>
            <Site key={kurulum} />
          </SiteSaglayici>
        </div>
        {kavram ? (
          <KavramPaneli id={id} kapat={kavramKapat} siradaki={siradaki} sonrakineGec={sonrakineGec} />
        ) : (
          <GorevKarti id={id} puanlandi={() => setKavram({ surdur: false })} />
        )}
      </div>
    </section>
  );
}

const Sayac = ({ ad, n }: { ad: string; n: number }) => (
  <div className="flex flex-col-reverse"><dt>{ad}</dt><dd className="font-mono text-[0.95rem] font-semibold text-text">{n}</dd></div>
);
