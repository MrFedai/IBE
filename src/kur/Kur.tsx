import { useEffect, useRef, useState, type Dispatch, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Check, EyeOff, Flag, House, Lock, Maximize2, Minimize2, Play, RotateCcw, Send, Undo2, UserRound, Users } from "lucide-react";
import { IsiHaritasi, OlcumNotu, PayTablosu, TiklamaHaritasi } from "../goz/BakisSonucu";
import { Kalibrasyon } from "../goz/Kalibrasyon";
import { kayitSil, sahneleri, useKayitlar, useTiklamalar, type BakisKaydi, type TiklamaKaydi } from "../goz/kayit";
import { ayarOku, ayarSakla, ayarUnut } from "../goz/kisi";
import { Onay, type OnayCevabi } from "../goz/Onay";
import { etkinKatilimci, tamAd } from "../katilim/kimlik";
import { GozOturumu } from "../goz/oturum";
import { useLab } from "../olcum/baglam";
import { sureYaz } from "../olcum/durum";
import { yanlisTik } from "../olcum/tik";
import { Sembol, yontemRengi } from "../ortak/Sembol";
import { SilDugmesi } from "../ortak/SilDugmesi";
import { BoyutSorusu } from "../sonuc/BoyutSorusu";
import { useTelefon } from "../ortak/telefon";
import { CanliDugme, useCanli } from "../canli/Baglan";
import { acikParcalar, gorevi, turAdi, type KurDurum, type KurEylem, type TestSonucu } from "./durum";
import { teslimiKaydet } from "./gecmis";
import { KarsilastirmaTablosu, gorevDurumu, takimAdlari } from "./Karsilastirma";
import "./fontlar";
import { ACILIS, ModulerSite } from "./ModulerSite";
import { Kroki } from "./Kroki";
import { Resim } from "./cizim/Resim";
import { Filtre, FiltreSec, type Gosterim } from "./Filtre";
import { ACELE_MS, GERI_BILDIRIMLER, IHTIYACLAR, RISKLER, SELALE_YANITI, SPRINT_SINIRI, YONTEMLER, kura, type Risk } from "./oyun";
import { KONULAR, MODULLER, RENKLER, YAZILAR, bolgeleri, farklar, kimlikler, parcaAdi, type KonuId, type ModulId, type Parca, type Secim } from "./secenekler";

type Ozellik = { d: KurDurum; gonder: Dispatch<KurEylem> };
/** Süren göz takibi ya da tıklama haritası; akışların sahibi oturumdur */
interface Goz { oturum: GozOturumu; acilis: Promise<void>; ad: string; katilimci: string | null }

/** Erken teslimde yapılmayan tur adımlardan çıkar: "tamam" görünmesin */
const adimlar = ({ yontem: y, teslimde, turlar }: KurDurum) =>
  ["Yöntem", ...(y === "selale" ? ["Şartname"] : y ? [0, 1].slice(0, teslimde ? turlar.length : 2).map((i) => turAdi(y, i)) : ["Kur ve test et"]), "Teslim testi", "Karşılaştır"];
function simdikiAdim(d: KurDurum, uzunluk: number) {
  if (d.asama === "basla") return 0;
  if (d.asama === "karsilastir") return uzunluk - 1;
  if (d.teslimde || d.asama === "teslim" || d.asama === "istek") return uzunluk - 2;
  if (d.yontem === "selale") return 1;
  return 1 + Math.min(1, d.turlar.length - (d.asama === "ara" ? 1 : 0));
}

/** Etkinlik 2: aynı malzeme, farklı süreç. Test eden gizli bir ihtiyacı ekran filtresiyle yaşar; takım sonda öğrenir. */
export function Kur({ d, gonder }: Ozellik) {
  const onay = useRef<HTMLDialogElement>(null);
  const [goz, setGoz] = useState<Goz | null>(null);
  /** Bakışın neden ölçülmediği; yalnız bu oturumda bilinir */
  const [gozNotu, setGozNotu] = useState<string | null>(null);
  /** Başlatıldı ama görev kartı henüz okunmadı: süre ve ölçüm kartın düğmesiyle başlar (değer: ölçülecek mi) */
  const [bekleyen, setBekleyen] = useState<boolean | null>(null);
  const liste = adimlar(d);
  const simdiki = simdikiAdim(d, liste.length);

  // Adım değişince klavye ve ekran okuyucu yeni adımın başlığından sürsün.
  const onceki = useRef(d.asama);
  useEffect(() => {
    if (onceki.current !== d.asama) document.getElementById("kur-baslik")?.focus();
    onceki.current = d.asama;
  }, [d.asama]);

  // Test bitince, vazgeçilince ya da sayfadan çıkılınca kamera ve ekran akışı kapanır.
  useEffect(() => () => goz?.oturum.kapat(), [goz]);
  // Devir ya da test dışında bir aşamaya geçilirse (ör. "Takımı baştan başlat") kamera ve bekleyen test bırakılır.
  useEffect(() => {
    if (d.asama !== "devret" && d.asama !== "test") { setGoz(null); setBekleyen(null); }
  }, [d.asama]);

  // Yalnız ekran paylaşılıyorsa ayar ekranı yok: paylaşım açılınca doğrudan görev kartı gelir.
  useEffect(() => {
    if (!goz || goz.oturum.kamerali) return;
    let gecerli = true;
    goz.acilis.then(() => { if (gecerli) setBekleyen(true); }, (e: Error) => { if (gecerli) gozBirak(e.message); });
    return () => { gecerli = false; };
  }, [goz]);

  const gozBirak = (neden: string | null) => { setGoz(null); setGozNotu(neden); };
  /** Kişinin kendisi vazgeçti: göz ayarı da unutulur, sonraki testte baştan yapılır */
  const vazgec = (neden: string | null) => { if (goz) ayarUnut(goz.ad); gozBirak(neden); };
  const canli = useCanli();
  const olc = (izin: OnayCevabi) => {
    const ben = etkinKatilimci();
    const ad = ben ? tamAd(ben) : "";
    const oturum = new GozOturumu(izin.goz, ayarOku(ad));
    oturum.bakisDinle = canli && ((n) => canli.bakis(n)); // projektöre yalnız nokta gider
    oturum.kameraKesildi = () => gozBirak("Kamera kapandı, bakış ölçümü bırakıldı.");
    setGozNotu(null);
    setGoz({ oturum, ad, katilimci: ben?.id ?? null, acilis: oturum.ac(izin.ekran) });
  };
  const testBaslat = (olculur: boolean) => gonder({ tip: "testBaslat", simdi: Date.now(), olculur });
  const testBitir = (bitti: boolean, doldu = false) => {
    const simdi = Date.now();
    const kisi = goz?.oturum.bitir({ ad: goz.ad, katilimci: goz.katilimci, konu: d.secim.konu }, bolgeleri(d.secim)) ?? null;
    if (goz) gozBirak(kisi ? null : goz.oturum.kamerali ? "Test boyunca yüzün yeterince görünmedi." : "Tıklama haritası yok: siteye tıklanmadı ya da ekran karesi alınamadı.");
    gonder({ tip: "testBitir", simdi, bitti, doldu, kisi });
  };
  const bastanmi = d.asama === "karsilastir";

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line px-4 py-2">
        <h2 className="text-[1.15rem] font-bold s18">Etkinlik 2: Yöntemi sen uygula{d.yontem && <span className="font-normal text-muted"> · {YONTEMLER[d.yontem].ad}</span>}</h2>
        <ol aria-label="Adımlar" className="flex flex-wrap gap-x-5 gap-y-1 text-[0.9rem] s18">
          {liste.map((a, i) => (
            <li key={a} aria-current={i === simdiki ? "step" : undefined} className={`flex items-center gap-1.5 ${i === simdiki ? "font-semibold" : "text-muted"}`}>
              <span className={`grid size-6 place-items-center rounded-full tabular-nums text-[0.8rem] s12 ${i === simdiki ? "bg-primary text-primary-ust" : i < simdiki ? "bg-primary-soft text-primary-ink" : "border border-line2"}`}>
                {i < simdiki ? <Check role="img" aria-label="Tamam" className="size-3.5" /> : i + 1}
              </span>
              {a}
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center gap-2 empty:hidden">
          <CanliDugme testte={d.asama === "test"} />
          {(d.asama !== "basla" || bastanmi) && d.asama !== "test" && (
            <button type="button" className="dgm" onClick={() => onay.current?.showModal()}><RotateCcw aria-hidden />{bastanmi ? "Yeni ders" : "Takımı baştan başlat"}</button>
          )}
        </div>
      </div>

      {d.asama === "basla" && <Basla d={d} gonder={gonder} />}
      {d.asama === "risk" && <RiskSec d={d} gonder={gonder} />}
      {(d.asama === "kur" || d.asama === "istek" || d.asama === "ara" || d.asama === "teslim") && <Masa d={d} gonder={gonder} gozNotu={gozNotu} />}
      {d.asama === "devret" && <Devret d={d} gonder={gonder} gozNotu={gozNotu} bekliyor={!!goz && !goz.oturum.kamerali} olc={olc} basla={(olculur) => { setGozNotu(null); setBekleyen(olculur); }} />}
      {d.asama === "devret" && goz?.oturum.kamerali && bekleyen === null && <Kalibrasyon oturum={goz.oturum} acilis={goz.acilis} hazir={() => { ayarSakla(goz.ad, goz.oturum.biten); setBekleyen(true); }} vazgec={(neden) => (neden === null ? vazgec : gozBirak)(neden)} />}
      {d.asama === "devret" && bekleyen !== null && <GorevOku gorev={gorevi(d).metin} basla={() => { setBekleyen(null); testBaslat(bekleyen); }} />}
      {d.asama === "test" && <Test d={d} gonder={gonder} goz={goz?.oturum ?? null} bitir={testBitir} gozBirak={() => vazgec("Deneyen ölçümden vazgeçti, toplanan veri silindi.")} />}
      {d.asama === "karsilastir" && <Karsilastir d={d} gonder={gonder} />}

      <dialog ref={onay} aria-labelledby="bastan-baslik" className="kart m-auto w-[min(28rem,92vw)] rounded-[14px] p-5 text-text backdrop:bg-black/60">
        <h2 id="bastan-baslik" className="text-[1.05rem] font-bold s18">{bastanmi ? "Yeni ders başlasın mı?" : "Bu takım baştan başlasın mı?"}</h2>
        <p className="mt-1 text-muted">
          {bastanmi ? "Bu karşılaştırma ve takımların siteleri silinir; yeni gizli ihtiyaç kurayla seçilir. Teslimler, proje boyutu yanıtları ve bakış kayıtları Sonuçlar'da kalır."
            : "Bu takımın sitesi ve testleri silinir. Teslim etmiş takımlar ve gizli ihtiyaç kalır."}
        </p>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button type="button" className="dgm" onClick={() => onay.current?.close()}>Vazgeç</button>
          <button type="button" className="dgm dgm-ana" onClick={() => { onay.current?.close(); gonder({ tip: bastanmi ? "bastan" : "takimBastan" }); }}>{bastanmi ? "Sil ve yeni ders" : "Sil ve baştan başlat"}</button>
        </div>
      </dialog>
    </main>
  );
}

/** Her testin başında ekranı kaplayan görev kartı: önce okunur, "Görevi anladım" işaretlenir, süre ve bakış ölçümü "Okudum, başla" ile başlar (test sırasında görev yazısı ekranda durmaz) */
function GorevOku({ gorev, basla }: { gorev: string; basla: () => void }) {
  // Modal pencere: arkadaki düğmeler (ör. "Takımı baştan başlat") klavyeyle de seçilemez. Esc kapatmaz.
  const pencere = useRef<HTMLDialogElement>(null);
  const [anladim, setAnladim] = useState(false);
  useEffect(() => pencere.current?.showModal(), []);
  return (
    <dialog ref={pencere} aria-labelledby="gorev-oku" onCancel={(e) => e.preventDefault()} onKeyDown={(e) => e.key === "Escape" && e.preventDefault()}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none place-items-center overflow-y-auto bg-bg p-4 text-text open:grid">
      <div className="kart w-full max-w-[46rem] space-y-5 p-6">
        <p className="etiket text-muted">Görevin</p>
        <h2 id="gorev-oku" className="sayfa-baslik text-[clamp(1.8rem,3vw,2.4rem)]" data-test="gorev-karti">{gorev}</h2>
        <label className={`flex cursor-pointer items-center gap-3 rounded-[8px] border p-3 text-[1.05rem] font-semibold s18 ${anladim ? "border-primary-ink bg-primary-soft" : "border-line2"}`}>
          <input type="checkbox" autoFocus checked={anladim} onChange={(e) => setAnladim(e.target.checked)} className="size-6 shrink-0 accent-[var(--primary)]" />
          Görevi anladım
        </label>
        <button type="button" disabled={!anladim} className="dgm dgm-ana w-full !py-3 text-[1.1rem] disabled:opacity-45" onClick={basla}><Play aria-hidden />Okudum, başla</button>
      </div>
    </dialog>
  );
}

/** Adımın başlığı; `sayfa`: panel değil, bütün ekranın başlığı */
const Baslik = ({ children, sayfa }: { children: ReactNode; sayfa?: boolean }) => <h3 id="kur-baslik" tabIndex={-1} className={`outline-none ${sayfa ? "sayfa-baslik text-[2.2rem]" : "text-[1.15rem] font-bold s18"}`}>{children}</h3>;

/** Konu ve yöntem seçilir; projektöre bağlıyken öğretmenin önerdiği konu seçili gelir, takım değiştirebilir. Gizli ihtiyaç ilk takım başlarken kurayla seçilir (bağlıyken odadan gelir), ders boyunca aynı kalır. */
function Basla({ d, gonder }: Ozellik) {
  const oda = useCanli()?.oda;
  const konuKilitli = d.takimlar.length > 0;
  return (
    <div className="grid min-h-0 flex-1 place-items-center overflow-y-auto p-4">
      <div className="w-full max-w-[84rem] space-y-4 sunum:space-y-2">
        <div>
          <Baslik sayfa>Aynı site, farklı süreç</Baslik>
          <p className="mt-1 text-[1.05rem] s18">Siteyi seçtiğiniz yöntemin kuralıyla kurun ve test edin. Siteyi deneyen kişi gizli bir ihtiyaç yaşayacak; ne olduğunu sonda öğreneceksiniz.</p>
        </div>
        <div className="kart space-y-3 p-4 sunum:space-y-1 sunum:p-2">
          <KonuSec secili={d.secim.konu} kilitli={konuKilitli} sec={(konu) => gonder({ tip: "sec", secim: { konu } })} />
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <p className="text-[1.05rem] font-semibold s18"><span className="font-normal text-muted">Teslim testinin görevi: </span>{gorevi(d).metin}</p>
            <p className="text-[0.9rem] text-muted s12">{konuKilitli ? "Konu bu ders için sabit: takımlar karşılaştırılabilsin." : oda ? `Öğretmenin önerdiği konu: ${KONULAR[oda.konu].ad}. Başka konu da seçebilirsiniz.` : "Konuyu öğretmen seçer; bütün takımlar aynı konuyu kurar."}</p>
          </div>
        </div>
        <ul aria-label="Yöntemler" className="grid gap-4 min-[900px]:grid-cols-3">
          {kimlikler(YONTEMLER).map((y) => (
            <li key={y} style={yontemRengi(y)} className="kart flex flex-col overflow-hidden">
              <div className="yontem-zemin flex items-center gap-3 p-4 sunum:px-3 sunum:py-1.5">
                <Sembol id={y} className="size-12 shrink-0" />
                <div className="min-w-0">
                  <h4 className="text-[1.4rem] font-bold leading-tight s18">{YONTEMLER[y].ad}</h4>
                  <p className="text-[0.95rem] s12">{YONTEMLER[y].akis}</p>
                </div>
              </div>
              <ol className="flex-1 space-y-2.5 p-4 text-[1rem] sunum:space-y-1 sunum:px-3 sunum:py-2">
                {YONTEMLER[y].adimlar.map((a, i) => (
                  <li key={a} className="flex gap-2.5">
                    <span aria-hidden className="yontem-zemin grid size-6 shrink-0 place-items-center rounded-full text-[0.85rem] font-semibold tabular-nums s12">{i + 1}</span>
                    {a}
                  </li>
                ))}
              </ol>
              <button type="button" className="dgm dgm-ana mx-4 mb-4 !min-h-11 text-[1rem] sunum:mx-3 sunum:mb-2" onClick={() => gonder({ tip: "basla", yontem: y, ihtiyac: oda?.ihtiyac ?? kura(Math.random()) })}><Play aria-hidden />{YONTEMLER[y].ad} ile başla</button>
            </li>
          ))}
        </ul>
        {d.takimlar.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <p className="s18"><span className="text-muted">Bu cihazda teslim eden: </span>{d.takimlar.map((t) => YONTEMLER[t.yontem].ad).join(", ")}</p>
            <button type="button" className="dgm" onClick={() => gonder({ tip: "karsilastirAc" })}><Users aria-hidden />Takımları karşılaştır</button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Konu, kurulacak sitenin kendi görseliyle seçilir */
function KonuSec({ secili, kilitli, sec }: { secili: KonuId; kilitli: boolean; sec: (k: KonuId) => void }) {
  return (
    <div role="radiogroup" aria-label="Konu" aria-disabled={kilitli || undefined} className="grid grid-cols-5 gap-1.5 min-[900px]:gap-3">
      {kimlikler(KONULAR).map((k) => {
        const { Simge, ad, resim } = KONULAR[k];
        const bu = k === secili;
        return (
          <label key={k} className={`relative flex min-w-0 flex-col overflow-hidden rounded-[8px] border-2 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-odak ${bu ? "border-primary" : "border-line2"} ${kilitli ? `!cursor-not-allowed ${bu ? "" : "opacity-45"}` : bu ? "" : "hover:border-muted"}`}>
            <input type="radio" name="Konu" value={k} checked={bu} disabled={kilitli} onChange={() => sec(k)} className="absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed" />
            <span className="flex h-11 justify-center overflow-hidden *:h-full *:shrink-0 min-[900px]:h-[clamp(3rem,13vh,8.5rem)] sunum:h-[6vh]" style={{ background: resim.zemin }}><Resim cizim={resim} /></span>
            <span className={`flex min-h-9 flex-1 items-center justify-center gap-1.5 text-[0.75rem] font-semibold min-[900px]:text-[1rem] s18 ${bu ? "bg-primary-soft text-primary-ink" : "bg-surface2"}`}>
              {kilitli && bu ? <Lock aria-hidden className="size-4 shrink-0 max-[899px]:hidden" /> : <Simge aria-hidden className="size-4 shrink-0 max-[899px]:hidden" />}{ad}
            </span>
          </label>
        );
      })}
    </div>
  );
}

function RiskSec({ d, gonder }: Ozellik) {
  const [risk, setRisk] = useState<Risk | null>(null);
  const son = d.turlar.at(-1);
  return (
    <div className="grid min-h-0 flex-1 place-items-center overflow-y-auto p-4">
      <form className="w-full max-w-[56rem] space-y-4" onSubmit={(e) => { e.preventDefault(); if (risk) gonder({ tip: "riskSec", risk }); }}>
        <div>
          <Baslik sayfa>{turAdi("spiral", d.turlar.length)}: önce en büyük riski seç</Baslik>
          <p className="mt-1 text-[1.05rem] s18">Bu turda yalnız seçtiğin riskin parçaları değişir. Sonra prototip test edilir.</p>
          {son && <p className="mt-1 text-muted">Önceki tur ({RISKLER[son.risk!].ad}): {kisaSonuc(son.test)}.</p>}
        </div>
        <fieldset className="grid gap-3 min-[900px]:grid-cols-2">
          <legend className="sr-only">Risk</legend>
          {kimlikler(RISKLER).map((r) => (
            <label key={r} className={`kart flex cursor-pointer gap-3 p-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-odak ${risk === r ? "!border-primary-ink bg-primary-soft" : ""}`}>
              <input type="radio" name="risk" value={r} checked={risk === r} onChange={() => setRisk(r)} className="mt-1 size-5 shrink-0 accent-[var(--primary)]" />
              <span>
                <span className="block text-[1.15rem] font-semibold s18">{RISKLER[r].ad}</span>
                <span className="block text-muted">{RISKLER[r].parcalar.map(parcaAdi).join(", ")}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <button type="submit" disabled={!risk} className="dgm dgm-ana w-full disabled:opacity-45">Bu riskle turu başlat<ArrowRight aria-hidden /></button>
      </form>
    </div>
  );
}

/** Kurma kuralı: başlık + bir cümle */
function Kural({ d }: { d: KurDurum }) {
  const son = d.turlar.at(-1);
  if (d.asama === "istek") return <><Baslik>Değişiklik isteği</Baslik><Not>İstenen değişiklik kaydedilir, test edilmez.</Not></>;
  if (d.yontem === "selale") return <><Baslik>Şartname</Baslik><Not>Hepsini şimdi seç; onaydan sonra değişmez.</Not></>;
  if (d.yontem === "spiral") {
    return <><Baslik>{turAdi("spiral", d.turlar.length)}: {RISKLER[d.risk!].ad} riski</Baslik><Not>Yalnız bu başlık değişir.</Not></>;
  }
  const n = farklar(d.baz, d.secim).length;
  return (
    <>
      <Baslik>{turAdi("cevik", d.turlar.length)}</Baslik>
      <Not><span data-test="sprint-sayac">Bu sprintte değişen: {n} / {SPRINT_SINIRI}</span>{n >= SPRINT_SINIRI && ". Dolu; geri alabilirsin"}.</Not>
      {son?.geri && <Not>Test eden: "{son.geri}"</Not>}
    </>
  );
}
const Not = ({ children }: { children: ReactNode }) => <p className="mt-0.5 text-[0.85rem] text-muted s12">{children}</p>;

/** Bir satırı paylaşan parçalar (`RISKLER` sırasıyla art arda gelirler); yer, seçenek sayısıyla orantılı */
const YARIM: Partial<Record<Parca, string>> = {
  boyut: "min-[900px]:col-span-4", dugme: "min-[900px]:col-span-6", duzen: "min-[900px]:col-span-6", dokunma: "min-[900px]:col-span-4",
  arama: "min-[900px]:col-span-5", kampanya: "min-[900px]:col-span-5",
};

/** Solda seçimler ya da test sonucu, sağda canlı önizleme */
function Masa({ d, gonder, gozNotu }: Ozellik & { gozNotu: string | null }) {
  const canli = useCanli();
  const kuruluyor = d.asama === "kur" || d.asama === "istek";
  const secim = d.asama === "istek" ? d.istek ?? d.secim : d.secim;
  const test = d.asama === "teslim" ? d.teslim : d.turlar.at(-1)?.test;
  const bakis = useKayitlar().find((k) => k.id === test?.kisi);
  const tiklama = useTiklamalar().find((k) => k.id === test?.kisi);
  const harita = d.asama === "teslim" && bakis && sahneleri(bakis.id).length > 0;
  const acik = acikParcalar(d);
  const kilitli = (p: Parca) => acik !== "hepsi" && (acik === "konu" || !acik.includes(p));
  const sec = (s: Partial<Secim>) => gonder({ tip: "sec", secim: s });
  const parca = (p: Parca) =>
    p === "yazi" ? (
      <Secenekler ad="Yazı tipi" sutun="grid-cols-4" secili={secim.yazi} kilitli={kilitli("yazi")} sec={(yazi) => sec({ yazi })} kimlikler={kimlikler(YAZILAR)}
        ciz={(k) => <span style={{ fontFamily: YAZILAR[k].aile }}>{YAZILAR[k].ad}</span>} />
    ) : p === "renk" ? (
      <Secenekler ad="Tema rengi" sutun="grid-cols-5" dikey secili={secim.renk} kilitli={kilitli("renk")} sec={(renk) => sec({ renk })} kimlikler={kimlikler(RENKLER)}
        ciz={(k) => <><span className="h-3.5 w-full rounded-[4px] [@media(max-height:1049px)]:h-2.5" style={{ background: RENKLER[k].ana }} />{RENKLER[k].ad}</>} />
    ) : <Modul modul={p} secim={secim} sec={sec} kilitli={kilitli(p)} ust={p in YARIM && p !== "arama" && p !== "kampanya"} />;
  // Telefonda site önizlemesi tam ekran (örnek sitelerdeki gibi); açıkken projektör de telefonun bütün ekranını gösterir. Esc kapatır.
  const telefon = useTelefon();
  const [siteTam, setSiteTam] = useState(false);
  const tamAcik = telefon && siteTam;
  useEffect(() => {
    canli?.yenile();
    if (!tamAcik) return;
    const f = (e: KeyboardEvent) => { if (e.key === "Escape") setSiteTam(false); };
    document.addEventListener("keydown", f);
    return () => document.removeEventListener("keydown", f);
  }, [tamAcik, canli]);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 p-3 min-[900px]:grid min-[900px]:grid-cols-[26rem_minmax(0,1fr)] sunum:grid-cols-[27rem_minmax(0,1fr)]">
      <div className={`kart flex min-h-0 flex-col ${kuruluyor ? "overflow-hidden" : "gap-4 overflow-y-auto p-4"}`}>
        {d.asama === "ara" && <AraSonuc d={d} gonder={gonder} />}
        {d.asama === "teslim" && <TeslimSonuc d={d} gonder={gonder} bakis={bakis} tiklama={tiklama} gozNotu={gozNotu} />}
        {kuruluyor && (
          <>
            <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 overflow-y-auto p-4 [@media(max-height:1049px)]:gap-[0.3rem] max-[899px]:!gap-4 [@media(max-height:1049px)]:px-3 [@media(max-height:1049px)]:py-2">
              <div className="flex flex-wrap items-baseline gap-x-2.5"><Kural d={d} /></div>
              {kimlikler(RISKLER).map((r) => <Grup key={r} ad={RISKLER[r].ad}>{RISKLER[r].parcalar.map((p) => <div key={p} className={`col-span-full ${YARIM[p] ?? ""}`}>{parca(p)}</div>)}</Grup>)}
            </div>
            <div className="flex flex-col gap-2 border-t border-line p-4 sunum:gap-1.5 sunum:px-4 sunum:py-2 [@media(max-height:1049px)]:px-3 [@media(max-height:1049px)]:py-2">
              {d.asama === "istek" ? (
                <button type="button" className="dgm dgm-ana" onClick={() => gonder({ tip: "istekGonder" })}><Send aria-hidden />Değişiklik isteğini gönder</button>
              ) : (
                <>
                  <p className="text-[0.9rem] s18"><span className="text-muted">Deneyecek kişinin görevi: </span>{gorevi(d).metin}</p>
                  <button type="button" className="dgm dgm-ana" onClick={() => gonder({ tip: "devret" })}>
                    {d.yontem === "selale" ? <><Lock aria-hidden />Şartnameyi onayla ve kilitle</> : <><UserRound aria-hidden />{d.yontem === "spiral" ? "Prototipi test ettir" : "Sprinti test ettir"}</>}
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
      {harita ? (
        <div className="kart min-w-0 space-y-3 overflow-y-auto p-3">
          <IsiHaritasi kayit={bakis} />
          <OlcumNotu kayit={bakis} />
        </div>
      ) : d.asama === "teslim" && tiklama ? (
        <div className="kart min-w-0 overflow-y-auto p-3"><TiklamaHaritasi kayit={tiklama} /></div>
      ) : <section aria-label="Önizleme" data-yansit data-tam={tamAcik || undefined}
        className={`kart relative min-w-0 overflow-hidden max-[899px]:sticky max-[899px]:top-0 max-[899px]:z-10 max-[899px]:order-first max-[899px]:h-[44dvh] min-[900px]:min-h-0 ${tamAcik ? "max-[899px]:!fixed max-[899px]:inset-0 max-[899px]:!z-50 max-[899px]:!h-dvh max-[899px]:rounded-none max-[899px]:border-0" : ""}`}>
        <div inert={!kuruluyor} className="h-full"><ModulerSite key={secim.konu} secim={secim} gorunumDegisti={canli?.gorunum} /></div>
        {telefon && (
          <button type="button" className="dgm dgm-ikon absolute bg-surface right-2 top-2 z-10 shadow-md" aria-label={tamAcik ? "Siteyi küçült" : "Siteyi tam ekran aç"} aria-pressed={tamAcik} onClick={() => setSiteTam(!siteTam)}>
            {tamAcik ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}
          </button>
        )}
      </section>}
    </div>
  );
}

/** Spiral: Git / Gitme. Çevik: test edenin geri bildirimi, sonra sıradaki sprint ya da teslim. */
function AraSonuc({ d, gonder }: Ozellik) {
  const tur = d.turlar.at(-1)!;
  const sonTur = d.turlar.length >= YONTEMLER[d.yontem!].tur;
  const cevik = d.yontem === "cevik";
  const ad = turAdi(d.yontem!, d.turlar.length - 1);
  return (
    <>
      <div>
        <Baslik>{ad} test edildi</Baslik>
        <p className="mt-1 text-muted">{cevik ? "Önce test eden geri bildirimini seçsin, sonra bilgisayarı takıma versin." : "Prototip ihtiyacı karşılıyor mu? Takım karar versin."}</p>
      </div>
      <Sonuc test={tur.test} bakis={undefined} gozNotu={null} />
      {cevik && (
        <fieldset data-test="geri-bildirim">
          <legend className="font-semibold s18">Test eden: en çok ne zorladı?</legend>
          <div className="mt-2 grid gap-1.5">
            {GERI_BILDIRIMLER.map((g) => (
              <label key={g} className={`flex cursor-pointer items-center gap-2.5 rounded-[8px] border px-3 py-2 s18 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-odak ${tur.geri === g ? "border-primary-ink bg-primary-soft font-semibold" : "border-line2"}`}>
                <input type="radio" name="geri" checked={tur.geri === g} onChange={() => gonder({ tip: "geriBildirim", metin: g })} className="size-4 shrink-0 accent-[var(--primary)]" />{g}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="mt-auto flex flex-col gap-2">
        {!sonTur && (
          <button type="button" className="dgm dgm-ana" disabled={cevik && !tur.geri} onClick={() => gonder({ tip: "sonrakiTur" })}>
            {cevik ? `${turAdi("cevik", d.turlar.length)}e geç` : `Git: ${turAdi("spiral", d.turlar.length)}a geç`}<ArrowRight aria-hidden />
          </button>
        )}
        <button type="button" className={`dgm ${sonTur ? "dgm-ana" : ""}`} disabled={cevik && !tur.geri} onClick={() => gonder({ tip: "teslimeGec" })}>
          <Flag aria-hidden />{!cevik && !sonTur ? "Gitme: şimdi teslim et" : "Teslim testine geç"}
        </button>
      </div>
    </>
  );
}

function TeslimSonuc({ d, gonder, bakis, tiklama, gozNotu }: Ozellik & { bakis: BakisKaydi | undefined; tiklama: TiklamaKaydi | undefined; gozNotu: string | null }) {
  const istek = d.istek ? farklar(d.secim, d.istek).length : 0;
  const ilkTakim = d.takimlar.length === 0; // karşılaştıracak takım yok; karşılaştırma gizli ihtiyacı açıklar
  const bitir = (karsilastir: boolean) => {
    const ben = etkinKatilimci();
    teslimiKaydet(d, ben && { id: ben.id, ad: tamAd(ben) });
    gonder({ tip: "takimBitir", karsilastir });
  };
  return (
    <>
      <div>
        <Baslik>Teslim testi bitti</Baslik>
        <p className="mt-1 text-muted">{YONTEMLER[d.yontem!].ad} takımının sitesi: "{gorevi(d).metin}"</p>
      </div>
      <Sonuc test={d.teslim!} bakis={bakis} tiklama={tiklama} gozNotu={gozNotu} />
      {d.yontem === "selale" && (d.istek ? (
        <div role="status" className="rounded-[8px] bg-surface2 p-3" data-test="selale-yaniti">
          <p className="font-semibold s18">{SELALE_YANITI}</p>
          <p className="mt-1 text-muted">İstenen {istek} parça değişikliği kaydedildi, test edilmedi.</p>
        </div>
      ) : <p>Teslimden sonra bir şeyi değiştirmek ister misiniz?</p>)}
      <div className="mt-auto flex flex-col gap-2">
        {d.yontem === "selale" && <button type="button" className="dgm" onClick={() => gonder({ tip: "istekAc" })}>Değişiklik iste</button>}
        {ilkTakim && <p className="text-[0.9rem] text-muted s12">Karşılaştırma gizli ihtiyacı açıklar: önce öteki takımlar teslim etsin.</p>}
        <button type="button" className={`dgm ${ilkTakim ? "dgm-ana" : ""}`} onClick={() => bitir(false)}><Users aria-hidden />Sıradaki takım başlasın</button>
        <button type="button" className={`dgm ${ilkTakim ? "" : "dgm-ana"}`} onClick={() => bitir(true)}>Takımları karşılaştır<ArrowRight aria-hidden /></button>
      </div>
    </>
  );
}

/** Risk başlığı ayırıcı çizginin üstünde durur, satır yemez */
function Grup({ ad, children }: { ad: string; children: ReactNode }) {
  return (
    <section aria-label={ad} className="grid grid-cols-10 gap-x-2 gap-y-1.5 [@media(max-height:1049px)]:gap-y-[0.2rem] max-[899px]:!gap-y-2">
      <h4 className="col-span-full flex items-center gap-2 text-[0.8rem] font-semibold leading-none text-primary-ink s18 after:h-px after:flex-1 after:bg-line">{ad}</h4>
      {children}
    </section>
  );
}

/** Solda adı, sağda seçenekleri: on üç seçim tek ekrana sığsın. Kilitli parça yöntemin kuralıdır. */
/** `ust`: ad seçeneklerin üstünde (yarım genişlikte uzun seçenek adı sığsın) */
function Secenekler<T extends string>({ ad, kimlikler, secili, sec, ciz, sutun, dikey, kilitli, ust }: { ad: string; kimlikler: T[]; secili: T; sec: (k: T) => void; ciz: (k: T) => ReactNode; sutun: string; dikey?: boolean; kilitli?: boolean; ust?: boolean }) {
  return (
    <div role="radiogroup" aria-label={ad} aria-disabled={kilitli || undefined} className={`grid items-center sunum:grid-cols-1 sunum:gap-0.5 ${ust ? "grid-cols-1 gap-0.5" : `grid-cols-[4.75rem_minmax(0,1fr)] gap-2 ${kimlikler.length > 4 ? "max-[899px]:grid-cols-1" : ""}`} ${kilitli ? "opacity-45" : ""}`}>
      <span aria-hidden className={`flex items-center gap-1 text-[0.85rem] s18 ${ust ? "leading-none" : "leading-tight"}`}>{kilitli && <Lock className="size-3 shrink-0" />}{ad}</span>
      <div className={`grid gap-1 sunum:flex sunum:flex-wrap sunum:*:flex-auto ${sutun}`}>
        {kimlikler.map((k) => (
          <label key={k} className={`dgm relative min-w-0 !gap-1 !rounded-[8px] !px-0.5 leading-tight ${kimlikler.length > 4 ? "text-[0.75rem]" : "text-[0.8rem]"} [@media(min-width:900px)_and_(max-height:1049px)]:!min-h-8 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-odak ${dikey ? "flex-col !gap-0.5 !py-1 [@media(max-height:1049px)]:!py-0.5" : ""} ${k === secili ? "!border-primary-ink !bg-primary-soft font-semibold" : ""} ${kilitli ? "!cursor-not-allowed" : ""}`}>
            <input type="radio" name={ad} value={k} checked={k === secili} disabled={kilitli} onChange={() => sec(k)} className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed" />
            {ciz(k)}
          </label>
        ))}
      </div>
    </div>
  );
}

function Modul({ modul, secim, sec, kilitli, ust }: { modul: ModulId; secim: Secim; sec: (s: Partial<Secim>) => void; kilitli: boolean; ust?: boolean }) {
  const { ad, secenekler } = MODULLER[modul];
  // Geniş hücre + kısa ad: kroki adın solunda, satır alçalır (dokuz satır 768 yüksekliğe sığsın)
  const yanda = modul === "durum" || modul === "tanitim";
  return (
    <Secenekler ad={ad} sutun={modul === "menu" ? "grid-cols-[repeat(5,auto)]" : modul === "dugme" ? "grid-cols-[repeat(3,auto)]" : kimlikler(secenekler).length === 2 ? "grid-cols-2" : "grid-cols-3"} dikey={!yanda} kilitli={kilitli} ust={ust} secili={secim[modul]} sec={(k) => sec({ [modul]: k })} kimlikler={kimlikler(secenekler) as Secim[ModulId][]}
      ciz={(k) => <><Kroki modul={modul} deger={k} className={`!w-auto max-w-[85%] sunum:!h-[1.15rem] [@media(max-height:1049px)]:!h-4 ${yanda ? "mr-1 !h-5" : "!h-6"}`} />{(secenekler as Record<string, string>)[k]}</>} />
  );
}

function Devret({ d, gonder, gozNotu, bekliyor, olc, basla }: Ozellik & { gozNotu: string | null; bekliyor: boolean; olc: (c: OnayCevabi) => void; basla: (olculur: boolean) => void }) {
  const telefon = useTelefon();
  return (
    <div className="grid min-h-0 flex-1 place-items-center overflow-y-auto p-4">
      <div className={`w-full ${telefon || !d.teslimde ? "max-w-[38rem]" : "max-w-[64rem]"}`}>
        {d.yarim && <p role="status" className="mb-4 font-medium text-warn">Önceki deneme yarıda kaldı ve sayılmadı. Yeniden başlat.</p>}
        <Baslik sayfa>{d.teslimde ? "Teslim testi: siteyi hiç görmemiş biri denesin" : "Yerini başka birine bırak"}</Baslik>
        <p className="mt-2 text-[1.05rem] s18">
          {d.teslimde ? "Kurulum bitti. Takımdan olmayan, bu siteyi hiç görmemiş biri görevi yapsın." : "Siteyi kuran, her şeyin yerini zaten biliyor. Kendi denerse sorunları göremez."}
          {" "}Her testi bir öncekinden başka biri yapsın.
        </p>
        <div className="kart mt-4 p-4">
          <p className="text-muted">Deneyecek kişiye: görevi şimdi oku, test sırasında ekranda durmaz</p>
          <p className="mt-1 text-[1.25rem] font-semibold s18">{gorevi(d).metin}</p>
          <p className="mt-1">{telefon ? "Telefonda ölçüm yapılmaz; siteyi yine de deneyebilirsin." : "Başlatınca süre işler, yanlış tıklamalar sayılır. Ölçülen sen değilsin, tasarım."} Ekran sana farklı görünebilir; bu, testin parçası. İstediğin an bırakabilirsin.</p>
          {telefon || !d.teslimde ? <button type="button" className="dgm dgm-ana mt-4 w-full" onClick={() => basla(!telefon)}><Play aria-hidden />Siteyi ben kurmadım, başlat</button>
            : <Onay not={gozNotu} bekliyor={bekliyor} basla={() => basla(true)} olc={olc} />}
        </div>
        {!d.teslimde && <button type="button" className="dgm mt-3" onClick={() => gonder({ tip: "kurmayaDon" })}><Undo2 aria-hidden />Kurmaya dön</button>}
      </div>
    </div>
  );
}

function Test({ d, gonder, goz, bitir, gozBirak }: Ozellik & { goz: GozOturumu | null; bitir: (bitti: boolean, doldu?: boolean) => void; gozBirak: () => void }) {
  const canli = useCanli();
  const { basi, olculur } = d.suren!;
  const [simdi, setSimdi] = useState(basi);
  const [gorevAcik, setGorevAcik] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setSimdi(Date.now()), 250);
    return () => clearInterval(t);
  }, []);
  const acele = d.ihtiyac === "acele";
  const kalan = Math.max(0, ACELE_MS - (simdi - basi));
  const bitirRef = useRef(bitir);
  bitirRef.current = bitir;
  useEffect(() => { if (acele && kalan === 0) bitirRef.current(false, true); }, [acele, kalan]);
  const site = useRef<HTMLDivElement>(null);
  useEffect(() => goz?.testBasla(site.current!, ACILIS), [goz]);
  return (
    <>
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line bg-bg px-4 py-2">
        {/* Görev testten önce okunur; test sırasında yazı ekranda durmaz (göz onu okur, ısı haritası bozulur). Unutulursa düğme bir an gösterir. */}
        <div className="flex min-w-0 flex-1 basis-60 flex-wrap items-center gap-x-3 gap-y-1">
          <h3 id="kur-baslik" tabIndex={-1} className="text-[1.05rem] font-semibold s18 outline-none">
            <span aria-hidden>Görev sürüyor</span><span className="sr-only">Görevin: {gorevi(d).metin}</span>
          </h3>
          <button type="button" className="dgm !min-h-0 !px-2 !py-1 text-[0.9rem]" aria-expanded={gorevAcik} onClick={() => setGorevAcik(!gorevAcik)}>{gorevAcik ? "Görevi gizle" : "Görevi göster"}</button>
          {gorevAcik && <p className="basis-full s18" data-test="kur-gorev">{gorevi(d).metin}</p>}
        </div>
        {acele ? <p className="tabular-nums text-[1.4rem] font-semibold leading-none text-warn" data-test="kur-kalan"><span className="font-sans text-[1rem] font-normal s18">Kalan </span>{sureYaz(kalan + 999)}</p>
          : olculur ? <p className="tabular-nums text-[1.4rem] font-semibold leading-none" aria-label="Görev süresi" data-test="kur-sure">{sureYaz(Math.max(0, simdi - basi))}</p> : <p className="text-muted">Ölçülmüyor</p>}
        {goz && <button type="button" className="dgm" onClick={gozBirak}><EyeOff aria-hidden />Ölçümden vazgeç</button>}
        <button type="button" className="dgm" onClick={() => bitir(false)}><Flag aria-hidden />Görevi bırak</button>
      </div>
      <div ref={site} className="min-h-[70dvh] flex-1 min-[900px]:min-h-0" data-test="kur-site" data-yansit onClick={(e) => gonder({ tip: "tik", yanlis: yanlisTik(e.target as Element) })}>
        <Filtre ihtiyac={d.ihtiyac!}><ModulerSite secim={d.secim} hedef={gorevi(d).hedef} gorevde tamam={() => bitir(true)} bolumAcildi={(ad) => goz?.bolumDegisti(ad)} gorunumDegisti={canli?.gorunum} /></Filtre>
      </div>
    </>
  );
}

const kisaSonuc = (t: TestSonucu) =>
  `${gorevDurumu(t).toLocaleLowerCase("tr")}, ${t.sureMs === null ? "süre ve yanlış tıklama ölçülmedi" : `${sureYaz(t.sureMs)} süre, ${t.yanlis} yanlış tıklama`}`;

function Sonuc({ test, bakis, tiklama, gozNotu }: { test: TestSonucu; bakis: BakisKaydi | undefined; tiklama?: TiklamaKaydi; gozNotu: string | null }) {
  const olcutler: [string, string | number | null][] = [["Süre", test.sureMs === null ? null : sureYaz(test.sureMs)], ["Yanlış tıklama", test.yanlis]];
  if (!bakis) olcutler.push(["Bakış", null]);
  return (
    <div data-test="kur-sonuc">
      <p className={`font-semibold s18 ${test.bitti ? "text-pos" : "text-neg"}`}>{gorevDurumu(test)}</p>
      <dl className="mt-2 grid grid-cols-2 gap-3">
        {olcutler.map(([ad, deger]) => (
          <div key={ad} className="flex flex-col-reverse justify-end last:odd:col-span-2 rounded-[8px] bg-surface2 p-3">
            <dt className="text-[0.85rem] text-muted">{ad}</dt>
            <dd className={deger === null ? "text-[1.1rem] font-semibold s18" : "tabular-nums text-[2rem] font-semibold leading-tight"}>{deger ?? "Ölçülmedi"}</dd>
          </div>
        ))}
      </dl>
      {bakis ? (
        <div className="mt-3 space-y-2">
          <PayTablosu paylar={bakis.paylar} baslik={`${bakis.ad} nereye baktı?`} />
          {!sahneleri(bakis.id).length && <OlcumNotu kayit={bakis} />}
          <SilDugmesi ad="Bakış verisini sil" baslik="Bakış verisi silinsin mi?" aciklama="Ad, bölge yüzdeleri ve ısı haritası geri getirilemez. Süre ve yanlış tıklama kalır." sil={() => kayitSil(bakis.id)} />
        </div>
      ) : tiklama ? (
        <div className="mt-3"><SilDugmesi ad="Tıklama haritasını sil" baslik="Tıklama haritası silinsin mi?" aciklama="Ekran kareleri ve tıklama noktaları geri getirilemez. Süre ve yanlış tıklama kalır." sil={() => kayitSil(tiklama.id)} /></div>
      ) : gozNotu && <p className="mt-2 text-muted">{gozNotu}</p>}
    </div>
  );
}

/** Gizli ihtiyaç burada açıklanır; bu cihazda teslim eden takımlar yan yana. */
function Karsilastir({ d, gonder }: Ozellik) {
  const git = useNavigate();
  const kayitlar = useKayitlar();
  const tiklamalar = useTiklamalar();
  const ihtiyac = IHTIYACLAR[d.ihtiyac!];
  const adlar = takimAdlari(d.takimlar);
  const [filtre, setFiltre] = useState<Gosterim | null>(null);
  const haritali = d.takimlar.some((t) => t.teslim.kisi && sahneleri(t.teslim.kisi).length > 0);
  const yanitli = !!useLab().d.boyut; // dolu düğme tek: yanıtlanana dek "Yanıtı kaydet"
  return (
    <div data-test="karsilastir" className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3 min-[900px]:grid min-[900px]:grid-cols-[minmax(20rem,1fr)_auto] min-[900px]:grid-rows-[auto_max-content_minmax(18rem,1fr)_auto_auto] min-[900px]:*:col-span-full yanyana:grid-cols-2 yanyana:grid-rows-[auto_max-content_minmax(10rem,1fr)_auto]">
      <div className="px-1 min-[900px]:!col-[1]">
        <Baslik sayfa>Gizli ihtiyaç: {ihtiyac.ad}</Baslik>
        <p className="s18"><span className="text-muted">Çözen seçim: </span>{ihtiyac.cozum}.</p>
      </div>
      <div className="kart shrink-0 overflow-x-auto yanyana:!col-[1]">
        <KarsilastirmaTablosu takimlar={d.takimlar} ihtiyac={d.ihtiyac!} />
      </div>
      <FiltreSec secili={filtre} sec={setFiltre} not={haritali ? "Filtre seçilince haritanın yerinde site görünür." : undefined} />
      <div className="grid flex-1 gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, 20rem), 1fr))` }}>
        {d.takimlar.map((t, i) => {
          const bakis = kayitlar.find((k) => k.id === t.teslim.kisi);
          const tiklama = tiklamalar.find((k) => k.id === t.teslim.kisi);
          const harita = !filtre && !!bakis && sahneleri(bakis.id).length > 0; // ekran karesine filtre uygulanmaz: filtre sitenin kendisinde gösterilir
          return (
            <figure key={i} className="kart flex min-h-0 min-w-0 flex-col overflow-hidden">
              <figcaption className="border-b border-line px-3 py-1.5 font-semibold s18">{adlar[i]}{!bakis && <span className="font-normal text-muted">: bakış ölçülmedi</span>}</figcaption>
              {harita ? <div className="space-y-2 p-2"><IsiHaritasi kayit={bakis} /></div>
                : !filtre && tiklama ? <div className="p-2"><TiklamaHaritasi kayit={tiklama} /></div>
                : <div inert className="h-80 [zoom:.6] sunum:[zoom:1] max-[899px]:h-[32rem] min-[900px]:h-auto min-[900px]:min-h-0 min-[900px]:flex-1"><Filtre ihtiyac={filtre}><ModulerSite secim={t.secim} /></Filtre></div>}
              {bakis && !sahneleri(bakis.id).length && <div className="p-2"><OlcumNotu kayit={bakis} /></div>}
            </figure>
          );
        })}
      </div>
      {/* Sunumun bölüm sonu sorusu: yalnız takım cihazında (projektöre eklenmez). Sırası önizlemelerden sonra;
          ≥ 1280'de tablonun yanındaki boş yere geçer, yoksa ekran tek sayfaya sığmaz. */}
      <div className="grid shrink-0 yanyana:!col-[2] yanyana:row-start-2"><BoyutSorusu soru /></div>
      <div className="flex flex-wrap items-center justify-end gap-2">
        <button type="button" className="dgm" onClick={() => gonder({ tip: "takimBastan" })}><Users aria-hidden />Başka takım da denesin</button>
        <button type="button" className={`dgm ${yanitli ? "dgm-ana" : ""}`} onClick={() => git("/")}><House aria-hidden />Etkinliklere dön</button>
      </div>
    </div>
  );
}
