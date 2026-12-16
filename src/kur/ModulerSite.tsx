import { useState, type CSSProperties } from "react";
import { KONULAR, METIN, RENKLER, YAZILAR, type Konu, type Oge, type Secim } from "./secenekler";
import "./site.css";

/** Açılışta görevdeki bölümden ürün gösterilmez: kullanıcı menüden geçmek zorunda kalır. */
export const oneCikanlar = (k: Konu): Oge[] =>
  k.bolumler.filter((b) => !b.ogeler.some((o) => o.ad === k.hedef)).map((b) => b.ogeler[0]!);

export const ACILIS = "Öne çıkanlar";

/** Kurulan site. Yerleşimler yalnız CSS ile ayrılır (site.css), işaretleme ve `data-bolge` adları hep aynıdır. */
export function ModulerSite({ secim, gorevde = false, tamam, bolumAcildi }: { secim: Secim; gorevde?: boolean; tamam?: () => void; bolumAcildi?: (ad: string) => void }) {
  const konu: Konu = KONULAR[secim.konu];
  const renk = RENKLER[secim.renk];
  const [bolum, setBolum] = useState<string | null>(null);
  const [son, setSon] = useState<string | null>(null);
  const acik = konu.bolumler.find((b) => b.ad === bolum);
  const ogeler = acik?.ogeler ?? oneCikanlar(konu);

  const bolumAc = (ad: string) => { setBolum(ad); setSon(null); bolumAcildi?.(ad); };
  const al = (ad: string) => { setSon(ad); if (ad === konu.hedef) tamam?.(); };

  return (
    <div
      className="ms"
      data-yerlesim={secim.yerlesim}
      style={{ "--ms-ana": renk.ana, "--ms-acik": renk.acik, "--ms-metin": METIN.ana, "--ms-soluk": METIN.soluk, fontFamily: `${YAZILAR[secim.yazi].aile}, system-ui, sans-serif` } as CSSProperties}
    >
      <div className="ms-ic">
        <p className="ms-logo" data-bolge="logo"><konu.Simge aria-hidden />{konu.site}</p>
        <nav className="ms-menu" data-bolge="menu" aria-label={`${konu.site} menüsü`}>
          {konu.bolumler.map((b) => (
            <button key={b.ad} type="button" aria-pressed={b.ad === bolum} data-yanlis={b.ogeler.some((o) => o.ad === konu.hedef) ? undefined : "Görevde olmayan bölüm"} onClick={() => bolumAc(b.ad)}>{b.ad}</button>
          ))}
        </nav>
        <div className="ms-tanitim" data-bolge="tanitim">
          <div>
            <p className="ms-slogan">{konu.slogan}</p>
            <p>{konu.tanitim}</p>
          </div>
          <konu.Simge aria-hidden />
        </div>
        <section className="ms-liste" aria-label={acik?.ad ?? ACILIS}>
          <p className="ms-bolum">{acik?.ad ?? ACILIS}</p>
          <p role="status" className="ms-durum">
            {son && `${son} ${konu.oldu}`}{son && gorevde && son !== konu.hedef && " Görevde istenen bu değil, aramayı sürdür."}
          </p>
          <ul>
            {ogeler.map((o) => (
              <li key={o.ad}>
                <span className="ms-gorsel" data-bolge="gorsel"><o.Simge aria-hidden strokeWidth={1.4} /></span>
                <p className="ms-baslik" data-bolge="baslik">{o.ad}</p>
                <p className="ms-aciklama" data-bolge="aciklama">{o.aciklama}</p>
                <p className="ms-fiyat" data-bolge="fiyat">{o.fiyat}</p>
                <button type="button" className="ms-ana" data-bolge="ana-dugme" aria-label={`${konu.dugme}: ${o.ad}`} data-yanlis={o.ad === konu.hedef ? undefined : "Görevde olmayan öğe"} onClick={() => al(o.ad)}>{konu.dugme}</button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
