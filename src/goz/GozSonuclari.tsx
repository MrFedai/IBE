import { useState } from "react";
import { KONULAR } from "../kur/secenekler";
import { SilDugmesi } from "../ortak/SilDugmesi";
import { IsiHaritasi, OlcumNotu, PayTablosu } from "./BakisSonucu";
import { sureYaz } from "../olcum/durum";
import { payOrtala } from "./hesap";
import { hepsiniSil, kayitSil, sahneleri, useKayitlar } from "./kayit";

/** Sonuçlar sayfasının Etkinlik 3 bölümü. `katilimci` verilirse yalnız o kişinin (girişteki kimliğiyle) kayıtları. */
export function GozSonuclari({ katilimci }: { katilimci?: string | null }) {
  const hepsi = useKayitlar();
  const kayitlar = katilimci === undefined ? hepsi : hepsi.filter((k) => katilimci !== null && k.katilimci === katilimci);
  const [secim, setSecim] = useState("hepsi");
  const kisi = kayitlar.find((k) => k.id === secim) ?? (katilimci !== undefined && kayitlar.length === 1 ? kayitlar[0] : undefined);
  const bakis = kayitlar.reduce((t, k) => t + (k.bakisMs ?? 0), 0);
  const sureli = kayitlar.filter((k) => typeof k.bakisMs === "number").length;
  const ortalama = payOrtala(kayitlar.map((k) => k.paylar));
  return (
    <section aria-labelledby="goz-baslik" className="kart shrink-0 p-4" data-test="goz-sonuclari">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 id="goz-baslik" className="text-[1.1rem] font-bold s18">Etkinlik 3: nereye bakıldı?</h3>
          {!ortalama && <p className="text-muted">Ölçülmedi. {katilimci === undefined ? "Kurulan siteyi deneyen kişi göz takibine izin verirse burada görünür." : "Bu kişinin adıyla göz takibi kaydı yok."}</p>}
          {ortalama && (
            <p className="text-[0.9rem] text-muted" data-test="goz-ozet">
              {kayitlar.length} test kaydı{sureli ? `, toplam izlenen süre ${sureYaz(bakis)}${sureli < kayitlar.length ? ` (${kayitlar.length - sureli} eski kayıtta süre ölçülmedi)` : ""}` : ", izlenen süre ölçülmedi"}.
            </p>
          )}
        </div>
        {ortalama && (
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-[0.85rem] s18">
              Göster
              <select className="dgm" value={kisi ? kisi.id : "hepsi"} onChange={(e) => setSecim(e.target.value)}>
                <option value="hepsi">{katilimci === undefined ? `Herkes, ortalama (${kayitlar.length} kişi)` : `Bütün testleri, ortalama (${kayitlar.length})`}</option>
                {kayitlar.map((k) => <option key={k.id} value={k.id}>{k.ad}</option>)}
              </select>
            </label>
            {kisi && <SilDugmesi key={kisi.id} ad="Bu kişiyi sil" baslik={`${kisi.ad} silinsin mi?`} aciklama="Adı, bölge yüzdeleri ve ısı haritası geri getirilemez." sil={() => kayitSil(kisi.id)} />}
            <SilDugmesi ad="Hepsini sil" baslik="Bütün bakış kayıtları silinsin mi?" aciklama={`${kayitlar.length} kişinin adı, bölge yüzdeleri ve ısı haritaları geri getirilemez.`} sil={hepsiniSil} />
          </div>
        )}
      </div>
      {kisi ? (
        <div className="mt-3 grid items-start gap-5 min-[1100px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-3">
            <PayTablosu paylar={kisi.paylar} baslik={`${kisi.ad}, ${KONULAR[kisi.konu].ad}: bölgeye göre bakış`} />
            <OlcumNotu kayit={kisi} />
          </div>
          {sahneleri(kisi.id).length ? <div className="min-[1100px]:order-first"><IsiHaritasi key={kisi.id} kayit={kisi} /></div>
            : <p className="rounded-[8px] bg-surface2 p-4 text-muted min-[1100px]:order-first">Isı haritası yok: ekran paylaşılmadı ya da sayfa yenilendi. Ekran kareleri saklanmaz.</p>}
        </div>
      ) : ortalama && (
        <div className="mt-3 grid items-start gap-5 min-[1100px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <PayTablosu {...ortalama} baslik="Bölgeye göre bakış, kişilerin ortalaması" />
          <ul className="list-disc space-y-1 pl-5 text-[0.9rem] text-muted">
            <li>Her kişi eşit ağırlıkta; testi uzun süren daha çok sayılmaz.</li>
            <li>Herkesin sitesi farklı olduğu için ekran noktası değil bölge karşılaştırılır.</li>
            <li>Bir bölgenin ortalamasına yalnız onu sitesinde gören kişiler girer; sayıları satırın sonunda. Bu yüzden yüzdelerin toplamı 100 olmayabilir.</li>
            <li>İzin vermeyenler ortalamada yok.</li>
          </ul>
        </div>
      )}
    </section>
  );
}
