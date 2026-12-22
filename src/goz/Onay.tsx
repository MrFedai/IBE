import { useState } from "react";
import { Camera, MonitorUp, Play } from "lucide-react";

const METIN: [string, string][] = [
  ["Ne toplanır", "Ekranı paylaşırsan sitenin ekran karesi ve tıkladığın noktalar. Göz takibine izin verirsen ekranda baktığın noktalar."],
  ["Kimin adıyla", "Bu cihaza giriş yapan kişinin adıyla tutulur; senden ad istenmez."],
  ["Kamera", "Görüntün bu bilgisayardan çıkmaz ve kaydedilmez. Yalnız nereye baktığını hesaplamak için kullanılır."],
  ["Nerede durur", "Yalnız bu tarayıcıda. Ekran kareleri, tıklama ve bakış noktaları, göz ayarı sayfa yenilenince silinir; ad ve bölge yüzdeleri silinene dek kalır."],
  ["Ne için", "Takım, teslim testinde nereye tıklandığını ve bakıldığını görsün; derste herkesin ortalaması alınsın."],
  ["Vazgeçmek", "İstediğin an Ölçümden vazgeç'e bas. Sonra da Sonuçlar sayfasından kayıt silinebilir."],
];

export interface OnayCevabi { goz: boolean; ekran: boolean }

/** Deneyenin onayı. Kutular her testte işaretsiz gelir (deneyen başka biri olabilir) ve birbirinden bağımsızdır; işaretlemeyen siteyi yine dener.
 *  `bekliyor`: tarayıcının paylaşım penceresi açık. */
export function Onay({ not, bekliyor, basla, olc }: { not: string | null; bekliyor: boolean; basla: () => void; olc: (c: OnayCevabi) => void }) {
  const [goz, setGoz] = useState(false);
  const [ekran, setEkran] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (goz || ekran) olc({ goz, ekran }); else basla(); }}>
      <fieldset className="mt-4 border-t border-line pt-3">
        <legend className="float-left w-full text-[1.05rem] font-semibold s18">Nereye tıkladığını ve baktığını da ölçelim mi?</legend>
        <p className="clear-both text-muted">İsteğe bağlı. İşaretlemezsen siteyi yine denersin; yalnız süren ve yanlış tıklamaların ölçülür.</p>
        <div className="mt-3 grid gap-x-8 gap-y-4 min-[900px]:grid-cols-[1.35fr_1fr]">
          <dl className="space-y-1.5 text-[0.9rem]" data-test="onay-metni">
            {METIN.map(([baslik, metin]) => (
              <div key={baslik}><dt className="inline font-semibold">{baslik}: </dt><dd className="inline">{metin}</dd></div>
            ))}
          </dl>
          <div className="space-y-2.5">
            <Izin secili={ekran} sec={setEkran} ad="Ekran paylaşımına izin veriyorum" aciklama="Yalnız bu sekme. Kare bu cihazda kalır, projektöre görüntü gitmez. Tıklama ya da ısı haritası bu karenin üstüne çizilir." />
            <Izin secili={goz} sec={setGoz} ad="Göz takibine izin veriyorum" aciklama="Kamera açılır, önce kısa bir ayar yapılır." />
          </div>
        </div>
      </fieldset>
      {not && <p role="alert" className="mt-3 font-medium text-warn">{not} Yeniden deneyebilir ya da kutuların işaretini kaldırıp ölçümsüz başlatabilirsin.</p>}
      <button type="submit" disabled={bekliyor} className="dgm dgm-ana mt-4 w-full disabled:opacity-45">
        {bekliyor ? <><MonitorUp aria-hidden />Ekran paylaşımı bekleniyor</>
          : goz ? <><Camera aria-hidden />{ekran ? "Onaylıyorum, ekranı paylaş ve kamerayı aç" : "Onaylıyorum, kamerayı aç"}</>
          : ekran ? <><MonitorUp aria-hidden />Onaylıyorum, ekranı paylaş</>
          : <><Play aria-hidden />Siteyi ben kurmadım, başlat</>}
      </button>
    </form>
  );
}

function Izin({ secili, sec, ad, aciklama }: { secili: boolean; sec: (v: boolean) => void; ad: string; aciklama: string }) {
  return (
    <label className={`flex gap-3 rounded-[8px] border p-2.5 ${secili ? "border-primary-ink bg-primary-soft" : "border-line2"}`}>
      <input type="checkbox" checked={secili} onChange={(e) => sec(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]" />
      <span>
        <span className="block font-semibold s18">{ad}</span>
        <span className={`block text-[0.85rem] ${secili ? "" : "text-muted"}`}>{aciklama}</span>
      </span>
    </label>
  );
}
