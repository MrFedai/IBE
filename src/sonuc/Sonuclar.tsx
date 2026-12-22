import { useState } from "react";
import { UserPlus } from "lucide-react";
import { GozSonuclari } from "../goz/GozSonuclari";
import { kisininKayitlariniSil, useKayitlar, useTiklamalar } from "../goz/kayit";
import { cikisYap, gorunenAd, kisiyiUnut, useKatilimci, useKatilimcilar, type Katilimci } from "../katilim/kimlik";
import { pusulaSil, usePusulaKayitlari, type PusulaKaydi } from "../katilim/pusulaKayit";
import { kisininTeslimleriniSil, useTeslimler } from "../kur/gecmis";
import { gorevDurumu } from "../kur/Karsilastirma";
import { YONTEMLER } from "../kur/oyun";
import { KONULAR } from "../kur/secenekler";
import { SilDugmesi } from "../ortak/SilDugmesi";
import { useLab } from "../olcum/baglam";
import { ORNEK_ADI, TASARIMLAR, TASARIM_ADI, ozetle, sonlandi, sureYaz, type Kayit, type Olcum, type Ozet, type TasarimId } from "../olcum/durum";
import { Sembol, yontemRengi } from "../ortak/Sembol";
import { BoyutSorusu } from "./BoyutSorusu";
import { AdimGrafigi, CubukGrafik } from "./Grafikler";

const sayi = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 1 });
const yuzde = (n: number) => `%${Math.round(n * 100)}`;

type SayiAlani = { [K in keyof Ozet]: Ozet[K] extends number | null ? K : never }[keyof Ozet];
/** `boyut`: Hafta 12 kullanılabilirlik ölçütü (etkinlik, verimlilik, memnuniyet); `tanim`: README "Ölçümler" */
const OLCUTLER: { alan: SayiAlani; ad: string; yon: string; yaz: (n: number) => string; enCok?: number; boyut: string; tanim: string }[] = [
  { alan: "sure", ad: "Görev süresi", yon: "kısa iyi", yaz: sureYaz, boyut: "Verimlilik", tanim: "Başlatmadan siparişin tamamlanmasına; duraklatmalar sayılmaz." },
  { alan: "yanlisTiklama", ad: "Yanlış tıklama", yon: "az iyi", yaz: sayi, boyut: "Verimlilik", tanim: "Tıklanamayan yere ya da göreve götürmeyen öğeye tıklama; üç sitede aynı kural." },
  { alan: "hata", ad: "Hata sayısı", yon: "az iyi", yaz: sayi, boyut: "Etkinlik", tanim: "Ekranda beliren her hata iletisi, nedeniyle birlikte." },
  { alan: "memnuniyet", ad: "Memnuniyet", yon: "5 üzerinden", yaz: sayi, enCok: 5, boyut: "Memnuniyet", tanim: "Görev sonunda verilen 1–5 puan." },
  { alan: "tamamlamaOrani", ad: "Görev tamamlama", yon: "yüksek iyi", yaz: yuzde, enCok: 1, boyut: "Etkinlik", tanim: "Tamamlayan / deneyen; bırakılan görev de deneme sayılır." },
  { alan: "geriBildirim", ad: "Geri bildirim", yon: "katılım ölçüsü", yaz: sayi, boyut: "Katılım", tanim: "Şelale'de talep, Spiral'de prototip görüşü, Çevik'te geri bildirim." },
];

const dolu = (k: Kayit) => TASARIMLAR.some((t) => sonlandi(k.olcumler[t])) || !!k.boyut;

export function Sonuclar() {
  const { d, gonder } = useLab();
  const ben = useKatilimci();
  const dizin = useKatilimcilar();
  const kayitlar = [...d.gecmis, { no: d.katilimciNo, kimlik: d.kimlik, olcumler: d.olcumler, boyut: d.boyut }];
  // Seçim: "hepsi", "k:<kimlik>" (girişli katılımcı) ya da "n:<no>" (kimliksiz eski kayıt)
  const pusula = usePusulaKayitlari();
  const bakislar = useKayitlar();
  const tiklamalar = useTiklamalar();
  const teslimler = useTeslimler();
  const [secim, setSecim] = useState<string>(() => {
    if (!ben) return `n:${d.katilimciNo}`;
    // Kaydı olanlar; girişli kişinin kaydı yok, başkasının varsa boş sayfa yerine herkes açılır
    const sahipler = [
      ...kayitlar.filter(dolu).map((k) => k.kimlik?.id),
      ...Object.keys(pusula).filter((id) => pusula[id]!.sonuclar.length),
      ...[...bakislar, ...tiklamalar].map((k) => k.katilimci),
      ...teslimler.map((k) => k.kimlik?.id),
    ];
    return sahipler.length && !sahipler.includes(ben.id) ? "hepsi" : `k:${ben.id}`;
  });
  const kisiId = secim.startsWith("k:") ? secim.slice(2) : null;
  const kisiKayitlari = kisiId ? kayitlar.filter((k) => k.kimlik?.id === kisiId) : secim.startsWith("n:") ? kayitlar.filter((k) => `n:${k.no}` === secim) : kayitlar;
  const secili = secim === "hepsi" ? undefined : kisiKayitlari[kisiKayitlari.length - 1];
  const kapsam = secim === "hepsi" ? kayitlar : kisiKayitlari;
  const kisi = kisiId ? dizin.find((k) => k.id === kisiId) ?? null : null;
  const kimliksiz = kayitlar.filter((k) => !k.kimlik && dolu(k));
  const kisiSil = (id: string) => { gonder({ tip: "kisiSil", id }); pusulaSil(id); kisininKayitlariniSil(id); kisininTeslimleriniSil(id); kisiyiUnut(id); setSecim("hepsi"); };

  const olcumler = (t: TasarimId): Olcum[] => kapsam.map((k) => k.olcumler[t]);
  const ozet = Object.fromEntries(TASARIMLAR.map((t) => [t, ozetle(olcumler(t))])) as Record<TasarimId, Ozet>;
  /** Değeri olmayan hücre: denenip hiç bitmeyen görevin süresi ölçüldü ama "Tamamlanmadı"; grafik ve tablo aynı yazar */
  const bosYazi = (alan: keyof Ozet, t: TasarimId) => (alan === "sure" && ozet[t].deneyen > 0 ? "Tamamlanmadı" : "Ölçülmedi");
  const olculen = TASARIMLAR.filter((t) => ozet[t].deneyen > 0).length;
  const simdikiOlculdu = TASARIMLAR.some((t) => sonlandi(d.olcumler[t]));

  return (
    <main className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <h2 className="sayfa-baslik text-[2rem]">Kullanılabilirlik sonuçları</h2>
          <p className="text-[0.85rem] text-muted">
            {olculen === 0 ? "Henüz ölçüm yok. Bir görevi bitirince değerler burada görünür." : olculen < 3 ? `${olculen}/3 tasarım ölçüldü. Yalnız gerçek ölçümler gösterilir, boşluklar doldurulmaz.` : "Bütün değerler bu cihazda yapılan gerçek ölçümlerdir."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-[0.85rem] s18">
            Göster
            <select className="dgm" value={secim} onChange={(e) => setSecim(e.target.value)} data-test="kisi-secimi">
              {dizin.map((k) => <option key={k.id} value={`k:${k.id}`}>{gorunenAd(k, dizin)}{k.id === ben?.id ? " (sen)" : ""}</option>)}
              {kimliksiz.map((k) => <option key={k.no} value={`n:${k.no}`}>Katılımcı {k.no} (adsız, eski kayıt)</option>)}
              {!dizin.length && !kimliksiz.length && <option value={`n:${d.katilimciNo}`}>Katılımcı {d.katilimciNo}</option>}
              <option value="hepsi">Bütün katılımcılar, ortalama</option>
            </select>
          </label>
          {kisi && <SilDugmesi key={kisi.id} ad="Bu kişiyi sil" baslik={`${gorunenAd(kisi, dizin)} silinsin mi?`} aciklama="Bu cihazdan silinir, geri getirilemez: adı, Pusula yanıtları, Yöntemi sen uygula teslimleri, proje boyutu yanıtı, bakış kayıtları ve örnek site ölçümleri." sil={() => kisiSil(kisi.id)} />}
          {ben && simdikiOlculdu && (
            <button type="button" className="dgm" onClick={() => cikisYap("/tasarimlar")}><UserPlus aria-hidden />Yeni katılımcı</button>
          )}
        </div>
      </div>

      <KatilimciOzeti kisi={kisi} hepsi={secim === "hepsi"} olculen={olculen} dizin={dizin} />

      <h3 className="px-1 text-[1.1rem] font-bold s18">{ORNEK_ADI}</h3>

      <div className="grid flex-1 gap-3 min-[1200px]:grid-cols-[1.5fr_1fr] sunum:grid-cols-1">
        <div className="flex min-w-0 flex-col gap-3">
          {olculen === 0 ? <BosSonuc /> : <>
          <div className="grid flex-1 gap-3 min-[600px]:grid-cols-2 [@media(min-width:900px)_and_(max-height:950px)]:grid-cols-3 sunum:grid-cols-2">
            {OLCUTLER.map((m) => (
              <CubukGrafik key={m.alan} baslik={m.ad} yon={m.yon} yaz={m.yaz} enCok={m.enCok} bos={(t) => bosYazi(m.alan, t)} degerler={{ selale: ozet.selale[m.alan], spiral: ozet.spiral[m.alan], cevik: ozet.cevik[m.alan] }} />
            ))}
          </div>
          <div className="kart overflow-x-auto">
            <table className="w-full text-[0.9rem] [&_td]:px-4 [&_td]:py-2 [&_th]:px-4 [&_th]:py-2 [&_th]:text-left" data-test="sonuc-tablosu">
              <thead>
                <tr className="border-b border-line">
                  <th className="font-medium text-muted">Ölçüt</th>
                  {TASARIMLAR.map((t) => <th key={t} style={yontemRengi(t)} className="yontem-zemin"><span className="flex items-center gap-2 font-semibold s18"><Sembol id={t} className="size-5" />{TASARIM_ADI[t]}</span></th>)}
                </tr>
              </thead>
              <tbody className="[&_tr+tr]:border-t [&_tr+tr]:border-line">
                {OLCUTLER.map((m) => (
                  <tr key={m.alan}>
                    <th scope="row" className="font-normal">{m.ad}</th>
                    {TASARIMLAR.map((t) => {
                      const v = ozet[t][m.alan];
                      return <td key={t} className={v === null ? "text-muted s18" : "tabular-nums font-semibold s18"}>{v === null ? bosYazi(m.alan, t) : `${m.yaz(v)}${m.alan === "memnuniyet" ? " / 5" : ""}`}</td>;
                    })}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="font-normal">Görev başarısı</th>
                  {TASARIMLAR.map((t) => <td key={t} className={`s18 ${ozet[t].deneyen ? "" : "text-muted"}`}>{ozet[t].deneyen === 0 ? "Ölçülmedi" : `${ozet[t].deneyen} denemede ${ozet[t].tamamlayan} tamam, ${sayi(ozet[t].adim ?? 0)}/6 adım`}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
          </>}
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          {olculen > 0 && secili && <AdimGrafigi olcumler={secili.olcumler} />}
          {olculen > 0 && <Takilmalar olcumler={olcumler} />}
          <section className="kart p-3 text-[0.83rem] s12">
            <h3 className="font-semibold s18">Sonuçları okurken</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted">
              <li>Yanlış tıklama: tıklanamayan yere ya da göreve götürmeyen öğeye tıklama. Kural üç sitede aynı.</li>
              <li>Süre, duraklatmaları saymaz; yarım kalan görev ortalamaya girmez.</li>
              <li>Spiral'in süresine üç değerlendirme kapısı da girer: fark yalnız arayüzden değil, sürecin yükünden de gelir.</li>
              <li>Aynı görev üç kez yapıldığı için öğrenme etkisi var. Önerilen sıra bu yüzden katılımcıya göre değişir.</li>
              <li>Az sayıda katılımcı eğilim gösterir, kanıt sayılmaz. Arayüzler de yöntemin tipik sonucunu canlandırır; aynı yöntemle daha iyisi de daha kötüsü de çıkabilir.</li>
            </ul>
          </section>
        </div>
      </div>

      <PusulaSonuclari kisi={kisiId} hepsi={secim === "hepsi"} />
      <TeslimGecmisi kisi={kisiId} hepsi={secim === "hepsi"} />
      <BoyutSorusu secili={secili ?? null} kayitlar={kapsam} />
      <GozSonuclari key={secim} katilimci={secim === "hepsi" ? undefined : kisiId} />
    </main>
  );
}

/** Hiç ölçüm yokken 6 ölçüt × 3 tasarım "Ölçülmedi" yerine: grafiklerin yerinde her ölçütün ne olduğu yazar, değer uydurulmaz */
function BosSonuc() {
  return (
    <div className="flex flex-1 flex-col gap-3" data-test="sonuc-bos">
      <p className="px-1 text-[0.9rem] text-muted s18">Bir görev bitince her kutuda üç tasarımın değeri yan yana çizilir. Ölçülmeyen değer uydurulmaz.</p>
      <ul aria-label="Ölçülecekler" className="grid flex-1 gap-3 min-[600px]:grid-cols-2 [@media(min-width:900px)_and_(max-height:950px)]:grid-cols-3 sunum:grid-cols-2">
        {OLCUTLER.map((m) => (
          <li key={m.alan} className="kart flex min-w-0 flex-col gap-2 p-3">
            <p className="flex items-baseline justify-between gap-2">
              <span className="font-semibold s18">{m.ad}</span>
              <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[0.75rem] font-medium text-primary-ink s12">{m.boyut}</span>
            </p>
            <p className="text-[0.85rem] s18">{m.tanim}</p>
            <p className="mt-auto text-[0.75rem] text-muted s12">{m.yon}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Hata nedenlerinin en sık görülenleri, tasarım başına */
function Takilmalar({ olcumler }: { olcumler: (t: TasarimId) => Olcum[] }) {
  return (
    <section className="kart flex-1 p-3">
      <h3 className="font-semibold s18">Nerede takılındı?</h3>
      <div className="mt-2 space-y-3">
        {TASARIMLAR.map((t) => {
          const denenen = olcumler(t).filter(sonlandi);
          const say = new Map<string, number>();
          denenen.flatMap((o) => o.hatalar).forEach((h) => say.set(h, (say.get(h) ?? 0) + 1));
          const liste = [...say].sort((a, b) => b[1] - a[1]).slice(0, 4);
          return (
            <div key={t}>
              <p className="flex items-center gap-2 text-[0.88rem] font-medium s18"><Sembol id={t} className="size-4" />{TASARIM_ADI[t]}</p>
              {liste.length === 0 ? (
                <p className="text-[0.83rem] text-muted s12">{denenen.length ? "Hata iletisi görülmedi." : "Ölçülmedi."}</p>
              ) : (
                <ul className="text-[0.83rem] s12">
                  {liste.map(([h, n]) => <li key={h} className="flex justify-between gap-3"><span>{h}</span><span className="shrink-0 tabular-nums text-muted">{n} kez</span></li>)}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Seçili kişinin iki etkinliği ve örnek siteleri tek bakışta; yalnız ölçülen yazılır. */
function KatilimciOzeti({ kisi, hepsi, olculen, dizin }: { kisi: Katilimci | null; hepsi: boolean; olculen: number; dizin: Katilimci[] }) {
  const pusula = usePusulaKayitlari();
  const goz = useKayitlar();
  const teslimler = useTeslimler();
  if (hepsi) {
    const pusulaKisi = Object.keys(pusula).filter((id) => pusula[id]!.sonuclar.length).length;
    const gozKisi = new Set(goz.map((k) => k.katilimci ?? k.id)).size;
    return (
      <section className="kart grid gap-3 p-4 min-[700px]:grid-cols-4" data-test="katilimci-ozeti" aria-label="Bütün katılımcılar">
        <Kutu baslik="Katılımcı" deger={String(dizin.length)} alt="bu cihazda giriş yapan" />
        <Kutu baslik="Etkinlik 1" deger={pusulaKisi ? String(pusulaKisi) : "Ölçülmedi"} alt="kişi Pusula'da kategori bitirdi" />
        <Kutu baslik="Etkinlik 2" deger={teslimler.length || goz.length ? `${teslimler.length} teslim` : "Ölçülmedi"} alt={goz.length ? `${gozKisi} kişinin bakışı ölçüldü` : "bakış ölçülmedi"} />
        <Kutu baslik="Örnek siteler" deger={olculen ? `${olculen}/3` : "Ölçülmedi"} alt="tasarım en az bir kez ölçüldü" />
      </section>
    );
  }
  if (!kisi) return null;
  const p = pusula[kisi.id];
  const g = goz.filter((k) => k.katilimci === kisi.id);
  const teslim = teslimler.filter((k) => k.kimlik?.id === kisi.id).length;
  const bakis = g.reduce((t, k) => t + (k.bakisMs ?? 0), 0);
  return (
    <section className="kart grid gap-3 p-4 min-[700px]:grid-cols-[1.2fr_1fr_1fr_1fr]" data-test="katilimci-ozeti" aria-label={`${gorunenAd(kisi, dizin)}: özet`}>
      <div>
        <h3 className="text-[1.2rem] font-bold s18">{gorunenAd(kisi, dizin)}</h3>
        <p className="text-[0.85rem] text-muted">Giriş: {new Date(kisi.giris).toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" })}{kisi.oda ? `, oturum ${kisi.oda.slice(0, 5)}-${kisi.oda.slice(5)}` : ""}</p>
      </div>
      <Kutu baslik="Etkinlik 1" deger={p?.sonuclar.length ? `${p.sonuclar.length}/16` : "Ölçülmedi"} alt="Pusula kategorisi bitti" />
      <Kutu baslik="Etkinlik 2" deger={teslim || g.length ? `${teslim} teslim` : "Ölçülmedi"} alt={g.length ? `${g.length} bakış kaydı, izlenen süre ${g.some((k) => typeof k.bakisMs === "number") ? sureYaz(bakis) : "ölçülmedi"}` : "bakış ölçülmedi"} />
      <Kutu baslik="Örnek siteler" deger={olculen ? `${olculen}/3` : "Ölçülmedi"} alt="tasarım ölçüldü" />
    </section>
  );
}

function Kutu({ baslik, deger, alt }: { baslik: string; deger: string; alt: string }) {
  return (
    <div className="rounded-[10px] bg-surface2 p-3">
      <p className="etiket text-muted">{baslik}</p>
      <p className={`text-[1.5rem] font-bold leading-tight tabular-nums s18 ${deger === "Ölçülmedi" ? "text-muted" : ""}`}>{deger}</p>
      <p className="text-[0.8rem] text-muted s12">{alt}</p>
    </div>
  );
}

/** Etkinlik 1: kişinin bitirdiği kategoriler ve eşleştiği site; herkes seçiliyse kategori başına dağılım. */
function PusulaSonuclari({ kisi, hepsi }: { kisi: string | null; hepsi: boolean }) {
  const kayitlar = usePusulaKayitlari();
  const liste: PusulaKaydi[] = hepsi ? Object.values(kayitlar) : kisi && kayitlar[kisi] ? [kayitlar[kisi]!] : [];
  const sonuclar = liste.flatMap((k) => k.sonuclar);
  const kategoriler = new Map<string, Map<string, number>>();
  for (const s of sonuclar) {
    const m = kategoriler.get(s.kategori) ?? new Map<string, number>();
    m.set(s.site, (m.get(s.site) ?? 0) + 1);
    kategoriler.set(s.kategori, m);
  }
  return (
    <section aria-labelledby="pusula-baslik" className="kart shrink-0 p-4" data-test="pusula-sonuclari">
      <h3 id="pusula-baslik" className="text-[1.1rem] font-bold s18">Etkinlik 1: Tasarım Pusulası</h3>
      {!sonuclar.length ? (
        <p className="text-muted">Ölçülmedi. {hepsi ? "Pusula'da kategori bitiren olmadı." : kisi ? "Bu kişi Pusula'da henüz kategori bitirmedi." : "Adsız eski kayıtlarda Pusula yanıtı yok."}</p>
      ) : (
        <table className="mt-2 w-full text-[0.9rem] [&_td]:py-1.5 [&_th]:py-1.5 [&_th]:text-left">
          <thead><tr className="border-b border-line"><th className="font-medium text-muted">Kategori</th><th className="font-medium text-muted">{hepsi ? "Eşleşen siteler (kişi sayısı)" : "Eşleşen site"}</th></tr></thead>
          <tbody className="[&_tr+tr]:border-t [&_tr+tr]:border-line">
            {[...kategoriler].map(([kat, siteler]) => (
              <tr key={kat}>
                <th scope="row" className="pr-4 font-normal">{kat}</th>
                <td className="font-semibold s18">{[...siteler].sort((a, b) => b[1] - a[1]).map(([site, n]) => (hepsi ? `${site} (${n})` : site)).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

/** Etkinlik 2: bu cihazdaki teslimler, yeniden eskiye. Gizli ihtiyacın adı yazmaz: takım onu karşılaştırmada öğrenir. */
function TeslimGecmisi({ kisi, hepsi }: { kisi: string | null; hepsi: boolean }) {
  const liste = useTeslimler().filter((k) => hepsi || (kisi !== null && k.kimlik?.id === kisi)).reverse();
  return (
    <section aria-labelledby="teslim-baslik" className="kart shrink-0 p-4" data-test="teslim-gecmisi">
      <h3 id="teslim-baslik" className="text-[1.1rem] font-bold s18">Etkinlik 2: Yöntemi sen uygula</h3>
      {!liste.length ? (
        <p className="text-muted">Ölçülmedi. {hepsi ? "Bu cihazda teslim eden takım yok." : kisi ? "Bu kişi girişliyken teslim eden takım olmadı." : "Adsız eski kayıtlarda teslim yok."}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="mt-2 w-full text-[0.9rem] [&_td]:py-1.5 [&_td]:pr-4 [&_th]:py-1.5 [&_th]:pr-4 [&_th]:text-left">
            <thead>
              <tr className="border-b border-line">
                {["Tarih", ...(hepsi ? ["Kişi"] : []), "Konu", "Yöntem", "Test sayısı", "Teslim süresi", "Yanlış tıklama", "İhtiyaç karşılandı"].map((b) => <th key={b} scope="col" className="font-medium text-muted">{b}</th>)}
              </tr>
            </thead>
            <tbody className="[&_tr+tr]:border-t [&_tr+tr]:border-line">
              {liste.map((k, i) => {
                const son = k.testler.at(-1)!;
                return (
                  <tr key={liste.length - i} className="align-top">
                    <th scope="row" className="whitespace-nowrap font-normal tabular-nums">{k.zaman === null ? "Bilinmiyor" : new Date(k.zaman).toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" })}</th>
                    {hepsi && <td>{k.kimlik?.ad ?? "Adsız"}</td>}
                    <td className="whitespace-nowrap">{KONULAR[k.konu].ad}</td>
                    <td className="font-semibold s18"><span className="flex items-center gap-1.5"><Sembol id={k.yontem} className="size-5 shrink-0" />{YONTEMLER[k.yontem].ad}</span></td>
                    <td className="tabular-nums">{k.testler.length}</td>
                    <td className="tabular-nums">{son.sureMs === null ? <span className="text-muted">Ölçülmedi</span> : sureYaz(son.sureMs)}{!son.bitti && <span className="block text-[0.8rem] text-muted s12">{gorevDurumu(son)}</span>}</td>
                    <td className="tabular-nums">{son.yanlis ?? <span className="text-muted">Ölçülmedi</span>}</td>
                    <td className={`font-semibold s18 ${k.karsilanan ? "text-pos" : "text-neg"}`}>{k.karsilanan ?? "Karşılanmadı"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
