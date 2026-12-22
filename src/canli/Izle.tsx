import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Dices, EyeOff, Maximize2, Minimize2, Unplug, Users, X } from "lucide-react";
import { turAdi, type Asama } from "../kur/durum";
import { Filtre, FiltreSec, type Gosterim } from "../kur/Filtre";
import { KarsilastirmaTablosu, takimAdlari } from "../kur/Karsilastirma";
import { ModulerSite } from "../kur/ModulerSite";
import { IHTIYACLAR, kura, type Ihtiyac } from "../kur/oyun";
import { KONULAR, kimlikler, type KonuId } from "../kur/secenekler";
import { tamEkran } from "../lab/UstBar";
import { SilDugmesi } from "../ortak/SilDugmesi";
import { aktarimKur, type Aktarim, type Kanal } from "./aktarim";
import { ayrilPaketi, durumPaketi, kodCoz, kodYaz, odaKodu, teslimEkle, teslimleriOku, type Capa, type DurumPaketi, type Teslim } from "./paket";
import { capaYeri } from "./yayin";
import { katilBaglantisi } from "../katilim/Katil";
import { QrKod } from "../katilim/QrKod";

/** Bu kadar süredir paket gelmeyen takımın kutusu "Bağlantı koptu" yazar (takım 5 sn'de bir tam durum gönderir) */
export const KOPMA_MS = 11_000;
/** Bu kadar süre paket gelmeyen takım izleyiciden düşer */
export const UNUT_MS = 120_000;

/** Oda ve teslim sonuçları yalnız bu tarayıcıda tutulur (sunucuda kayıt yok) */
interface Oda { kod: string; konu: KonuId; ihtiyac: Ihtiyac; teslimler: Teslim[]; /** ihtiyaç elle seçildi (yoksa kurayla) */ elle?: boolean }
const ANAHTAR = "ibe-izle-v1";
const yeniOda = (konu: KonuId = "eticaret"): Oda => ({ kod: odaKodu(), konu, ihtiyac: kura(Math.random()), teslimler: [], elle: false });
function odaYukle(): Oda {
  try {
    const o = JSON.parse(localStorage.getItem(ANAHTAR) ?? "null");
    if (o && kodCoz(o.kod) === o.kod && Object.hasOwn(KONULAR, o.konu) && Object.hasOwn(IHTIYACLAR, o.ihtiyac)) return { kod: o.kod, konu: o.konu, ihtiyac: o.ihtiyac, teslimler: teslimleriOku(o.teslimler), elle: o.elle === true };
  } catch { /* bozuk kayıt: yeni oda */ }
  return yeniOda();
}

interface Ekip { paket: DurumPaketi; son: number }

/** Projektör ekranı: oda kodu, takımlar yan yana canlı, sonda karşılaştırma. Aktarım yoksa yalnız nasıl açılacağını yazar. */
export function Izle() {
  const aktarim = useMemo(aktarimKur, []);
  if (!aktarim)
    return (
      <main className="grid flex-1 place-items-center p-6">
        <div className="kart max-w-[40rem] p-5">
          <h2 className="text-[1.15rem] font-bold s18">Canlı izleme kapalı</h2>
          <p className="mt-1 s18">Bu yayında Supabase adresi ve anahtarı tanımlı değil. Kurulum README'de. Etkinlik 2 tek cihazda tam çalışır.</p>
          <div className="mt-4 flex items-center gap-4 border-t border-line pt-4">
            <QrKod metin={`${location.origin}${location.pathname}#/katil`} etiket="Katılım için QR kod (oda kodu yok)" className="size-40" />
            <p className="s18">Katılımcılar bu QR ile giriş ekranını açar; oda kodu olmadan da ad soyadla katılır.</p>
          </div>
        </div>
      </main>
    );
  return <IzleAcik aktarim={aktarim} />;
}

function IzleAcik({ aktarim }: { aktarim: Aktarim }) {
  const [oda, setOda] = useState(odaYukle);
  const [ekipler, setEkipler] = useState<Record<string, Ekip>>({});
  const [bagli, setBagli] = useState(false);
  const [simdi, setSimdi] = useState(Date.now);
  const [buyuk, setBuyuk] = useState<string | null>(null);
  const [karsilastir, setKarsilastir] = useState(false);
  const kanal = useRef<Kanal | null>(null);

  useEffect(() => { try { localStorage.setItem(ANAHTAR, JSON.stringify(oda)); } catch { /* depolama kapalı: yalnız bu oturumda */ } }, [oda]);
  useEffect(() => { const t = setInterval(() => setSimdi(Date.now()), 1000); return () => clearInterval(t); }, []);

  useEffect(() => {
    setEkipler({});
    const k = aktarim(oda.kod, (tur, veri) => {
      if (tur === "durum") {
        const p = durumPaketi(veri);
        if (!p) return;
        setEkipler((e) => (e[p.id] && e[p.id]!.paket.sira >= p.sira ? e : { ...e, [p.id]: { paket: p, son: Date.now() } }));
        if (p.takimlar.length) setOda((o) => { const t = teslimEkle(o.teslimler, p); return t === o.teslimler ? o : { ...o, teslimler: t }; });
      } else if (tur === "ayril") {
        const a = ayrilPaketi(veri);
        if (a) setEkipler(({ [a.id]: _, ...kalan }) => kalan);
      }
    }, setBagli);
    kanal.current = k;
    return () => { k.kapat(); kanal.current = null; setBagli(false); };
  }, [aktarim, oda.kod]);

  // Gizli ihtiyaç bütün takımlarda aynı olsun, konu öneri olarak gitsin (takım değiştirebilir): bağlanınca, yeni takım gelince ve 5 sn'de bir duyurulur.
  const sayi = Object.keys(ekipler).length;
  useEffect(() => {
    if (!bagli) return;
    const duyur = () => kanal.current?.gonder("oda", { v: 1, konu: oda.konu, ihtiyac: oda.ihtiyac });
    duyur();
    const t = setInterval(duyur, 5000);
    return () => clearInterval(t);
  }, [bagli, oda.konu, oda.ihtiyac, sayi]);

  // Uzun süre ses vermeyen kutu düşer (kapanan sekme yeni kimlikle döner); aynı kimlik paket gönderince geri gelir.
  const liste = Object.values(ekipler).filter((e) => simdi - e.son < UNUT_MS);
  const yontemli = liste.filter((e) => e.paket.yontem);
  const adlar = takimAdlari(yontemli.map((e) => ({ yontem: e.paket.yontem! })));
  const ad = (p: DurumPaketi) => (p.yontem ? adlar[yontemli.findIndex((e) => e.paket.id === p.id)]! : "Yeni takım");
  const secili = liste.find((e) => e.paket.id === buyuk);
  const gorunen = secili ? [secili] : liste;
  // Büyütülen takım ekranın tamamında: tarayıcının tam ekranı da açılır (izin yoksa pencereyi doldurur). Esc ya da simge kapatır.
  const tam = !!secili;
  const bizActik = useRef(false); // üst çubuktan açılmış tam ekran, takım küçülünce açık kalır
  const buyut = (id: string) => {
    setBuyuk(id);
    if (!document.fullscreenElement) { bizActik.current = true; void tamEkran(true); }
  };
  useEffect(() => {
    if (!tam) return;
    const tus = (e: KeyboardEvent) => { if (e.key === "Escape") setBuyuk(null); };
    const cikti = () => { if (!document.fullscreenElement) setBuyuk(null); };
    document.addEventListener("keydown", tus);
    document.addEventListener("fullscreenchange", cikti);
    return () => {
      document.removeEventListener("keydown", tus);
      document.removeEventListener("fullscreenchange", cikti);
      if (bizActik.current) { bizActik.current = false; void tamEkran(false); }
    };
  }, [tam]);
  // Yöntem seçen takım konusunu ve ihtiyacı cihazında sabitler: o andan sonra izleyicide ihtiyaç ve önerilen konu değişmez.
  const kilitli = oda.teslimler.length > 0 || yontemli.length > 0;
  const teslimEdenler = takimAdlari(oda.teslimler.map((t) => t.takim));

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line px-4 py-2">
        <div className="min-w-0 flex-1 basis-72">
          <h2 className="sayfa-baslik text-[2rem]">Canlı izleme: Etkinlik 2</h2>
          <p className="text-[0.9rem] text-muted s18">Katılımcılar QR'ı telefonla okutsun ya da giriş ekranında kodu yazsın; kod kendiliğinden dolar. Etkinlik 2'de "Projektöre bağlan" da bu kodu kullanır.</p>
        </div>
        <div className="flex items-center gap-4">
          <p className="flex flex-col items-end gap-1">
            <span className="etiket text-muted">Katılım kodu</span>
            <span data-test="oda-kodu" className="tabular-nums text-[2.4rem] font-semibold leading-none tracking-wider text-primary-ink">{kodYaz(oda.kod)}</span>
          </p>
          <QrKod metin={katilBaglantisi(oda.kod)} etiket={`Katılım için QR kod: ${kodYaz(oda.kod)}`} className="size-[clamp(7rem,16vh,13rem)]" />
        </div>
        {!bagli && <p role="status" className="font-medium text-warn s18">Bağlanıyor…</p>}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2">
        <label className="flex items-center gap-2 s18">
          <span className="text-muted">Öneri</span>
          <select className="dgm" aria-label="Önerilen konu" value={oda.konu} disabled={kilitli} onChange={(e) => setOda((o) => ({ ...o, konu: e.target.value as KonuId }))}>
            {kimlikler(KONULAR).map((k) => <option key={k} value={k}>{KONULAR[k].ad}</option>)}
          </select>
        </label>
        <p className="min-w-0 flex-1 basis-40 s18" data-test="teslim-edenler">
          <span className="text-muted">Teslim eden: </span>{teslimEdenler.length ? teslimEdenler.join(", ") : "henüz yok"}
        </p>
        {karsilastir ? <button type="button" className="dgm" onClick={() => setKarsilastir(false)}><ArrowLeft aria-hidden />Canlı görünüme dön</button>
          : <button type="button" className="dgm dgm-ana disabled:opacity-45" disabled={!oda.teslimler.length} onClick={() => { setKarsilastir(true); setBuyuk(null); }}><Users aria-hidden />Takımları karşılaştır</button>}
        <IhtiyacSecimi oda={oda} kilitli={kilitli} sec={(ihtiyac, elle) => setOda((o) => ({ ...o, ihtiyac, elle }))} />
        <SilDugmesi ad="Yeni oda" baslik="Yeni oda açılsın mı?" aciklama="Bu odanın teslim sonuçları silinir; yeni kod ve yeni gizli ihtiyaç çıkar. Takımlar yeni kodla yeniden bağlanır."
          sil={() => { setOda(yeniOda(oda.konu)); setKarsilastir(false); setBuyuk(null); }} />
      </div>

      {karsilastir ? <Karsilastir oda={oda} />
        : liste.length === 0 ? (
          <div className="grid flex-1 place-items-center p-4">
            <p className="kart max-w-[40rem] p-5 text-[1.1rem] s18">Takım bekleniyor. Bağlanan her takım burada yan yana görünür; teslim sonuçları bu tarayıcıda birikir.</p>
          </div>
        ) : (
          <div className="grid min-h-0 flex-1 gap-3 px-3 pb-3" style={{ gridTemplateColumns: `repeat(${Math.min(3, gorunen.length)}, minmax(0, 1fr))`, gridAutoRows: "minmax(0, 1fr)" }}>
            {gorunen.map((e) => (
              <Kutu key={e!.paket.id} ad={ad(e!.paket)} p={e!.paket} koptu={simdi - e!.son > KOPMA_MS} buyuk={buyuk === e!.paket.id}
                degis={() => (buyuk === e!.paket.id ? setBuyuk(null) : buyut(e!.paket.id))} />
            ))}
          </div>
        )}
    </main>
  );
}

const sonucYaz = (s: DurumPaketi["sonuc"]) => (!s ? "" : s.bitti ? "görev tamamlandı" : s.doldu ? "süre doldu" : "görev bırakıldı");

/** Kutunun ikinci satırı: aşama ve tur */
export function asamaYazisi(p: DurumPaketi): string {
  const y = p.yontem;
  const yazi: Record<Asama, () => string> = {
    basla: () => (p.takimlar.length ? "Teslim etti; sıradaki takım yöntem seçiyor" : "Yöntem seçiyor"),
    risk: () => `${turAdi("spiral", p.tur)}: risk seçiyor`,
    kur: () => (y === "selale" ? "Şartnameyi yazıyor" : `${turAdi(y!, p.tur)}: kuruyor`),
    devret: () => (p.teslimde ? "Teslim testine hazırlanıyor" : `${turAdi(y!, p.tur)}: test edecek kişi hazırlanıyor`),
    test: () => (p.teslimde ? "Teslim testi" : turAdi(y!, p.tur)),
    ara: () => `${turAdi(y!, Math.max(0, p.tur - 1))} test edildi: ${sonucYaz(p.sonuc)}`,
    teslim: () => `Teslim testi bitti: ${sonucYaz(p.sonuc)}`,
    istek: () => "Değişiklik isteği yazıyor",
    karsilastir: () => "Teslim etti",
  };
  return y || p.asama === "basla" ? yazi[p.asama]() : "Yöntem seçiyor";
}

function Kutu({ ad, p, koptu, buyuk, degis }: { ad: string; p: DurumPaketi; koptu: boolean; buyuk: boolean; degis: () => void }) {
  const testte = p.asama === "test";
  const konu = KONULAR[p.secim.konu];
  const site = p.yontem && p.asama !== "basla" && p.asama !== "karsilastir";
  return (
    <figure className={`kart flex min-h-0 min-w-0 flex-col overflow-hidden ${buyuk ? "fixed inset-0 z-50 !rounded-none !border-0" : "relative"} ${testte ? "!border-primary-ink" : ""}`} data-test="izle-kutu" data-takim={p.id}>
      {/* Tam ekranda site bütün ekranı kaplar; ad ve küçült düğmesi sol altta yüzer */}
      <figcaption className={`flex items-center gap-3 px-3 py-1.5 ${buyuk ? "absolute bottom-2 left-2 z-10 rounded-[10px] border border-line2 bg-surface shadow-md" : "border-b border-line"}`}>
        <div className="min-w-0 flex-1">
          <p className="font-semibold s18" data-test="izle-baslik">{!p.yontem ? ad : testte ? `${ad} takımı test ediliyor` : `${ad} takımı`}</p>
          {/* Takımlar ayrı konu kurabilir: her kutu kendi konusunu yazar (ayrı sütun değil: dar kutuda başlığı sıkıştırır) */}
          <p className="text-[0.9rem] text-muted s18">
            <span className="font-medium text-text" data-test="izle-konu"><konu.Simge aria-hidden className="mr-1 inline size-[1em] align-[-0.12em]" /><span className="sr-only">Konu: </span>{konu.ad}</span>
            {" · "}<span data-test="izle-asama">{asamaYazisi(p)}</span>
          </p>
        </div>
        <button type="button" className="dgm dgm-ikon" aria-label={`${ad}: ${buyuk ? "küçült" : "büyüt"}`} aria-pressed={buyuk} onClick={degis}>{buyuk ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}</button>
      </figcaption>
      {site ? <Sahne p={p} buyuk={buyuk} /> : <p className="grid flex-1 place-items-center p-4 text-center text-[1.1rem] s18">{asamaYazisi(p)}</p>}
      {koptu && (
        <p role="status" className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-surface px-3 py-2 font-semibold text-warn s18" data-test="izle-koptu">
          <Unplug aria-hidden className="size-5 shrink-0" />Bağlantı koptu; son durum gösteriliyor
        </p>
      )}
    </figure>
  );
}

type Yer = { x: number; y: number } | null;

/**
 * Takımın sitesi seçimlerden yeniden çizilir. Masaüstü takımınki kutuyu doldurur; telefon takımınki telefonun genişliğinde, ortada
 * (tam ekranda boya sığacak kadar büyür). Bakış ve tıklama `data-bolge`ye çapalı olduğu için boy farklıyken de doğru öğede;
 * kaydırma oranla. Testte filtre, bakış noktası ve son tıklama üstünde.
 */
function Sahne({ p, buyuk }: { p: DurumPaketi; buyuk: boolean }) {
  const kutu = useRef<HTMLDivElement>(null);
  const site = useRef<HTMLDivElement>(null);
  const [boyut, setBoyut] = useState({ en: 0, boy: 0 });
  const [yer, setYer] = useState<{ bakis: Yer; tik: Yer }>({ bakis: null, tik: null });
  const [tikGorunur, setTikGorunur] = useState(false);

  useLayoutEffect(() => {
    const k = kutu.current!;
    // Kutu boyu değişince (büyüt, yeni takım) bakış ve tıklamanın yeri yeniden hesaplanır
    const o = new ResizeObserver(() => setBoyut({ en: k.clientWidth, boy: k.clientHeight }));
    o.observe(k);
    return () => o.disconnect();
  }, []);

  const en = p.pencere && p.pencere.en < 900 && boyut.en ? p.pencere.en : null; // telefon takımı (Kur'un kırılımı)
  // Kendi boyunda, dar kutuda küçülür; tam ekranda çerçeve en çok 1:2 (telefon) oranına dek büyür
  const olcek = en ? Math.min(boyut.en / en, buyuk ? Math.max(1, boyut.boy / (2 * en)) : 1) : 1;

  // Tıklama bir kez, kısa süre görünür (yanıp sönmez)
  const tikNo = p.tik?.n ?? 0;
  useEffect(() => {
    if (!tikNo) return;
    setTikGorunur(true);
    const t = setTimeout(() => setTikGorunur(false), 1500);
    return () => clearTimeout(t);
  }, [tikNo]);

  useLayoutEffect(() => {
    const s = site.current;
    if (!s) return;
    const ms = s.querySelector<HTMLElement>(".ms");
    if (ms) ms.scrollTop = p.kaydirma * (ms.scrollHeight - ms.clientHeight);
    const k = kutu.current!.getBoundingClientRect();
    const bul = (c: Capa | null): Yer => { if (!c) return null; const n = capaYeri(s, c); return { x: n.x - k.left, y: n.y - k.top }; };
    setYer({ bakis: bul(p.bakis), tik: bul(p.tik) });
  }, [p, boyut, olcek]);

  const govde = <ModulerSite key={p.secim.konu} secim={p.secim} gorunum={p.gorunum} />;
  return (
    <div ref={kutu} className="relative min-h-0 flex-1 overflow-hidden bg-surface2">
      <div ref={site} inert data-onizleme data-test="izle-site"
        className={`absolute overflow-hidden ${en ? "top-0 origin-top-left ring-1 ring-line2 [&_.ms]:[scrollbar-width:none] [&_.ms]:![zoom:1]" : "inset-0"}`}
        style={en ? { width: en, height: boyut.boy / olcek, left: "50%", marginLeft: (-en * olcek) / 2, transform: `scale(${olcek})` } : undefined}>
        {p.asama === "test" && p.ihtiyac ? <Filtre ihtiyac={p.ihtiyac}>{govde}</Filtre> : govde}
      </div>
      {yer.bakis && <span aria-hidden data-test="izle-bakis" className="pointer-events-none absolute size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-primary bg-primary-soft ring-2 ring-bg" style={{ left: yer.bakis.x, top: yer.bakis.y }} />}
      {tikGorunur && yer.tik && <span aria-hidden data-test="izle-tik" className="pointer-events-none absolute size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-warn" style={{ left: yer.tik.x, top: yer.tik.y }} />}
    </div>
  );
}

/**
 * Gizli ihtiyacı öğretmen seçer ya da kuraya bırakır. Projektörde açık olduğu için değer çubukta yazmaz (yalnız "kura" / "elle");
 * pencere seçimi gösterir. Konu gibi, bir takım yöntem seçince ya da teslim gelince kilitlenir. Değişince takımlara duyurulur (başlangıç ekranındaki takım alır).
 */
function IhtiyacSecimi({ oda, kilitli, sec }: { oda: Oda; kilitli: boolean; sec: (i: Ihtiyac, elle: boolean) => void }) {
  const pencere = useRef<HTMLDialogElement>(null);
  const kapat = () => pencere.current?.close();
  return (
    <>
      <button type="button" className="dgm" disabled={kilitli} onClick={() => pencere.current?.showModal()} data-test="ihtiyac-dugme">
        <EyeOff aria-hidden />Gizli ihtiyaç: {oda.elle ? "elle seçildi" : "kura"}
      </button>
      <dialog ref={pencere} aria-labelledby="ihtiyac-baslik" className="kart m-auto w-[min(34rem,92vw)] rounded-[14px] p-5 text-text backdrop:bg-black/60">
        <div className="flex items-start gap-3">
          <h2 id="ihtiyac-baslik" className="flex-1 text-[1.2rem] font-bold s18">Gizli ihtiyaç</h2>
          <button type="button" className="dgm dgm-ikon" aria-label="Kapat" onClick={kapat}><X aria-hidden /></button>
        </div>
        <p className="mt-1 font-medium text-warn s18">Projektör açıksa takımlar bu pencereyi görür: seçerken yansıtmayı kapat.</p>
        <p className="mt-1 text-muted s18">Test eden bunu ekran filtresiyle yaşar; takımlar Karşılaştır'da öğrenir. Takım yöntem seçince değişmez.</p>
        <div className="mt-4 grid gap-2">
          <button type="button" className="dgm justify-start" aria-pressed={!oda.elle} onClick={() => { sec(kura(Math.random()), false); kapat(); }}><Dices aria-hidden />Kura çek (benim de bilmediğim)</button>
          {Object.entries(IHTIYACLAR).map(([k, v]) => (
            <button key={k} type="button" className={`dgm justify-start ${oda.elle && oda.ihtiyac === k ? "!border-primary-ink !bg-primary-soft" : ""}`} aria-pressed={!!oda.elle && oda.ihtiyac === k}
              onClick={() => { sec(k as Ihtiyac, true); kapat(); }}>{v.ad}</button>
          ))}
        </div>
      </dialog>
    </>
  );
}

/** 3a'daki karşılaştırma tablosu, bütün takımlarla; gizli ihtiyaç burada açıklanır */
function Karsilastir({ oda }: { oda: Oda }) {
  const ihtiyac = IHTIYACLAR[oda.ihtiyac];
  const takimlar = oda.teslimler.map((t) => t.takim);
  const adlar = takimAdlari(takimlar);
  const [filtre, setFiltre] = useState<Gosterim | null>(null);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-3 pb-3 min-[900px]:grid min-[900px]:grid-cols-[minmax(20rem,1fr)_auto] min-[900px]:grid-rows-[auto_max-content_minmax(18rem,1fr)] min-[900px]:*:col-span-full">
      <div className="px-1 min-[900px]:!col-[1]">
        <h3 className="text-[1.15rem] font-bold s18">Gizli ihtiyaç: {ihtiyac.ad}</h3>
        <p className="s18"><span className="text-muted">Çözen seçim: </span>{ihtiyac.cozum}.</p>
      </div>
      <div className="kart shrink-0 overflow-x-auto">
        <KarsilastirmaTablosu takimlar={takimlar} ihtiyac={oda.ihtiyac} ihtiyaclar={oda.teslimler.map((t) => t.ihtiyac)} />
      </div>
      <FiltreSec secili={filtre} sec={setFiltre} />
      <div className="grid flex-1 gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))" }}>
        {takimlar.map((t, i) => (
          <figure key={oda.teslimler[i]!.anahtar} className="kart flex min-h-0 min-w-0 flex-col overflow-hidden">
            <figcaption className="border-b border-line px-3 py-1.5 font-semibold s18">{adlar[i]}: teslim edilen site</figcaption>
            <div inert data-onizleme className="h-80 [zoom:.6] max-[899px]:h-[32rem] min-[900px]:h-auto min-[900px]:min-h-0 min-[900px]:flex-1"><Filtre ihtiyac={filtre}><ModulerSite secim={t.secim} /></Filtre></div>
          </figure>
        ))}
      </div>
    </div>
  );
}
