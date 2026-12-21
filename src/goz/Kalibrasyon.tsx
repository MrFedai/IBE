import { useEffect, useRef, useState, type ReactNode } from "react";
import { MonitorUp, Play, RotateCcw, X } from "lucide-react";
import { DOGRULAMA, KALIBRASYON, sapmaBuyuk, type Nokta } from "./hesap";
import { NOKTA_SURESI, type GozOturumu } from "./oturum";

const NOKTALAR = [...KALIBRASYON, ...DOGRULAMA];

/** Tam ekran pencere: kamera açılır → yüz denetlenir → 9 nokta öğretir, 3 nokta sapmayı ölçer → sonuç. Görev saati bundan sonra başlar.
 *  Bu oturumda ayar yapmış kişide yalnız 3 nokta; sapma büyük çıkarsa ya da pencere boyutu değiştiyse baştan. */
export function Kalibrasyon({ oturum, acilis, hazir, vazgec }: { oturum: GozOturumu; acilis: Promise<void>; hazir: () => void; vazgec: (neden: string | null) => void }) {
  const pencere = useRef<HTMLDialogElement>(null);
  const [asama, setAsama] = useState<"aciliyor" | "yuz" | "nokta" | "sonuc">("aciliyor");
  const [yuz, setYuz] = useState(oturum.yuzVar);
  const [ekranNotu, setEkranNotu] = useState<string | null>(null);
  const [noktalar, setNoktalar] = useState(NOKTALAR);
  // Paylaşım çubuğu pencereyi sonradan daraltabilir: ayarın geçerliliği boyut değişince yeniden okunur
  const [kontrol, setKontrol] = useState(oturum.ayarGecerli);
  useEffect(() => {
    const f = () => setKontrol(oturum.ayarGecerli);
    f();
    addEventListener("resize", f);
    return () => removeEventListener("resize", f);
  }, [oturum]);

  useEffect(() => {
    let gecerli = true;
    if (!pencere.current?.open) pencere.current?.showModal();
    oturum.yuzDegisti = setYuz;
    acilis.then(
      () => { if (gecerli) { setYuz(oturum.yuzVar); setEkranNotu(oturum.ekranNotu); setAsama("yuz"); } },
      (e: Error) => { if (gecerli) vazgec(e.message); },
    );
    return () => { gecerli = false; };
    // Oturum başına bir kez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oturum]);

  const basla = (yalnizKontrol: boolean) => { oturum.kalibrasyonaBasla(yalnizKontrol); setNoktalar(yalnizKontrol ? DOGRULAMA : NOKTALAR); setAsama("nokta"); };

  return (
    <dialog ref={pencere} aria-label="Göz takibi ayarı" onCancel={(e) => { e.preventDefault(); vazgec(null); }} className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-bg text-text">
      {asama === "nokta" ? <Noktalar oturum={oturum} noktalar={noktalar} bitti={() => setAsama("sonuc")} vazgec={() => vazgec(null)} /> : (
        <div className="grid h-full place-items-center overflow-y-auto p-4">
          {asama === "aciliyor" && (
            <Kutu baslik="Kamera ve göz takibi açılıyor">
              <p role="status">Tarayıcı izin sorarsa yanıtla. İlk açılış birkaç saniye sürebilir.</p>
              <div className="flex"><Vazgec tikla={() => vazgec(null)} /></div>
            </Kutu>
          )}
          {asama === "yuz" && (
            <Kutu baslik="Yüzünü ortala">
              <p>Ekranın karşısına otur, ışık yüzüne gelsin. Bundan sonra başını olabildiğince sabit tut.</p>
              {oturum.ayarVar && <p data-test="onceki-ayar">{kontrol ? "Göz ayarın duruyor; üç noktayla kontrol edilir." : "Pencere boyutu önceki ayarından beri değişti; ayar yeniden yapılır."}</p>}
              <video autoPlay muted playsInline aria-label="Kamera önizlemesi" ref={(v) => { if (v && v.srcObject !== oturum.kamera) v.srcObject = oturum.kamera; }} className="mx-auto aspect-[4/3] w-72 max-w-full -scale-x-100 rounded-[10px] bg-surface2 object-cover" />
              <p role="status" className={`text-center font-semibold s18 ${yuz ? "text-pos" : "text-warn"}`}>{yuz ? "Yüzün görünüyor" : "Yüzün görünmüyor"}</p>
              {ekranNotu && (
                <div className="rounded-[8px] bg-surface2 p-3">
                  <p>{ekranNotu} Böyle sürdürürsen ısı haritası çizilmez, bölge tablosu yine çıkar.</p>
                  <button type="button" className="dgm mt-2" onClick={() => oturum.ekraniPaylas().then(() => setEkranNotu(oturum.ekranNotu), () => {})}><MonitorUp aria-hidden />Ekranı yeniden paylaş</button>
                </div>
              )}
              <div className="flex flex-wrap justify-between gap-2">
                <Vazgec tikla={() => vazgec(null)} />
                <button type="button" className="dgm dgm-ana disabled:opacity-45" disabled={!yuz} onClick={() => basla(kontrol)}>{kontrol ? "Kontrole başla" : "Ayara başla"}</button>
              </div>
            </Kutu>
          )}
          {asama === "sonuc" && <Sonuc sapma={oturum.sapma} hazir={hazir} yeniden={() => basla(false)} vazgec={() => vazgec(null)} />}
        </div>
      )}
    </dialog>
  );
}

function Sonuc({ sapma, hazir, yeniden, vazgec }: { sapma: number | null; hazir: () => void; yeniden: () => void; vazgec: () => void }) {
  const buyuk = sapmaBuyuk(sapma, innerWidth);
  const baslat = <button type="button" className={`dgm ${buyuk ? "" : "dgm-ana"}`} onClick={hazir}><Play aria-hidden />{buyuk ? "Yine de görevi başlat" : "Görevi başlat"}</button>;
  const tekrar = <button type="button" className={`dgm ${buyuk ? "dgm-ana" : ""}`} onClick={yeniden}><RotateCcw aria-hidden />Yeniden ayarla</button>;
  return (
    <Kutu baslik={buyuk ? "Sapma büyük, yeniden ayarla" : "Ayar tamam"}>
      <p data-test="sapma" className={`text-[2.4rem] font-semibold leading-none ${buyuk ? "text-warn" : "text-pos"}`}>{Math.round(sapma ?? 0)} piksel</p>
      <p>Hesaplanan bakış, gerçek bakışından ortalama bu kadar uzağa düşüyor. {buyuk ? "Işığı yüzüne al, başını sabit tut ve her noktaya dolana dek bak." : "Sonuçların yanında da yazar."}</p>
      <p className="text-muted">Görevin saati, başlattığında işlemeye başlar.</p>
      <div className="flex flex-wrap justify-between gap-2"><Vazgec tikla={vazgec} /><div className="flex flex-wrap gap-2">{buyuk ? <>{baslat}{tekrar}</> : <>{tekrar}{baslat}</>}</div></div>
    </Kutu>
  );
}

const Vazgec = ({ tikla }: { tikla: () => void }) => <button type="button" className="dgm" onClick={tikla}><X aria-hidden />Ölçümden vazgeç</button>;

const Kutu = ({ baslik, children }: { baslik: string; children: ReactNode }) => (
  <div className="kart w-full max-w-[38rem] space-y-4 p-5">
    <h2 tabIndex={-1} ref={(h) => h?.focus()} className="text-[1.5rem] font-bold leading-tight outline-none">{baslik}</h2>
    {children}
  </div>
);

function Noktalar({ oturum, noktalar, bitti, vazgec }: { oturum: GozOturumu; noktalar: Nokta[]; bitti: () => void; vazgec: () => void }) {
  const [i, setI] = useState(0);
  const [doluyor, setDoluyor] = useState(false);
  const [uyari, setUyari] = useState(false);
  const n = noktalar[i]!;
  const ogretilen = noktalar.length - DOGRULAMA.length;
  const ogretir = i < ogretilen;

  const tikla = async () => {
    if (doluyor) return;
    setDoluyor(true);
    setUyari(false);
    const hedef = { x: n.x * innerWidth, y: n.y * innerHeight };
    const tamam = await (ogretir ? oturum.ogret(hedef) : oturum.dogrula(hedef));
    setDoluyor(false);
    if (!tamam) setUyari(true);
    else if (i + 1 < noktalar.length) setI(i + 1);
    else bitti();
  };

  return (
    <>
      <div className="absolute inset-x-0 top-[21%] mx-auto w-[min(26rem,38vw)] text-center sunum:top-[15%] sunum:w-[min(32rem,calc(50vw-4rem))]">
        <h2 className="text-[1.25rem] font-bold s18">{ogretir ? "Noktaya bak ve tıkla" : ogretilen ? "Son kontrol: yine bak ve tıkla" : "Kontrol: noktaya bak ve tıkla"}</h2>
        <p className="mt-1">Nokta dolana dek gözünü ayırma, başını oynatma.</p>
        <p className="mt-1 tabular-nums text-muted">{ogretir ? `${i + 1} / ${ogretilen}` : `${i - ogretilen + 1} / ${DOGRULAMA.length}`}</p>
        <p role="status" className="mt-1 min-h-[1.5em] font-medium text-warn">{uyari && "Yüzün görünmedi. Aynı noktaya yeniden tıkla."}</p>
        <button type="button" className="dgm" onClick={vazgec}><X aria-hidden />Ölçümden vazgeç</button>
      </div>
      <button
        key={i}
        type="button"
        ref={(b) => b?.focus({ preventScroll: true })}
        aria-label={`Nokta ${i + 1}`}
        onClick={tikla}
        className="absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-primary-ink bg-surface"
        style={{ left: `${n.x * 100}%`, top: `${n.y * 100}%` }}
      >
        {/* Hareket azaltılmışsa dolgu anında gelir, süre aynı kalır */}
        <span className="size-full rounded-full bg-primary" style={{ transform: `scale(${doluyor ? 1 : 0.25})`, transition: doluyor ? `transform ${NOKTA_SURESI}ms linear` : "none" }} />
      </button>
    </>
  );
}
