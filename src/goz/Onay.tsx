import { useState } from "react";
import { Camera, Play } from "lucide-react";
import { izinVerdi, kisiOku, kisiUnut } from "./kisi";

const METIN: [string, string][] = [
  ["Ne toplanır", "Buraya yazdığın ad, ekranda baktığın noktalar ve izin verirsen sitenin ekran karesi."],
  ["Kamera", "Görüntün bu bilgisayardan çıkmaz ve kaydedilmez. Yalnız nereye baktığını hesaplamak için kullanılır."],
  ["Nerede durur", "Yalnız bu tarayıcıda. Ekran kareleri, bakış noktaları ve göz ayarın sayfa yenilenince silinir; adın ve bölge yüzdeleri sen silene dek kalır."],
  ["Ne için", "Takım, teslim testinde nereye bakıldığını görsün; derste herkesin ortalaması alınsın."],
  ["Vazgeçmek", "İstediğin an Ölçümden vazgeç'e bas. Sonra da Sonuçlar sayfasından kaydını silebilirsin."],
];

/** `ad` girişteki adla aynı değilse deneyen bu cihazın katılımcısı değildir: kayıt kimliğe bağlanmaz. */
export interface OnayCevabi { ad: string; ekran: boolean }

/** Deneyenin onayı. Kutular işaretsiz gelir; işaretlemeyen siteyi yine dener. Bu oturumda izin vermiş kişi adını yazınca kutular son kararıyla gelir.
 *  Ad boş gelir: teslim testini siteyi hiç görmemiş biri yapar, girişteki kişi ise takımdandır. */
export function Onay({ not, basla, olc }: { not: string | null; basla: () => void; olc: (c: OnayCevabi) => void }) {
  const [ad, setAd] = useState("");
  /** Bu ekranda elle verilen karar; yoksa adın önceki kararı geçerlidir (başka ad yazılınca o da gider) */
  const [elle, setElle] = useState<{ goz: boolean; ekran: boolean } | null>(null);
  const onceki = kisiOku(ad);
  const { goz, ekran } = elle ?? { goz: !!onceki, ekran: !!onceki?.ekran };
  const gonder = () => {
    if (!goz) { kisiUnut(ad); return basla(); }
    izinVerdi(ad, ekran);
    olc({ ad: ad.trim().replace(/\s+/g, " "), ekran });
  };
  return (
    <form onSubmit={(e) => { e.preventDefault(); gonder(); }}>
      <fieldset className="mt-4 border-t border-line pt-3">
        <legend className="float-left w-full text-[1.05rem] font-semibold s18">Nereye baktığını da ölçelim mi?</legend>
        <p className="clear-both text-muted">İsteğe bağlı. İşaretlemezsen siteyi yine denersin; yalnız süren ve yanlış tıklamaların ölçülür.</p>
        <div className="mt-3 grid gap-x-8 gap-y-4 min-[900px]:grid-cols-[1.35fr_1fr]">
          <dl className="space-y-1.5 text-[0.9rem]" data-test="onay-metni">
            {METIN.map(([baslik, metin]) => (
              <div key={baslik}><dt className="inline font-semibold">{baslik}: </dt><dd className="inline">{metin}</dd></div>
            ))}
          </dl>
          <div className="space-y-2.5">
            <label className="block">
              <span className="font-semibold s18">Deneyenin adı</span>
              <input value={ad} onChange={(e) => setAd(e.target.value)} maxLength={60} autoComplete="off" aria-describedby="deneyen-ad-not"
                className="mt-1 block h-9 w-full cursor-text rounded-[8px] border border-line2 bg-bg px-3 s18 placeholder:text-muted" />
              <span id="deneyen-ad-not" role="status" className="mt-1 block text-[0.85rem] text-muted">
                {onceki ? "İzinlerin önceki kararınla geldi; değiştirebilirsin." : "Siteyi deneyen kişi kendi adını yazsın. Sonuç bu adla tutulur, izin ve göz ayarı bir kez alınır."}
              </span>
            </label>
            <Izin secili={goz} sec={(v) => setElle({ goz: v, ekran: v && ekran })} ad="Göz takibine izin veriyorum" aciklama="Kamera açılır, önce kısa bir ayar yapılır." />
            <Izin secili={ekran} sec={(v) => setElle({ goz, ekran: v })} kapali={!goz} ad="Ekran paylaşımına izin veriyorum" aciklama={goz ? "Yalnız bu sekme. Isı haritası bu karelerin üstüne çizilir." : "Isı haritası için gerekir; göz takibi olmadan istenmez."} />
          </div>
        </div>
      </fieldset>
      {not && <p role="alert" className="mt-3 font-medium text-warn">{not} İzni yeniden işaretleyebilir ya da ölçümsüz başlatabilirsin.</p>}
      <button type="submit" className="dgm dgm-ana mt-4 w-full">
        {goz ? <><Camera aria-hidden />Onaylıyorum, kamerayı aç</> : <><Play aria-hidden />Siteyi ben kurmadım, başlat</>}
      </button>
    </form>
  );
}

function Izin({ secili, sec, kapali, ad, aciklama }: { secili: boolean; sec: (v: boolean) => void; kapali?: boolean; ad: string; aciklama: string }) {
  return (
    <label className={`flex gap-3 rounded-[8px] border p-2.5 ${secili ? "border-primary-ink bg-primary-soft" : "border-line2"}`}>
      <input type="checkbox" checked={secili} disabled={kapali} onChange={(e) => sec(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]" />
      <span>
        <span className={`block font-semibold s18 ${kapali ? "text-muted" : ""}`}>{ad}</span>
        <span className={`block text-[0.85rem] ${secili ? "" : "text-muted"}`}>{aciklama}</span>
      </span>
    </label>
  );
}
