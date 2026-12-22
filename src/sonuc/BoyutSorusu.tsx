import { useState, type FormEvent } from "react";
import { useLab } from "../olcum/baglam";
import { BOYUTLAR, BOYUT_ADI, TASARIMLAR, TASARIM_ADI, type Boyut, type BoyutYaniti, type Kayit, type TasarimId } from "../olcum/durum";
import { Sembol } from "../ortak/Sembol";

type Taslak = Record<Boyut, { yontem: TasarimId | null; gerekce: string }>;
const bosTaslak = (): Taslak => ({ kucuk: { yontem: null, gerekce: "" }, orta: { yontem: null, gerekce: "" }, buyuk: { yontem: null, gerekce: "" } });

/** Etkinlik 2'nin kapanış sorusu; görüş olduğu için doğru / yanlış gösterilmez.
 *  `soru`: karşılaştırma ekranında girişteki kişiye sorulur. Sonuçlar'da (`secili`, `kayitlar`) yalnız gösterilir. */
export function BoyutSorusu({ secili, kayitlar = [], soru = false }: { secili?: Kayit | null; kayitlar?: Kayit[]; soru?: boolean }) {
  const { d } = useLab();
  const [duzenle, setDuzenle] = useState(false);
  const kayit = soru ? { no: d.katilimciNo, kimlik: d.kimlik, olcumler: d.olcumler, boyut: d.boyut } : (secili ?? null);
  const simdiki = kayit !== null && kayit.no === d.katilimciNo;

  return (
    <section aria-labelledby="boyut-baslik" className="kart shrink-0 p-4" data-test="boyut-sorusu">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="boyut-baslik" className="text-[1.05rem] font-semibold s18">{soru ? "" : "Etkinlik 2: "}Küçük, orta ve büyük projede hangi yöntem daha uygun?</h3>
        {soru && kayit?.boyut && !duzenle && <button type="button" className="dgm" onClick={() => setDuzenle(true)}>Yanıtı değiştir</button>}
      </div>
      {!kayit ? (
        <Dagilim kayitlar={kayitlar} />
      ) : soru && (!kayit.boyut || duzenle) ? (
        <Form ilk={kayit.boyut ?? bosTaslak()} bitti={() => setDuzenle(false)} />
      ) : kayit.boyut ? (
        <dl className="mt-2 grid gap-x-6 gap-y-3 min-[900px]:grid-cols-3">
          {BOYUTLAR.map((b) => {
            const { yontem, gerekce } = kayit.boyut![b];
            return (
              <div key={b} className="min-w-0">
                <dt className="text-[0.85rem] text-muted">{BOYUT_ADI[b]}</dt>
                <dd className="flex items-center gap-2 text-[1.1rem] font-semibold s18"><Sembol id={yontem} className="size-6" />{TASARIM_ADI[yontem]}</dd>
                {gerekce && <dd className="break-words text-[0.9rem]">{gerekce}</dd>}
              </div>
            );
          })}
        </dl>
      ) : (
        <p className="mt-1 text-muted">{simdiki ? "Yanıtlanmadı. Yöntemi sen uygula'da takımlar karşılaştırılınca sorulur." : "Bu katılımcı yanıtlamadı."}</p>
      )}
    </section>
  );
}

function Form({ ilk, bitti }: { ilk: Taslak | BoyutYaniti; bitti: () => void }) {
  const { gonder } = useLab();
  const [t, setT] = useState<Taslak>(ilk);
  const [eksik, setEksik] = useState(false);
  const yaz = (b: Boyut, y: Partial<Taslak[Boyut]>) => setT((x) => ({ ...x, [b]: { ...x[b], ...y } }));

  const kaydet = (e: FormEvent) => {
    e.preventDefault();
    if (BOYUTLAR.some((b) => !t[b].yontem)) return setEksik(true);
    const temiz = (b: Boyut) => ({ yontem: t[b].yontem!, gerekce: t[b].gerekce.trim() });
    gonder({ tip: "boyut", yanit: { kucuk: temiz("kucuk"), orta: temiz("orta"), buyuk: temiz("buyuk") } });
    bitti();
  };

  return (
    <form onSubmit={kaydet}>
      <p className="text-[0.85rem] text-muted">Takımların sürecini gördün; kendi görüşünü seç. Doğru ya da yanlış yanıt yok.</p>
      {/* ≥ 1280: kutu tablonun yanında dar durur; her boyut tek satır (ad · yöntemler · neden) */}
      <div className="mt-3 grid gap-x-6 gap-y-4 min-[900px]:grid-cols-3 yanyana:grid-cols-1 yanyana:gap-y-2">
        {BOYUTLAR.map((b) => (
          <div key={b} role="group" aria-labelledby={`boyut-ad-${b}`} className="min-w-0 yanyana:grid yanyana:grid-cols-[6.5rem_minmax(0,3fr)_minmax(0,2fr)] yanyana:items-center yanyana:gap-x-3">
            <p id={`boyut-ad-${b}`} className="mb-1.5 font-medium s18 yanyana:mb-0">{BOYUT_ADI[b]}</p>
            <div className="grid grid-cols-3 gap-1.5 sunum:grid-cols-[repeat(auto-fit,minmax(6rem,1fr))]">
              {TASARIMLAR.map((y) => (
                <label key={y} className={`dgm relative min-w-0 !px-1 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-odak ${t[b].yontem === y ? "!border-primary-ink !bg-primary-soft font-semibold" : ""}`}>
                  <input type="radio" name={`boyut-${b}`} checked={t[b].yontem === y} onChange={() => { yaz(b, { yontem: y }); setEksik(false); }} className="absolute inset-0 size-full cursor-pointer opacity-0" />
                  <Sembol id={y} className="!size-5" />{TASARIM_ADI[y]}
                </label>
              ))}
            </div>
            <label className="mt-2 block text-[0.85rem] text-muted yanyana:mt-0">
              <span className="yanyana:sr-only">Neden? (isteğe bağlı)</span>
              <input type="text" maxLength={200} autoComplete="off" placeholder="Neden? (isteğe bağlı)" value={t[b].gerekce} onChange={(e) => yaz(b, { gerekce: e.target.value })} className="mt-1 block min-h-9 w-full rounded-[8px] border border-line2 bg-bg px-3 text-[0.95rem] text-text s18 placeholder:text-transparent yanyana:mt-0 yanyana:placeholder:text-muted" />
            </label>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="submit" className="dgm dgm-ana">Yanıtı kaydet</button>
        {eksik && <p role="alert" className="font-medium text-neg">Her proje boyutu için bir yöntem seç.</p>}
      </div>
    </form>
  );
}

/** Bütün katılımcılar: boyut başına yöntemi seçen kişi sayısı */
function Dagilim({ kayitlar }: { kayitlar: Kayit[] }) {
  const yanitlar = kayitlar.flatMap((k) => (k.boyut ? [k.boyut] : []));
  if (yanitlar.length === 0) return <p className="mt-1 text-muted">Henüz yanıt yok.</p>;
  return (
    <>
      <p className="text-[0.85rem] text-muted">{yanitlar.length} katılımcı yanıtladı. Sayılar, yöntemi seçen kişi sayısıdır.</p>
      <dl className="mt-2 grid gap-x-6 gap-y-3 min-[900px]:grid-cols-3">
        {BOYUTLAR.map((b) => (
          <div key={b}>
            <dt className="text-[0.85rem] text-muted">{BOYUT_ADI[b]}</dt>
            <dd className="flex flex-wrap gap-x-4">
              {TASARIMLAR.map((t) => <span key={t} className="flex items-center gap-1.5 s18"><Sembol id={t} className="size-5" />{TASARIM_ADI[t]} <b className="tabular-nums">{yanitlar.filter((y) => y[b].yontem === t).length}</b></span>)}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
