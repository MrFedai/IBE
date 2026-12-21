import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { usePusulaKayitlari } from "../katilim/pusulaKayit";
import { useKatilimci } from "../katilim/kimlik";
import type { KurDurum } from "../kur/durum";
import { ModulerSite } from "../kur/ModulerSite";
import { KONULAR } from "../kur/secenekler";
import { useLab } from "../olcum/baglam";
import { TASARIMLAR, TASARIM_ADI, sonlandi, sureYaz } from "../olcum/durum";
import { Sembol, yontemRengi } from "../ortak/Sembol";
import { siradakiEtkinlik } from "./sira";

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
  const ben = useKatilimci();
  const pusula = usePusulaKayitlari();
  const pusulaBiten = ben ? (pusula[ben.id]?.sonuclar.length ?? 0) : 0;
  const siradaki = siradakiEtkinlik({ sunum: !!ben?.sunum, olculen, pusulaBiten, kurBasladi: kur.asama !== "basla" || kur.takimlar.length > 0 });

  return (
    <main className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 min-[900px]:p-6">
      <div>
        <h2 className="sayfa-baslik text-[clamp(1.9rem,2.6vw,2.6rem)]">Tasarım süreci: önce dinle, sonra kullan, incele ve kur</h2>
        <p className="mt-1 text-[1rem] text-muted">Etkinlikler birbirini izler; istediğinden de başlayabilirsin.</p>
      </div>
      <ol className="grid flex-1 gap-4 min-[900px]:grid-cols-2 min-[1400px]:grid-cols-4">
        <Etkinlik no={0} ad="Sunum: Tasarım süreci" adres="/sunum" siradaki={siradaki} durum="Hafta 12, 17 slayt"
          metin="Önce konuyu dinle: kullanıcı merkezli tasarım, yaşam döngüsü modelleri ve tasarımcının rolü.">
          {/* Sunumun ilk slaytı (yerel kopyadan alınmış kare): kart açılışta 19 MB'lık sunumu yüklemesin */}
          <img src="./onizleme/sunum.jpg" alt="" aria-hidden className="h-full w-full object-cover object-[5%_50%]" data-onizleme />
        </Etkinlik>
        <Etkinlik no={1} ad="Şelale, Spiral, Çevik" adres="/tasarimlar" siradaki={siradaki} durum={`${d.kimlik?.ad ?? `Katılımcı ${d.katilimciNo}`}: ${olculen}/3 tasarım ölçüldü`}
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
        <Etkinlik no={2} ad="Tasarım Pusulası" adres="/pusula" siradaki={siradaki} durum={pusulaBiten ? `${pusulaBiten}/16 kategori tamamlandı` : "16 kategori, 80 soru"}
          metin="Gerçek sitelerin tasarım kararlarını incele: aynı soruya farklı siteler nasıl yanıt vermiş?">
          {/* Pusula'nın ilk sayfası (alınmış kare): ikonlu sorular */}
          <img src="./onizleme/pusula.jpg" alt="" aria-hidden className="h-full w-full object-cover object-left-top" data-onizleme />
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
      {/* Paspartu: dört ayrı görünüşlü önizleme aynı çerçevede durur, kartın kenarına dayanmaz */}
      <div className="flex h-56 border-b border-line2 bg-surface2 p-3 min-[900px]:h-auto min-[900px]:min-h-40 min-[900px]:flex-1 min-[900px]:basis-0">
        <div className="flex min-w-0 flex-1 overflow-hidden rounded-[8px] border border-line2 bg-surface">{children}</div>
      </div>
      <div className="flex flex-col p-4">
        <h3 className="text-[1.25rem] font-bold s18">{no > 0 && <span className="tabular-nums text-primary-ink">{no} </span>}{ad}</h3>
        <p className="mt-1 text-[0.95rem] min-[900px]:min-h-[4.2em]">{metin}</p>
        <p className="mt-2 text-[0.85rem] text-muted">{durum}</p>
        <Link to={adres} aria-label={no ? `Etkinlik ${no}: ${ad}` : ad} className={`dgm mt-3 ${no === siradaki ? "dgm-ana" : ""}`}>{no === siradaki ? "Başla" : "Aç"}<ArrowRight aria-hidden /></Link>
      </div>
    </li>
  );
}
