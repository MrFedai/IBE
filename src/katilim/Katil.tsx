import { useEffect, useState, type FormEvent } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router";
import { LogIn, UserRound } from "lucide-react";
import { useCanli } from "../canli/Baglan";
import { KOD_UZUNLUGU, kodCoz, kodYaz } from "../canli/paket";
import { adHatasi, girisYap, odaDegistir, tamAd, useKatilimci } from "./kimlik";

/** QR'nin açtığı adres: `#/katil?oda=KOD`. Kod sorguda gelir, sayfa yenilense de kaybolmaz. */
export const katilBaglantisi = (kod: string) => `${location.origin}${location.pathname}#/katil?oda=${kod}`;

/** Katılımın ilk ve tek ekranı. Ad ve soyad bir kez sorulur; sonra her etkinlik aynı kimliği kullanır. */
export function Katil() {
  const [sorgu] = useSearchParams();
  const git = useNavigate();
  const ben = useKatilimci();
  const canli = useCanli();
  const gelenKod = kodCoz(sorgu.get("oda") ?? "");
  const geri = guvenliGeri(sorgu.get("geri"));
  const [ad, setAd] = useState(ben?.ad ?? "");
  const [soyad, setSoyad] = useState(ben?.soyad ?? "");
  const [kod, setKod] = useState(gelenKod ? kodYaz(gelenKod) : "");
  const [hata, setHata] = useState<Record<string, string>>({});

  // Zaten girişli: aynı oturuma dönen (QR'yi yeniden okutan) ad sorulmadan geçer. Başka oturumun kodu yeni kimlik ister.
  const gecer = !!ben && (!gelenKod || ben.oda === gelenKod || ben.oda === null);
  useEffect(() => {
    if (!gecer || !gelenKod) return;
    odaDegistir(gelenKod);
    if (canli && canli.kod !== gelenKod) canli.baglan(gelenKod);
  }, [gecer, gelenKod, canli]);
  if (gecer) return <Navigate to={geri ?? "/sunum"} replace />;

  const gonder = (e: FormEvent) => {
    e.preventDefault();
    const h: Record<string, string> = {};
    const a = adHatasi(ad, "Ad"), s = adHatasi(soyad, "Soyad");
    if (a) h.ad = a;
    if (s) h.soyad = s;
    const oda = kod.trim() ? kodCoz(kod) : null;
    if (kod.trim() && !oda) h.kod = `Katılım kodu ${KOD_UZUNLUGU} harf ve rakamdır (ör. ABCDE-FGHJK); projektör ekranında yazar. Kodun yoksa boş bırak.`;
    setHata(h);
    if (Object.keys(h).length) { document.getElementById(`katil-${Object.keys(h)[0]}`)?.focus(); return; }
    girisYap(ad, soyad, oda);
    if (oda && canli) canli.baglan(oda);
    git(geri ?? "/sunum", { replace: true });
  };

  return (
    <main className="grid flex-1 place-items-center overflow-y-auto p-4">
      <form onSubmit={gonder} noValidate className="kart w-[min(32rem,100%)] p-5 min-[900px]:p-7" aria-labelledby="katil-baslik">
        <UserRound aria-hidden className="size-10 text-primary-ink" />
        <h2 id="katil-baslik" className="mt-2 text-[1.5rem] font-bold leading-tight">Derse katıl</h2>
        <p className="mt-1 text-muted">
          {ben ? <>Bu cihazda <b className="text-text">{tamAd(ben)}</b> girişli; bu yeni bir oturumun kodu. Adını onayla, sonuçların bu oturumda ayrı tutulsun.</>
            : <>Adını ve soyadını bir kez yaz. Sunum ve üç etkinlik bu adla açılır; tekrar sorulmaz. Şifre yok.</>}
        </p>
        <div className="mt-4 grid gap-3 min-[600px]:grid-cols-2">
          <Alan id="katil-ad" etiket="Ad" deger={ad} degis={setAd} hata={hata.ad} otomatik="given-name" />
          <Alan id="katil-soyad" etiket="Soyad" deger={soyad} degis={setSoyad} hata={hata.soyad} otomatik="family-name" />
        </div>
        <div className="mt-3">
          <Alan id="katil-kod" etiket="Katılım kodu" deger={kod} degis={setKod} hata={hata.kod} otomatik="off" kod
            not={gelenKod ? "QR koddan geldi." : "QR ile geldiysen kendiliğinden dolar. Kodun yoksa boş bırakabilirsin."} />
        </div>
        <button type="submit" className="dgm dgm-ana mt-5 w-full !min-h-12 text-[1.05rem]"><LogIn aria-hidden />Katıl ve sunumu aç</button>
        <p className="mt-3 text-[0.85rem] text-muted">Adın yalnız bu cihazda saklanır; projektöre ve sunucuya gitmez. Üst çubuktaki adına basıp çıkış yapabilirsin.</p>
      </form>
    </main>
  );
}

function Alan({ id, etiket, deger, degis, hata, otomatik, not, kod }: { id: string; etiket: string; deger: string; degis: (v: string) => void; hata?: string; otomatik: string; not?: string; kod?: boolean }) {
  const aciklama = [hata && `${id}-hata`, not && `${id}-not`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label className="block font-semibold s18" htmlFor={id}>{etiket}</label>
      <input id={id} value={deger} onChange={(e) => degis(e.target.value)} autoComplete={otomatik} spellCheck={false} maxLength={kod ? 14 : 40}
        aria-invalid={!!hata} aria-describedby={aciklama} placeholder={kod ? "ABCDE-FGHJK" : undefined} inputMode={kod ? "text" : undefined}
        className={`mt-1 block h-12 w-full rounded-[8px] border bg-bg px-3 text-[1.05rem] ${kod ? "uppercase tracking-widest tabular-nums" : ""} ${hata ? "border-neg" : "border-line2"}`} />
      {hata && <span id={`${id}-hata`} role="alert" className="mt-1 block text-[0.9rem] text-neg">{hata}</span>}
      {not && <span id={`${id}-not`} className="mt-1 block text-[0.85rem] text-muted">{not}</span>}
    </div>
  );
}

/** Yalnız uygulamanın kendi sayfalarına geri dönülür (dış adrese yönlendirme olmaz). */
export function guvenliGeri(g: string | null): string | null {
  return g && /^\/[a-z0-9/._-]*$/i.test(g) && !g.startsWith("//") && !g.startsWith("/katil") ? g : null;
}
