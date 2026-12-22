import { createContext, useContext, useEffect, useMemo, useRef, useState, type Dispatch, type FormEvent } from "react";
import { Link } from "react-router";
import { Cast, LogOut, Projector } from "lucide-react";
import type { KurDurum, KurEylem } from "../kur/durum";
import { aktarimKur } from "./aktarim";
import { KOD_UZUNLUGU, kodCoz, kodYaz, takimKimligi, type Gorunum, type OdaPaketi } from "./paket";
import { Yayinci } from "./yayin";
import { etkinKatilimci, odaDegistir, useKatilimci } from "../katilim/kimlik";

/** Takım cihazının yansıtması. Aktarım yoksa (anahtar tanımsız) bağlamın değeri null: hiçbir canlı öğe görünmez. */
export interface Canli {
  durum: "kapali" | "bagli" | "kopuk";
  kod: string | null;
  /** İzleyicinin önerdiği konu ve duyurduğu gizli ihtiyaç */
  oda: OdaPaketi | null;
  /** Bu sekmede Ayrıl'a basıldı: katılımdaki kodla kendiliğinden bağlanılmaz */
  ayrildi: boolean;
  baglan(kod: string): void;
  ayril(): void;
  gorunum(g: Gorunum): void;
  bakis(n: { x: number; y: number } | null): void;
  /** Yansıtılan alan değişti (ör. site tam ekran): izleyiciye hemen yeni boyut gider */
  yenile(): void;
}
export const CanliBaglam = createContext<Canli | null>(null);
export const useCanli = () => useContext(CanliBaglam);

// Yenilenen sayfa aynı odaya, aynı kutuya döner; sekme kapanınca unutulur. Ad değil, rastgele kimlik.
const OTURUM = "ibe-canli";
const AYRILDI = "ayrildi";
type Oturum = { kod: string; id: string } | typeof AYRILDI | null;
const oku = (): Oturum => {
  try { const o = JSON.parse(sessionStorage.getItem(OTURUM) ?? "null"); if (o === AYRILDI) return o; return o && kodCoz(o.kod) && /^[a-z2-7]{12}$/.test(o.id) ? o : null; } catch { return null; }
};
const yaz = (o: Oturum) => { try { sessionStorage.setItem(OTURUM, JSON.stringify(o)); } catch { /* depolama kapalı */ } };

/** Katılımda verilen kod yeniden sorulmaz: bağlı değilken onunla bağlanılır, meğer ki bu sekmede ayrılınmış olsun. */
export const bilinenKod = (canli: Pick<Canli, "durum" | "ayrildi">, oda: string | null | undefined) =>
  canli.durum === "kapali" && !canli.ayrildi && oda ? kodCoz(oda) : null;

/** App düzeyinde: sayfa değişince bağlantı sürer. Oyun durumunu yalnız okur; izleyicinin ihtiyacı ve önerdiği konu yalnız yeni derste uygulanır. */
export function useYansit(kur: KurDurum, kurGonder: Dispatch<KurEylem>): Canli | null {
  const aktarim = useMemo(aktarimKur, []);
  const [kayit, setKayit] = useState(oku);
  const oturum = kayit === AYRILDI ? null : kayit;
  const [bagli, setBagli] = useState(false);
  const [oda, setOda] = useState<OdaPaketi | null>(null);
  const yayinci = useRef<Yayinci | null>(null);
  const kurRef = useRef(kur);
  kurRef.current = kur;

  useEffect(() => {
    if (!aktarim || !oturum) return;
    const y = new Yayinci(aktarim, oturum.kod, oturum.id, kurRef.current, setBagli, setOda);
    yayinci.current = y;
    return () => { y.kapat(); yayinci.current = null; setBagli(false); setOda(null); };
  }, [aktarim, oturum]);
  useEffect(() => yayinci.current?.durum(kur), [kur]);

  // Odanın ihtiyacı ve önerdiği konu yalnız bu cihazda teslim eden yokken ve yöntem seçilmeden uygulanır: hiçbir sonuç silinmez.
  // Konu öneridir: takım kendi seçtiyse (konuElle) oda paketi onu ezmez.
  useEffect(() => {
    if (!oda || kur.asama !== "basla" || kur.takimlar.length) return;
    if (kur.ihtiyac && kur.ihtiyac !== oda.ihtiyac) {
      kurGonder({ tip: "bastan" });
      if (kur.konuElle) kurGonder({ tip: "sec", secim: { konu: kur.secim.konu } }); // baştan, takımın konusunu silmesin
    } else if (!kur.konuElle && kur.secim.konu !== oda.konu) kurGonder({ tip: "sec", secim: { konu: oda.konu }, oneri: true });
  }, [oda, kur.asama, kur.takimlar.length, kur.ihtiyac, kur.secim.konu, kur.konuElle, kurGonder]);

  return useMemo(() => aktarim && {
    durum: !oturum ? "kapali" : bagli ? "bagli" : "kopuk",
    kod: oturum?.kod ?? null,
    ayrildi: kayit === AYRILDI,
    oda,
    baglan: (kod) => { const o = { kod, id: oturum?.id ?? takimKimligi() }; yaz(o); setKayit(o); },
    ayril: () => { yayinci.current?.ayril(); yayinci.current = null; yaz(AYRILDI); setKayit(AYRILDI); },
    gorunum: (g) => yayinci.current?.gorunumDegisti(g),
    bakis: (n) => yayinci.current?.bakis(n),
    yenile: () => yayinci.current?.planla(),
  }, [aktarim, kayit, oturum, bagli, oda]);
}

/** Kur ekranının üst satırı: bağlan / yansıtılıyor + Ayrıl. Test sürerken yalnız durum yazısı.
 *  Katılımdaki kodla buradan bağlanılır (uygulama düzeyinde değil): yalnız Etkinlik 2'yi açan sekme takım sayılır. */
export function CanliDugme({ testte }: { testte: boolean }) {
  const canli = useCanli();
  const pencere = useRef<HTMLDialogElement>(null);
  const [girdi, setGirdi] = useState("");
  const [hata, setHata] = useState<string | null>(null);
  const oda = useKatilimci()?.oda;
  useEffect(() => {
    const kod = canli && bilinenKod(canli, oda);
    if (kod) canli.baglan(kod);
  }, [canli, oda]);
  if (!canli) return null;
  const gonder = (e: FormEvent) => {
    e.preventDefault();
    const kod = kodCoz(girdi);
    if (!kod) return setHata(`Kod ${KOD_UZUNLUGU} harf ve rakamdır; projektör ekranında yazar.`);
    setHata(null);
    pencere.current?.close();
    odaDegistir(kod); // sonraki sekmede de bu kod geçerli
    canli.baglan(kod);
  };
  if (canli.durum !== "kapali")
    return (
      <div className="flex flex-wrap items-center gap-2">
        <p role="status" data-test="yansitiliyor" className={`flex items-center gap-1.5 text-[0.9rem] s18 ${canli.durum === "bagli" ? "text-pos" : "text-warn"}`}>
          <Cast aria-hidden className="size-4 shrink-0" />{canli.durum === "bagli" ? "Projektöre yansıtılıyor" : "Projektör bağlantısı bekleniyor; oyun sürüyor"}
        </p>
        {!testte && <button type="button" className="dgm" onClick={canli.ayril}><LogOut aria-hidden />Ayrıl</button>}
      </div>
    );
  if (testte) return null;
  return (
    <>
      <button type="button" className="dgm" onClick={() => { setHata(null); const oda = etkinKatilimci()?.oda; if (oda && !girdi) setGirdi(kodYaz(oda)); pencere.current?.showModal(); }}><Cast aria-hidden />Projektöre bağlan</button>
      <dialog ref={pencere} aria-labelledby="baglan-baslik" className="kart m-auto w-[min(30rem,92vw)] rounded-[14px] p-5 text-text backdrop:bg-black/60">
        <form onSubmit={gonder}>
          <h2 id="baglan-baslik" className="text-[1.05rem] font-bold s18">Projektöre bağlan</h2>
          <p className="mt-1 text-muted">Projektör ekranındaki oda kodunu yaz. Ekranın görüntüsü gitmez: seçimlerin, aşaman ve testte bakış noktası gider; ad gitmez.</p>
          <label className="mt-3 block font-semibold s18" htmlFor="oda-kodu">Oda kodu</label>
          <input id="oda-kodu" value={girdi} onChange={(e) => setGirdi(e.target.value)} autoComplete="off" spellCheck={false} placeholder="ABCDE-FGHJK"
            aria-invalid={!!hata} aria-describedby={hata ? "oda-hata" : undefined}
            className="mt-1 w-full rounded-[8px] border border-line2 bg-surface px-3 py-2 tabular-nums text-[1.3rem] uppercase tracking-widest" />
          {hata && <p id="oda-hata" role="alert" className="mt-1 text-neg">{hata}</p>}
          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <button type="button" className="dgm" onClick={() => pencere.current?.close()}>Vazgeç</button>
            <button type="submit" className="dgm dgm-ana">Bağlan</button>
          </div>
          <div className="mt-4 border-t border-line pt-3">
            <p className="text-muted">Bu bilgisayar projektöre bağlıysa kodu o ekran üretir.</p>
            <Link to="/izle" className="dgm mt-2" onClick={() => pencere.current?.close()}><Projector aria-hidden />İzleyici ekranını aç</Link>
          </div>
        </form>
      </dialog>
    </>
  );
}
