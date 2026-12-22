import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useEkip } from "../katilim/ekip";
import { sunumAcildi, tamAd, useKatilimci } from "../katilim/kimlik";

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
  const benId = ben?.id;
  useEffect(() => { if (!gizli && benId) sunumAcildi(); }, [gizli, benId]);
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
      <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-1.5 min-[900px]:flex-wrap min-[900px]:px-4 min-[900px]:py-2">
        {/* Telefonda tek satır: çerçeve ekranın çoğunu alsın */}
        <h2 className="min-w-0 truncate text-[1rem] font-bold s18 min-[900px]:text-[1.15rem]">Sunum<span className="max-[899px]:hidden">: Hafta 12, Tasarım Süreci ve Tasarımcılar</span>{ekip && <span className="ml-2 etiket rounded-full bg-primary-soft px-2.5 py-0.5 align-middle text-primary-ink">Sunum ekibi</span>}</h2>
        <div className="flex shrink-0 gap-2">
          <a className="dgm" href={adres} target="_blank" rel="noopener" aria-label="Yeni sekmede aç"><ExternalLink aria-hidden /><span className="max-[899px]:hidden">Yeni sekmede aç</span></a>
          <button type="button" className="dgm dgm-ana" onClick={() => git("/pusula")} aria-label="Sıradaki: Etkinlik 1">Sıradaki<span className="max-[899px]:hidden">: Etkinlik 1</span><ArrowRight aria-hidden /></button>
        </div>
      </div>
      <div ref={gosterim} className="flex min-h-0 flex-1 flex-col">
        {/* Ayrı kaynakta (Netlify) çalışır: laboratuvarın kayıtlarına erişemez. Kamera ve tam ekran izni yalnız bu çerçeveye. */}
        <iframe key={adres} src={adres} title="Hafta 12 sunumu" allow="camera; fullscreen; display-capture; clipboard-write" className="h-full w-full flex-1 bg-bg" />
      </div>
    </main>
  );
}
