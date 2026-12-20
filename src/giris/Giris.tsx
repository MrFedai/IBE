import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, Compass } from "lucide-react";
import type { KurDurum } from "../kur/durum";
import { ModulerSite } from "../kur/ModulerSite";
import { KONULAR } from "../kur/secenekler";
import { useLab } from "../olcum/baglam";
import { TASARIMLAR, TASARIM_ADI, sonlandi, sureYaz } from "../olcum/durum";
import { Sembol, yontemRengi } from "../ortak/Sembol";

/** Tasarım Pusulası'nın kategorileri (public/projeler/tasarım-pusulası/README.md) */
const KATEGORILER = ["E-Ticaret", "Sözlük", "Sağlık / Kamu", "Yemek", "Eğitim", "Seyahat", "Medya", "Harita", "Haber", "Finans", "Sosyal Ağ", "Yapay Zeka", "Kariyer", "Oyun", "Bulut", "Emlak"];

const KUR_DURUMU: Record<KurDurum["asama"], string> = {
  basla: "Yöntem seçilmeyi bekliyor",
  risk: "Kuruluyor",
  kur: "Kuruluyor",
  devret: "Test edilmeyi bekliyor",
  test: "Test sürüyor",
  ara: "Test edildi",
  teslim: "Teslim edildi",
  istek: "Teslim edildi",
  karsilastir: "Karşılaştırma hazır",
};

export function Giris({ kur }: { kur: KurDurum }) {
  const { d } = useLab();
  const olculen = TASARIMLAR.filter((t) => sonlandi(d.olcumler[t])).length;
  const siradaki = olculen === 3 || kur.asama !== "basla" || kur.takimlar.length ? 3 : olculen > 0 ? 2 : 1;

  return (
    <main className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 min-[900px]:p-6">
      <div>
        <h2 className="text-[1.6rem] font-bold leading-tight">Tasarım süreci: önce incele, sonra kullan, sonra kur</h2>
        <p className="mt-1 text-[1rem] text-muted">Etkinlikler birbirini izler; istediğinden de başlayabilirsin.</p>
      </div>
      <ol className="grid flex-1 gap-4 min-[900px]:grid-cols-3">
        <Etkinlik no={1} ad="Tasarım Pusulası" adres="/pusula" siradaki={siradaki} durum="16 kategori, 160 soru"
          metin="Gerçek sitelerin tasarım kararlarını incele: aynı soruya farklı siteler nasıl yanıt vermiş?">
          <div className="m-auto flex w-full items-center justify-center gap-x-4 gap-y-4 p-4 min-[900px]:flex-wrap min-[900px]:gap-x-8">
            <Compass aria-hidden strokeWidth={1.1} className="size-16 shrink-0 text-primary-ink min-[900px]:size-28" />
            {/* Telefonda da görünür (kutu boş kalmasın), küçük satır aralığıyla 192 piksele sığar */}
            <ul aria-label="Kategoriler" className="grid grid-cols-2 gap-x-6 text-[0.95rem] leading-[1.9] max-[899px]:gap-x-4 max-[899px]:text-[0.8rem] max-[899px]:leading-[1.45] sunum:hidden min-[900px]:[@media(max-height:850px)]:hidden">
              {KATEGORILER.map((k) => <li key={k}>{k}</li>)}
            </ul>
          </div>
        </Etkinlik>
        <Etkinlik no={2} ad="Şelale, Spiral, Çevik" adres="/tasarimlar" siradaki={siradaki} durum={`Katılımcı ${d.katilimciNo}: ${olculen}/3 tasarım ölçüldü`}
          metin="Aynı yemek siparişini üç yöntemin arayüzünde ver. Sonunda hangi projeye hangi yöntemin uyduğunu seç.">
          <ul className="m-auto flex w-full flex-col gap-1.5 px-4 py-2 min-[900px]:px-5 min-[900px]:py-3 min-[900px]:gap-[clamp(0.75rem,4vh,3rem)] sunum:gap-1.5 sunum:py-1.5">
            {TASARIMLAR.map((t) => {
              const o = d.olcumler[t];
              return (
                <li key={t} style={yontemRengi(t)} className="yontem-zemin flex items-center gap-4 rounded-[10px] px-3 py-1 min-[900px]:py-2.5 sunum:py-1.5">
                  <Sembol id={t} className="size-10 shrink-0 min-[900px]:size-[clamp(2.5rem,8vh,5rem)] sunum:size-9" />
                  <p className="min-w-0 flex-1">
                    <span className="block text-[1.1rem] font-semibold s18">{TASARIM_ADI[t]}</span>
                    <span className="text-[0.85rem] text-muted">{sonlandi(o) ? (o.durum === "bitti" ? `${sureYaz(o.birikenMs)} sürede tamamlandı` : "Görev bırakıldı") : "Henüz denenmedi"}</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </Etkinlik>
        <Etkinlik no={3} ad="Yöntemi sen uygula" adres="/kur" siradaki={siradaki} durum={`${KONULAR[kur.secim.konu].ad}: ${KUR_DURUMU[kur.asama]}${kur.takimlar.length ? `, ${kur.takimlar.length} takım teslim etti` : ""}`}
          metin="Aynı siteyi Şelale, Spiral ya da Çevik kuralıyla kur. Siteyi deneyen gizli bir ihtiyaç yaşar; hangi süreç onu yakaladı?">
          <div inert aria-hidden className="h-full w-full [zoom:.6] sunum:[zoom:.5] [&_*]:[scrollbar-width:none]" data-onizleme><ModulerSite key={kur.secim.konu} secim={kur.secim} /></div>
        </Etkinlik>
      </ol>
    </main>
  );
}

function Etkinlik({ no, ad, metin, durum, adres, siradaki, children }: { no: number; ad: string; metin: string; durum: string; adres: string; siradaki: number; children: ReactNode }) {
  return (
    <li className={`kart flex min-w-0 flex-col overflow-hidden ${no === siradaki ? "!border-primary-ink" : ""}`}>
      <div className="flex h-48 overflow-hidden border-b border-line bg-surface2 min-[900px]:h-auto min-[900px]:min-h-40 min-[900px]:flex-1 min-[900px]:basis-0">{children}</div>
      <div className="flex flex-col p-4">
        <h3 className="text-[1.25rem] font-bold s18"><span className="tabular-nums text-primary-ink">{no}</span> {ad}</h3>
        <p className="mt-1 text-[0.95rem] min-[900px]:min-h-[4.2em]">{metin}</p>
        <p className="mt-2 text-[0.85rem] text-muted">{durum}</p>
        <Link to={adres} aria-label={`Etkinlik ${no}: ${ad}`} className={`dgm mt-3 ${no === siradaki ? "dgm-ana" : ""}`}>{no === siradaki ? "Başla" : "Aç"}<ArrowRight aria-hidden /></Link>
      </div>
    </li>
  );
}
