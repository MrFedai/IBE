import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";
import { useLab } from "../olcum/baglam";
import { BOYUTLAR, BOYUT_ADI, TASARIMLAR, TASARIM_ADI, sonlandi, type Boyut, type BoyutYaniti, type Kayit, type TasarimId } from "../olcum/durum";
import { Sembol } from "../ortak/Sembol";

type Taslak = Record<Boyut, { yontem: TasarimId | null; gerekce: string }>;
const bosTaslak = (): Taslak => ({ kucuk: { yontem: null, gerekce: "" }, orta: { yontem: null, gerekce: "" }, buyuk: { yontem: null, gerekce: "" } });

/** Etkinlik 1'in kapanış sorusu. Üç görev bitince sorulur; görüş olduğu için doğru / yanlış gösterilmez. */
export function BoyutSorusu({ secili, kayitlar }: { secili: Kayit | null; kayitlar: Kayit[] }) {
  const { d } = useLab();
  const git = useNavigate();
  const [duzenle, setDuzenle] = useState(false);
  const simdiki = secili !== null && secili.no === d.katilimciNo;
  const bitti = TASARIMLAR.every((t) => sonlandi(d.olcumler[t]));

  return (
    <section aria-labelledby="boyut-baslik" className="kart shrink-0 p-4" data-test="boyut-sorusu">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="boyut-baslik" className="text-[1.05rem] font-semibold s18">Küçük, orta ve büyük projede hangi yöntem daha uygun?</h3>
        {simdiki && secili.boyut && !duzenle && (
          <div className="flex flex-wrap gap-2">
            <button type="button" className="dgm" onClick={() => setDuzenle(true)}>Yanıtı değiştir</button>
            <button type="button" className="dgm" onClick={() => git("/pusula")}>Sıradaki: Etkinlik 2<ArrowRight aria-hidden /></button>
          </div>
        )}
      </div>
      {!secili ? (
        <Dagilim kayitlar={kayitlar} />
      ) : simdiki && bitti && (!secili.boyut || duzenle) ? (
        <Form ilk={secili.boyut ?? bosTaslak()} bitti={() => setDuzenle(false)} />
      ) : secili.boyut ? (
        <dl className="mt-2 grid gap-x-6 gap-y-3 min-[900px]:grid-cols-3">
          {BOYUTLAR.map((b) => {
            const { yontem, gerekce } = secili.boyut![b];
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
        <p className="mt-1 text-muted">{simdiki ? "Üç görev de bitince burada yanıtlayabilirsin." : "Bu katılımcı yanıtlamadı."}</p>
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
      <p className="text-[0.85rem] text-muted">Üçünü de kullandın; kendi görüşünü seç. Doğru ya da yanlış yanıt yok.</p>
      <div className="mt-3 grid gap-x-6 gap-y-4 min-[900px]:grid-cols-3">
        {BOYUTLAR.map((b) => (
          <fieldset key={b} className="min-w-0">
            <legend className="mb-1.5 font-medium s18">{BOYUT_ADI[b]}</legend>
            <div className="grid grid-cols-3 gap-1.5 sunum:grid-cols-[repeat(auto-fit,minmax(6rem,1fr))]">
              {TASARIMLAR.map((y) => (
                <label key={y} className={`dgm relative min-w-0 !px-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary-ink ${t[b].yontem === y ? "!border-primary-ink !bg-primary-soft font-semibold" : ""}`}>
                  <input type="radio" name={`boyut-${b}`} checked={t[b].yontem === y} onChange={() => { yaz(b, { yontem: y }); setEksik(false); }} className="absolute inset-0 size-full cursor-pointer opacity-0" />
                  <Sembol id={y} className="!size-5" />{TASARIM_ADI[y]}
                </label>
              ))}
            </div>
            <label className="mt-2 block text-[0.85rem] text-muted">
              Neden? (isteğe bağlı)
              <input type="text" maxLength={200} autoComplete="off" value={t[b].gerekce} onChange={(e) => yaz(b, { gerekce: e.target.value })} className="mt-1 block min-h-9 w-full rounded-[8px] border border-line2 bg-bg px-3 text-[0.95rem] text-text s18" />
            </label>
          </fieldset>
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
