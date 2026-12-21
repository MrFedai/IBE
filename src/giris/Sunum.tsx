import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, ExternalLink, Maximize2 } from "lucide-react";
import { useEkip } from "../katilim/ekip";
import { tamAd, useKatilimci } from "../katilim/kimlik";

/**
 * Akışın ilk adımı: Hafta 12 sunumu, yayındaki haliyle (Netlify). Canlı sunum (ekip geçince katılımcının slaytı da geçer),
 * kamera ile bakış takibi ve sınıf raporları yalnız orada çalışır; bu yüzden yerel kopya (public/projeler/IBE-Hafta12-Sunum) değil
 * o adres açılır. Rol adresten gider: ekip parolasıyla girene "ekip", ötekilere "ogrenci"; rol penceresi atlanır.
 */
export const SUNUM_ADRESI = "https://algiyi-tasarlamak-ibe-atolyesi.netlify.app/";

export function Sunum({ gizli }: { gizli: boolean }) {
  const git = useNavigate();
  const ekip = useEkip();
  const gosterim = useRef<HTMLDivElement>(null);
  const ben = useKatilimci();
  const ad = ben ? tamAd(ben) : "";
  // Bakış raporundaki ad sunumda yeniden sorulmaz: sunum isteyince girişteki ad yalnız o adrese (Netlify) iletilir.
  // Sunum onu yalnız kamerayla bakış takibine katılınca, şifreli rapora koyar.
  useEffect(() => {
    const kaynak = new URL(SUNUM_ADRESI).origin;
    const cerceve = () => gosterim.current?.querySelector("iframe")?.contentWindow ?? null;
    const gonder = () => cerceve()?.postMessage({ ibe: "kimlik", ad }, kaynak);
    const dinle = (e: MessageEvent) => { if (e.origin === kaynak && e.source === cerceve() && (e.data as { ibe?: unknown } | null)?.ibe === "kimlik-iste") gonder(); };
    addEventListener("message", dinle);
    gonder();
    return () => removeEventListener("message", dinle);
  }, [ad]);
  const adres = `${SUNUM_ADRESI}?rol=${ekip ? "ekip" : "ogrenci"}`;
  return (
    <main className={gizli ? "hidden" : "flex min-h-0 flex-1 flex-col"}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2">
        <h2 className="text-[1.15rem] font-bold s18">Sunum: Hafta 12, Tasarım Süreci ve Tasarımcılar{ekip && <span className="ml-2 rounded-full bg-primary-soft px-2 py-0.5 align-middle text-[0.8rem] text-primary-ink">Sunum ekibi</span>}</h2>
        <div className="flex flex-wrap gap-2">
          <a className="dgm" href={adres} target="_blank" rel="noopener"><ExternalLink aria-hidden />Yeni sekmede aç</a>
          <button type="button" className="dgm" onClick={() => gosterim.current?.requestFullscreen?.().catch(() => {})}><Maximize2 aria-hidden />Tam ekran</button>
          <button type="button" className="dgm dgm-ana" onClick={() => git("/tasarimlar")}>Sıradaki: Etkinlik 1<ArrowRight aria-hidden /></button>
        </div>
      </div>
      <div ref={gosterim} className="flex min-h-[75dvh] flex-1 flex-col bg-surface min-[900px]:min-h-0">
        {/* Ayrı kaynakta (Netlify) çalışır: laboratuvarın kayıtlarına erişemez. Kamera ve tam ekran izni yalnız bu çerçeveye. */}
        <iframe key={adres} src={adres} title="Hafta 12 sunumu" allow="camera; fullscreen; display-capture; clipboard-write" className="h-full min-h-[75dvh] w-full flex-1 bg-white min-[900px]:min-h-0" />
      </div>
    </main>
  );
}
