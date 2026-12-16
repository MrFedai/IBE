import { useEffect, useRef, useState, type Dispatch, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Check, EyeOff, Flag, House, Play, RotateCcw, Undo2, UserRound } from "lucide-react";
import { IsiHaritasi, OlcumNotu, PayTablosu } from "../goz/BakisSonucu";
import { Kalibrasyon } from "../goz/Kalibrasyon";
import { kayitSil, sahneleri, useKayitlar, type BakisKaydi } from "../goz/kayit";
import { Onay, type OnayCevabi } from "../goz/Onay";
import { GozOturumu } from "../goz/oturum";
import { sureYaz } from "../olcum/durum";
import { yanlisTik } from "../olcum/tik";
import { SilDugmesi } from "../ortak/SilDugmesi";
import { useTelefon } from "../ortak/telefon";
import type { Asama, KurDurum, KurEylem, TestSonucu } from "./durum";
import "./fontlar";
import { ACILIS, ModulerSite } from "./ModulerSite";
import { Kroki } from "./Kroki";
import { KONULAR, MODULLER, RENKLER, YAZILAR, bolgeleri, kimlikler, modulAdi, type ModulId, type Secim } from "./secenekler";

type Ozellik = { d: KurDurum; gonder: Dispatch<KurEylem> };
/** Süren göz takibi; akışların sahibi oturumdur */
interface Goz { oturum: GozOturumu; acilis: Promise<void>; ad: string }

const ADIMLAR: { ad: string; asamalar: Asama[] }[] = [
  { ad: "Kur", asamalar: ["kur"] },
  { ad: "Başkası denesin", asamalar: ["devret", "test"] },
  { ad: "Düzelt", asamalar: ["sonuc", "duzelt"] },
  { ad: "Önce / sonra", asamalar: ["karsilastir"] },
];

/** Etkinlik 3: siteyi kuran değil başkası dener (ders: tasarımcı kendi test deneği olmamalı). */
export function Kur({ d, gonder }: Ozellik) {
  const onay = useRef<HTMLDialogElement>(null);
  const [goz, setGoz] = useState<Goz | null>(null);
  /** Bakışın neden ölçülmediği; yalnız bu oturumda bilinir */
  const [gozNotu, setGozNotu] = useState<string | null>(null);
  const simdiki = ADIMLAR.findIndex((a) => a.asamalar.includes(d.asama));

  // Adım değişince klavye ve ekran okuyucu yeni adımın başlığından sürsün.
  const onceki = useRef(d.asama);
  useEffect(() => {
    if (onceki.current !== d.asama) document.getElementById("kur-baslik")?.focus();
    onceki.current = d.asama;
  }, [d.asama]);

  // Test bitince, vazgeçilince ya da sayfadan çıkılınca kamera ve ekran akışı kapanır.
  useEffect(() => () => goz?.oturum.kapat(), [goz]);

  const gozBirak = (neden: string | null) => { setGoz(null); setGozNotu(neden); };
  const olc = ({ ad, ekran }: OnayCevabi) => {
    const oturum = new GozOturumu();
    oturum.kameraKesildi = () => gozBirak("Kamera kapandı, bakış ölçümü bırakıldı.");
    setGozNotu(null);
    setGoz({ oturum, ad, acilis: oturum.ac(ekran) });
  };
  const testBaslat = (olculur: boolean) => gonder({ tip: "testBaslat", simdi: Date.now(), olculur });
  const testBitir = (bitti: boolean) => {
    const simdi = Date.now();
    const kisi = goz?.oturum.bitir({ ad: goz.ad, konu: d.secim.konu }, bolgeleri(d.secim)) ?? null;
    if (goz) gozBirak(kisi ? null : "Test boyunca yüzün yeterince görünmedi.");
    gonder({ tip: "testBitir", simdi, bitti, kisi });
  };

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line px-4 py-2">
        <h2 className="text-[1.15rem] font-bold s18">Etkinlik 3: Kendi siteni kur</h2>
        <ol aria-label="Adımlar" className="flex flex-wrap gap-x-5 gap-y-1 text-[0.9rem] s18">
          {ADIMLAR.map((a, i) => (
            <li key={a.ad} aria-current={i === simdiki ? "step" : undefined} className={`flex items-center gap-1.5 ${i === simdiki ? "font-semibold" : "text-muted"}`}>
              <span className={`grid size-6 place-items-center rounded-full font-mono text-[0.8rem] s12 ${i === simdiki ? "bg-primary text-white" : i < simdiki ? "bg-primary-soft text-primary-ink" : "border border-line2"}`}>
                {i < simdiki ? <Check role="img" aria-label="Tamam" className="size-3.5" /> : i + 1}
              </span>
              {a.ad}
            </li>
          ))}
        </ol>
        {d.asama !== "kur" && d.asama !== "test" && <button type="button" className="dgm" onClick={() => onay.current?.showModal()}><RotateCcw aria-hidden />Yeni site</button>}
      </div>

      {(d.asama === "kur" || d.asama === "duzelt" || d.asama === "sonuc") && <Masa d={d} gonder={gonder} gozNotu={gozNotu} />}
      {d.asama === "devret" && <Devret d={d} gonder={gonder} gozNotu={gozNotu} olc={olc} basla={(olculur) => { setGozNotu(null); testBaslat(olculur); }} />}
      {d.asama === "devret" && goz && <Kalibrasyon oturum={goz.oturum} acilis={goz.acilis} hazir={() => testBaslat(true)} vazgec={gozBirak} />}
      {d.asama === "test" && <Test d={d} gonder={gonder} goz={goz?.oturum ?? null} bitir={testBitir} gozBirak={() => gozBirak("Deneyen ölçümden vazgeçti, bakış verisi silindi.")} />}
      {d.asama === "karsilastir" && <Karsilastir d={d} />}

      <dialog ref={onay} aria-labelledby="bastan-baslik" className="kart m-auto w-[min(28rem,92vw)] rounded-[14px] p-5 text-text backdrop:bg-black/60">
        <h2 id="bastan-baslik" className="text-[1.05rem] font-bold s18">Yeni site kurulsun mu?</h2>
        <p className="mt-1 text-muted">Bu site ve test sonucu silinir. Etkinlik 2 ölçümleri ve Sonuçlar sayfasındaki bakış kayıtları kalır.</p>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button type="button" className="dgm" onClick={() => onay.current?.close()}>Vazgeç</button>
          <button type="button" className="dgm dgm-ana" onClick={() => { onay.current?.close(); gonder({ tip: "bastan" }); }}>Sil ve yeniden kur</button>
        </div>
      </dialog>
    </main>
  );
}

const Baslik = ({ children }: { children: ReactNode }) => <h3 id="kur-baslik" tabIndex={-1} className="text-[1.15rem] font-bold outline-none s18">{children}</h3>;

/** Solda seçimler ya da test sonucu, sağda canlı önizleme */
function Masa({ d, gonder, gozNotu }: Ozellik & { gozNotu: string | null }) {
  const { secim } = d;
  const bakis = useKayitlar().find((k) => k.id === d.test?.kisi);
  const harita = d.asama === "sonuc" && bakis && sahneleri(bakis.id).length > 0;
  const sec = (s: Partial<Secim>) => gonder({ tip: "sec", secim: s });
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 p-3 min-[900px]:grid min-[900px]:grid-cols-[26rem_minmax(0,1fr)] sunum:grid-cols-[27rem_minmax(0,1fr)]">
      <div className={`kart flex min-h-0 flex-col ${d.asama === "sonuc" ? "gap-4 overflow-y-auto p-4" : "overflow-hidden"}`}>
        {d.asama === "sonuc" ? (
          <>
            <div>
              <Baslik>Bilgisayarı siteyi kurana geri ver</Baslik>
              <p className="mt-1 text-muted">Kurana: sitende "{KONULAR[secim.konu].gorev}" görevi denendi.</p>
            </div>
            <Sonuc test={d.test!} bakis={bakis} gozNotu={gozNotu} />
            <p>{bakis ? "Göreve götüren yere bakıldı mı, gözü başka ne oyaladı? Deneyene de sor, sonra tasarımını bir kez düzelt." : "Deneyen kişi nerede durakladı, neyi aradı? Sor, sonra tasarımını bir kez düzelt."}</p>
            <button type="button" className="dgm dgm-ana mt-auto" onClick={() => gonder({ tip: "duzelt" })}>Tasarımımı düzelt<ArrowRight aria-hidden /></button>
          </>
        ) : (
          <>
            <div className="flex min-h-0 flex-1 flex-col justify-between gap-3 overflow-y-auto p-4 [@media(max-height:850px)]:gap-1.5 [@media(max-height:850px)]:px-3 [@media(max-height:850px)]:py-2">
              {d.asama === "kur" ? (
                <Baslik>Siteni kur</Baslik>
              ) : (
                <div>
                  <Baslik>Tasarımını düzelt</Baslik>
                  <p className="mt-0.5 text-[0.85rem] text-muted">İlk test: {kisaSonuc(d.test!)}. Konu sabit kalır, görev değişmesin.</p>
                </div>
              )}
              <Grup ad="Görünüm" ilk>
                {d.asama === "kur" && (
                  <Secenekler ad="Konu" sutun="grid-cols-5" dikey secili={secim.konu} sec={(konu) => sec({ konu })} kimlikler={kimlikler(KONULAR)}
                    ciz={(k) => { const { Simge, ad } = KONULAR[k]; return <><Simge aria-hidden className="size-4 shrink-0" />{ad}</>; }} />
                )}
                <Secenekler ad="Yazı tipi" sutun="grid-cols-4" secili={secim.yazi} sec={(yazi) => sec({ yazi })} kimlikler={kimlikler(YAZILAR)}
                  ciz={(k) => <span style={{ fontFamily: YAZILAR[k].aile }}>{YAZILAR[k].ad}</span>} />
                <Secenekler ad="Tema rengi" sutun="grid-cols-5" dikey secili={secim.renk} sec={(renk) => sec({ renk })} kimlikler={kimlikler(RENKLER)}
                  ciz={(k) => <><span className="h-3.5 w-full rounded-[4px]" style={{ background: RENKLER[k].ana }} />{RENKLER[k].ad}</>} />
              </Grup>
              <Grup ad="Sayfa">
                {(["menu", "tanitim"] as const).map((m) => <Modul key={m} modul={m} secim={secim} sec={sec} />)}
                <div className="grid gap-2 min-[900px]:grid-cols-2">{(["arama", "kampanya"] as const).map((m) => <Modul key={m} modul={m} secim={secim} sec={sec} />)}</div>
              </Grup>
              <Grup ad="Ürünler">{(["duzen", "kart", "dugme"] as const).map((m) => <Modul key={m} modul={m} secim={secim} sec={sec} />)}</Grup>
            </div>
            <div className="flex flex-col gap-2 border-t border-line p-4 sunum:gap-1.5 sunum:px-4 sunum:py-2 [@media(max-height:850px)]:px-3 [@media(max-height:850px)]:py-2">
              {d.asama === "kur" ? (
                <>
                  <p className="text-[0.9rem] s18"><span className="text-muted">Deneyecek kişinin görevi: </span>{KONULAR[secim.konu].gorev}</p>
                  <button type="button" className="dgm dgm-ana" onClick={() => gonder({ tip: "devret" })}><UserRound aria-hidden />Sırayı başkasına ver</button>
                </>
              ) : (
                <button type="button" className="dgm dgm-ana" onClick={() => gonder({ tip: "duzeltmeBitir" })}><Check aria-hidden />Düzeltmeyi bitir</button>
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
      ) : <section aria-label="Önizleme" inert={d.asama === "sonuc"} className="kart min-w-0 overflow-hidden max-[899px]:sticky max-[899px]:top-0 max-[899px]:z-10 max-[899px]:order-first max-[899px]:h-[44dvh] min-[900px]:min-h-0">
        <ModulerSite key={secim.konu} secim={secim} />
      </section>}
    </div>
  );
}

function Grup({ ad, ilk, children }: { ad: string; ilk?: boolean; children: ReactNode }) {
  return (
    <section aria-label={ad} className="flex flex-col gap-1.5 border-t border-line pt-1.5 [@media(max-height:850px)]:gap-1">
      <h4 className={`text-[0.95rem] font-bold s18 ${ilk ? "[@media(max-height:850px)]:hidden" : ""}`}>{ad}</h4>
      {children}
    </section>
  );
}

/** Solda adı, sağda seçenekleri: on seçim tek ekrana sığsın */
function Secenekler<T extends string>({ ad, kimlikler, secili, sec, ciz, sutun, dikey }: { ad: string; kimlikler: T[]; secili: T; sec: (k: T) => void; ciz: (k: T) => ReactNode; sutun: string; dikey?: boolean }) {
  return (
    <div role="radiogroup" aria-label={ad} className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-2 sunum:grid-cols-1 sunum:gap-0.5">
      <span aria-hidden className="text-[0.85rem] leading-tight s18">{ad}</span>
      <div className={`grid gap-1 sunum:flex sunum:flex-wrap sunum:*:flex-auto ${sutun}`}>
        {kimlikler.map((k) => (
          <label key={k} className={`dgm relative min-w-0 !gap-1 !px-0.5 leading-tight ${kimlikler.length > 4 ? "text-[0.75rem]" : "text-[0.8rem]"} [@media(min-width:900px)_and_(max-height:850px)]:!min-h-8 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary-ink ${dikey ? "flex-col !gap-0.5 !py-1 [@media(max-height:850px)]:!py-0.5" : ""} ${k === secili ? "!border-primary-ink !bg-primary-soft font-semibold" : ""}`}>
            <input type="radio" name={ad} value={k} checked={k === secili} onChange={() => sec(k)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
            {ciz(k)}
          </label>
        ))}
      </div>
    </div>
  );
}

function Modul({ modul, secim, sec }: { modul: ModulId; secim: Secim; sec: (s: Partial<Secim>) => void }) {
  const { ad, secenekler } = MODULLER[modul];
  return (
    <Secenekler ad={ad} sutun={kimlikler(secenekler).length === 2 ? "grid-cols-2" : "grid-cols-3"} dikey secili={secim[modul]} sec={(k) => sec({ [modul]: k })} kimlikler={kimlikler(secenekler) as Secim[ModulId][]}
      ciz={(k) => <><Kroki modul={modul} deger={k} className="!h-7 !w-auto max-w-[85%] sunum:!h-[1.15rem] [@media(max-height:850px)]:!h-[1.15rem]" />{(secenekler as Record<string, string>)[k]}</>} />
  );
}

function Devret({ d, gonder, gozNotu, olc, basla }: Ozellik & { gozNotu: string | null; olc: (c: OnayCevabi) => void; basla: (olculur: boolean) => void }) {
  const telefon = useTelefon();
  return (
    <div className="grid min-h-0 flex-1 place-items-center overflow-y-auto p-4">
      <div className={`w-full ${telefon ? "max-w-[38rem]" : "max-w-[64rem]"}`}>
        {d.yarim && <p role="status" className="mb-4 font-medium text-warn">Önceki deneme yarıda kaldı ve sayılmadı. Yeniden başlat.</p>}
        <h3 id="kur-baslik" tabIndex={-1} className="text-[1.8rem] font-bold leading-tight outline-none">Yerini başka birine bırak</h3>
        <p className="mt-2 text-[1.05rem] s18">Siteyi kuran, her şeyin yerini zaten biliyor. Kendi denerse sorunları göremez.</p>
        <div className="kart mt-4 p-4">
          <p className="text-muted">Deneyecek kişiye</p>
          <p className="mt-1 text-[1.25rem] font-semibold s18">{KONULAR[d.secim.konu].gorev}</p>
          <p className="mt-1">{telefon ? "Telefonda ölçüm yapılmaz; siteyi yine de deneyebilirsin." : "Başlatınca süre işler, yanlış tıklamalar sayılır. Ölçülen sen değilsin, tasarım."}</p>
          {telefon ? <button type="button" className="dgm dgm-ana mt-4 w-full" onClick={() => basla(false)}><Play aria-hidden />Siteyi ben kurmadım, başlat</button>
            : <Onay not={gozNotu} basla={() => basla(true)} olc={olc} />}
        </div>
        <button type="button" className="dgm mt-3" onClick={() => gonder({ tip: "kurmayaDon" })}><Undo2 aria-hidden />Kurmaya dön</button>
      </div>
    </div>
  );
}

function Test({ d, gonder, goz, bitir, gozBirak }: Ozellik & { goz: GozOturumu | null; bitir: (bitti: boolean) => void; gozBirak: () => void }) {
  const { basi, olculur } = d.suren!;
  const [simdi, setSimdi] = useState(basi);
  useEffect(() => {
    const t = setInterval(() => setSimdi(Date.now()), 250);
    return () => clearInterval(t);
  }, []);
  const site = useRef<HTMLDivElement>(null);
  useEffect(() => goz?.testBasla(site.current!, ACILIS), [goz]);
  return (
    <>
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line bg-surface px-4 py-2">
        <h3 id="kur-baslik" tabIndex={-1} className="min-w-0 flex-1 basis-60 text-[1.05rem] font-semibold s18 outline-none"><span className="font-normal text-muted">Görevin: </span>{KONULAR[d.secim.konu].gorev}</h3>
        {olculur ? <p className="font-mono text-[1.4rem] font-semibold leading-none" aria-label="Görev süresi" data-test="kur-sure">{sureYaz(Math.max(0, simdi - basi))}</p> : <p className="text-muted">Ölçülmüyor</p>}
        {goz && <button type="button" className="dgm" onClick={gozBirak}><EyeOff aria-hidden />Ölçümden vazgeç</button>}
        <button type="button" className="dgm" onClick={() => bitir(false)}><Flag aria-hidden />Görevi bırak</button>
      </div>
      <div ref={site} className="min-h-[70dvh] flex-1 min-[900px]:min-h-0" data-test="kur-site" onClick={(e) => gonder({ tip: "tik", yanlis: yanlisTik(e.target as Element) })}>
        <ModulerSite secim={d.secim} gorevde tamam={() => bitir(true)} bolumAcildi={(ad) => goz?.bolumDegisti(ad)} />
      </div>
    </>
  );
}

const kisaSonuc = (t: TestSonucu) =>
  `${t.bitti ? "görev tamamlandı" : "görev bırakıldı"}, ${t.sureMs === null ? "süre ve yanlış tıklama ölçülmedi" : `${sureYaz(t.sureMs)} süre, ${t.yanlis} yanlış tıklama`}`;

function Sonuc({ test, bakis, gozNotu }: { test: TestSonucu; bakis: BakisKaydi | undefined; gozNotu: string | null }) {
  const olcutler: [string, string | number | null][] = [["Süre", test.sureMs === null ? null : sureYaz(test.sureMs)], ["Yanlış tıklama", test.yanlis]];
  if (!bakis) olcutler.push(["Bakış", null]);
  return (
    <div data-test="kur-sonuc">
      <p className={`font-semibold s18 ${test.bitti ? "text-pos" : "text-neg"}`}>{test.bitti ? "Görev tamamlandı" : "Görev bırakıldı"}</p>
      <dl className="mt-2 grid grid-cols-2 gap-3">
        {olcutler.map(([ad, deger]) => (
          <div key={ad} className="flex flex-col-reverse justify-end last:odd:col-span-2 rounded-[8px] bg-surface2 p-3">
            <dt className="text-[0.85rem] text-muted">{ad}</dt>
            <dd className={deger === null ? "text-[1.1rem] font-semibold s18" : "font-mono text-[2rem] font-semibold leading-tight"}>{deger ?? "Ölçülmedi"}</dd>
          </div>
        ))}
      </dl>
      {bakis ? (
        <div className="mt-3 space-y-2">
          <PayTablosu paylar={bakis.paylar} baslik={`${bakis.ad} nereye baktı?`} />
          {!sahneleri(bakis.id).length && <OlcumNotu kayit={bakis} />}
          <SilDugmesi ad="Bakış verisini sil" baslik="Bakış verisi silinsin mi?" aciklama="Takma ad, bölge yüzdeleri ve ısı haritası geri getirilemez. Süre ve yanlış tıklama kalır." sil={() => kayitSil(bakis.id)} />
        </div>
      ) : gozNotu && <p className="mt-2 text-muted">{gozNotu}</p>}
    </div>
  );
}

function Karsilastir({ d }: { d: KurDurum }) {
  const git = useNavigate();
  const ilk = d.ilk!;
  const satirlar = [
    { ad: "Yazı tipi", once: YAZILAR[ilk.yazi].ad, sonra: YAZILAR[d.secim.yazi].ad },
    { ad: "Tema rengi", once: RENKLER[ilk.renk].ad, sonra: RENKLER[d.secim.renk].ad },
    ...kimlikler(MODULLER).map((m) => ({ ad: MODULLER[m].ad, once: modulAdi(m, ilk), sonra: modulAdi(m, d.secim) })),
  ];
  const degisen = satirlar.filter((s) => s.once !== s.sonra), ayni = satirlar.filter((s) => s.once === s.sonra);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3">
      <div className="px-1">
        <Baslik>{degisen.length === 0 ? "Tasarımını değiştirmedin" : `${degisen.length} seçimini değiştirdin`}</Baslik>
        <p className="text-muted">İlk test: {kisaSonuc(d.test!)}. Düzeltilmiş tasarım test edilmedi; işe yarayıp yaramadığını ancak yeni bir deneme gösterir.</p>
      </div>
      <div className="grid flex-1 gap-3 min-[900px]:min-h-72 sunum:min-h-[80vh] min-[900px]:grid-cols-2" data-test="kur-once-sonra">
        {([["Önce", ilk], ["Sonra", d.secim]] as const).map(([ad, s]) => (
          <figure key={ad} className="kart flex min-h-0 min-w-0 flex-col overflow-hidden">
            <figcaption className="border-b border-line px-3 py-1.5 font-semibold s18">{ad}</figcaption>
            <div inert className="h-80 [zoom:.6] sunum:[zoom:1] max-[899px]:h-[32rem] min-[900px]:h-auto min-[900px]:min-h-0 min-[900px]:flex-1"><ModulerSite secim={s} /></div>
          </figure>
        ))}
      </div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-full flex-1 space-y-2 min-[900px]:min-w-0" data-test="kur-secimler">
          {degisen.length > 0 && (
            <dl className="flex flex-wrap gap-2">
              {degisen.map((s) => (
                <div key={s.ad} className="kart px-3 py-1.5">
                  <dt className="text-[0.85rem] text-muted">{s.ad}</dt>
                  <dd className="flex items-center gap-1.5 s18">{s.once}<ArrowRight role="img" aria-label="yerine" className="size-4 shrink-0 text-muted" /><span className="font-semibold text-primary-ink">{s.sonra}</span></dd>
                </div>
              ))}
            </dl>
          )}
          {ayni.length > 0 && <p className="px-1 text-[0.9rem] text-muted">Aynı kaldı: {ayni.map((s) => s.ad.toLocaleLowerCase("tr")).join(", ")}.</p>}
        </div>
        <button type="button" className="dgm dgm-ana" onClick={() => git("/")}><House aria-hidden />Etkinliklere dön</button>
      </div>
    </div>
  );
}
