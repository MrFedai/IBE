import { useEffect, useState, type MouseEvent } from "react";
import { useNavigate } from "react-router";
import { Lightbulb, Maximize2, Minimize2 } from "lucide-react";
import { SiteSaglayici, siteEtkin, useLab, useSure } from "../olcum/baglam";
import { ADIMLAR, TASARIM_ADI, TASARIM_ALT, onerilenSira, sonlandi, sureYaz, type TasarimId } from "../olcum/durum";
import { yanlisTik } from "../olcum/tik";
import { Sembol, yontemRengi } from "../ortak/Sembol";
import { CevikSite } from "../siteler/cevik/CevikSite";
import { SelaleSite } from "../siteler/selale/SelaleSite";
import { SpiralSite } from "../siteler/spiral/SpiralSite";
import { GorevKarti } from "./GorevKarti";
import { KavramPaneli } from "./KavramPaneli";

const SITE = { selale: SelaleSite, spiral: SpiralSite, cevik: CevikSite };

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
  const tikla = (e: MouseEvent) => gonder({ tip: "tik", id, yanlis: yanlisTik(e.target as Element) });

  const kavramAc = () => {
    const suruyor = d.aktif === id && d.etkinlik === "calisiyor";
    if (suruyor) gonder({ tip: "duraklat", simdi: Date.now() });
    setKavram({ surdur: suruyor });
  };
  const kavramKapat = () => {
    if (kavram?.surdur && d.aktif === id) gonder({ tip: "etkinlikBaslat", simdi: Date.now() });
    setKavram(null);
  };
  // Açıklama açıkken görev başka yerden ("Sürdür") yeniden işlerse açıklama kapanır: saat kilitli sitede işlemesin.
  const isliyor = d.aktif === id && d.etkinlik === "calisiyor";
  useEffect(() => { if (isliyor) setKavram(null); }, [isliyor]);

  const siradaki = onerilenSira(d.katilimciNo).find((t) => t !== id && !sonlandi(d.olcumler[t])) ?? null;
  const sonrakineGec = (t: TasarimId) => {
    setKavram(null);
    gonder({ tip: "gorevBaslat", id: t, simdi: Date.now() });
    if (telefon) gecis(t);
    else git(`/tasarim/${t}`);
  };

  return (
    <section
      aria-label={`${TASARIM_ADI[id]} tasarımı`}
      data-tasarim={id}
      className={`min-h-0 min-w-0 flex-col ${gizli ? "hidden" : "flex"} ${tamEkran || telefon ? "" : "kart overflow-hidden"} ${d.aktif === id && !tamEkran && !telefon ? "!border-primary-ink" : ""}`}
    >
      <header style={yontemRengi(id)} className={`@container yontem-zemin border-b border-line px-3 py-2 ${tamEkran ? "flex flex-wrap items-center gap-x-8 gap-y-1" : ""}`}>
        <div className={`flex items-center gap-2 ${tamEkran ? "" : "justify-between sunum:flex-wrap"}`}>
          <h2 className="flex min-w-0 items-center gap-2">
            <Sembol id={id} className="size-7 shrink-0" />
            <span className="text-[1.15rem] font-bold s18">{TASARIM_ADI[id]}</span>
            <span className="hidden truncate text-[0.8rem] text-muted @[26rem]:inline sunum:!hidden">{TASARIM_ALT[id]}</span>
          </h2>
          <div className={`flex shrink-0 gap-1.5 ${tamEkran ? "" : "sunum:w-full sunum:*:flex-1 sunum:[&_svg]:hidden"}`}>
            <button type="button" className={`dgm !px-2.5 text-[0.8rem] ${tamEkran ? "" : "sunum:!px-1"}`} onClick={kavram ? kavramKapat : kavramAc} aria-pressed={!!kavram}><Lightbulb aria-hidden />Kavramlar</button>
            <button type="button" className={`dgm !px-2.5 text-[0.8rem] ${tamEkran ? "" : "sunum:!px-1"}`} onClick={() => git(tamEkran ? "/tasarimlar" : `/tasarim/${id}`)}>
              {tamEkran ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}{tamEkran ? "Yan yana" : "Tam ekran"}
            </button>
          </div>
        </div>

        <div className={`flex items-end gap-3 ${tamEkran ? "min-w-0 flex-1 max-[899px]:basis-full" : "mt-2 sunum:flex-wrap"}`}>
          <p className="tabular-nums text-[1.5rem] font-semibold leading-none" data-test={`sure-${id}`} aria-label="Görev süresi">{sureYaz(sure)}</p>
          <div className={`min-w-0 flex-1 ${tamEkran ? "" : "sunum:basis-28"}`}>
            <p className="truncate text-[0.75rem] text-muted sunum:whitespace-normal sunum:leading-tight s12">
              {o.durum === "bitti" ? "Görev tamamlandı" : o.durum === "birakildi" ? `${varilan}. adımda bırakıldı` : varilan === 0 ? "6 adımlık görev" : `Sıradaki: ${ADIMLAR[varilan]}`}
            </p>
            <div className="mt-1 flex gap-1" role="img" aria-label={`6 adımın ${varilan} tanesi tamam`}>
              {ADIMLAR.map((a, i) => <span key={a} className="h-1.5 flex-1 rounded-full" style={{ background: i < varilan ? `var(--${id})` : "var(--line2)" }} />)}
            </div>
          </div>
          <dl className="flex shrink-0 gap-3 text-center text-[0.7rem] leading-tight text-muted s12" data-test={`sayac-${id}`}>
            <Sayac ad="Yanlış" n={o.yanlisTiklama} />
            <Sayac ad="Hata" n={o.hatalar.length} />
            <Sayac ad="Bildirim" n={o.geriBildirimler.length} />
          </dl>
        </div>
      </header>

      {/* Tam ekranda site büyütülür ki arka sıradan okunsun; sunum modunda Spiral ve Çevik'in en küçük düğmesi 18 punto olana dek. Yan yana önizlemede yalnız küçülür. Telefonda site ekran boyu kadar yer alır; geniş ekranda kalan yüksekliği doldurur. */}
      <div className="relative min-h-[34rem] flex-1 overflow-hidden min-[900px]:min-h-0">
        <div className={`@container h-full ${tamEkran ? "min-[1500px]:[zoom:1.35] sunum:[zoom:1.64]" : "sunum:[zoom:.65]"} max-[899px]:absolute max-[899px]:inset-0`} inert={!etkin} data-onizleme={tamEkran || telefon ? undefined : ""} onClick={tikla}>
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
  <div className="flex flex-col-reverse"><dt>{ad}</dt><dd className="tabular-nums text-[0.95rem] font-semibold text-text s18">{n}</dd></div>
);
