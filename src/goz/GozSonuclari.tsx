import { useState } from "react";
import { KONULAR } from "../kur/secenekler";
import { SilDugmesi } from "../ortak/SilDugmesi";
import { IsiHaritasi, OlcumNotu, PayTablosu } from "./BakisSonucu";
import { payOrtala } from "./hesap";
import { hepsiniSil, kayitSil, sahneleri, useKayitlar } from "./kayit";

/** Sonuçlar sayfasının Etkinlik 3 bölümü */
export function GozSonuclari() {
  const kayitlar = useKayitlar();
  const [secim, setSecim] = useState("hepsi");
  const kisi = kayitlar.find((k) => k.id === secim);
  const ortalama = payOrtala(kayitlar.map((k) => k.paylar));
  return (
    <section aria-labelledby="goz-baslik" className="kart shrink-0 p-4" data-test="goz-sonuclari">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 id="goz-baslik" className="text-[1.1rem] font-bold s18">Etkinlik 3: nereye bakıldı?</h3>
          {!ortalama && <p className="text-muted">Ölçülmedi. Kurulan siteyi deneyen kişi göz takibine izin verirse burada görünür.</p>}
        </div>
        {ortalama && (
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-[0.85rem] s18">
              Göster
              <select className="dgm" value={kisi ? kisi.id : "hepsi"} onChange={(e) => setSecim(e.target.value)}>
                <option value="hepsi">Herkes, ortalama ({kayitlar.length} kişi)</option>
                {kayitlar.map((k) => <option key={k.id} value={k.id}>{k.ad}</option>)}
              </select>
            </label>
            {kisi && <SilDugmesi key={kisi.id} ad="Bu kişiyi sil" baslik={`${kisi.ad} silinsin mi?`} aciklama="Takma adı, bölge yüzdeleri ve ısı haritası geri getirilemez." sil={() => kayitSil(kisi.id)} />}
            <SilDugmesi ad="Hepsini sil" baslik="Bütün bakış kayıtları silinsin mi?" aciklama={`${kayitlar.length} kişinin takma adı, bölge yüzdeleri ve ısı haritaları geri getirilemez.`} sil={hepsiniSil} />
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
