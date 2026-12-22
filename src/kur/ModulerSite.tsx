import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Gorunum } from "../canli/paket";
import { Menu, Search } from "lucide-react";
import { BANT, DURUM_RENGI, KONULAR, METIN, RENKLER, YAZILAR, type Konu, type Oge, type Secim } from "./secenekler";
import { Resim } from "./cizim/Resim";
import "./site.css";

/**
 * Açılışta hiçbir görevin hedefi görünmez: kullanıcı menüden ya da aramadan geçmek zorunda kalır. Teslim görevine bağlıdır, ara testte
 * değişmez (site testten teste aynı); öteki hedefler bölümünün ilk öğesi değildir (kur.test.ts).
 */
export const oneCikanlar = (k: Konu): Oge[] =>
  k.bolumler.filter((b) => !b.ogeler.some((o) => o.ad === k.gorevler[2].hedef)).map((b) => b.ogeler[0]!);

export const ACILIS = "Öne çıkanlar";

/** Türkçe harf yazılamayan klavyede de bulunsun: "ayakkabi" = "Ayakkabı" */
const sade = (s: string) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i").trim();
/** Bölüm adı da aranır: görevdeki "tatlı", "spor", "yazılım" hiçbir öğenin adında geçmez */
export const ara = (k: Konu, aranan: string): Oge[] => k.bolumler.flatMap((b) => b.ogeler.filter((o) => [o.ad, b.ad].some((ad) => sade(ad).includes(sade(aranan)))));

interface Ozellik {
  secim: Secim;
  /** Geçerli görevi bitiren öğe; verilmezse teslim görevininki */
  hedef?: string;
  gorevde?: boolean;
  tamam?: () => void;
  /** Listede görünen değişti: bölüm adı ya da arama */
  bolumAcildi?: (ad: string) => void;
  /** Canlı yansıtma: açık bölüm ve arama dışarıdan (izleyici) ya da dışarıya (takım) */
  gorunum?: Gorunum;
  gorunumDegisti?: (g: Gorunum) => void;
}

/** Kurulan site. Açılıp kapanan modül (tanıtım, arama, bant, görsel) işaretlemeden çıkar; ötekiler yalnız CSS ile ayrılır (site.css). */
export function ModulerSite({ secim, hedef = KONULAR[secim.konu].gorevler[2].hedef, gorevde = false, tamam, bolumAcildi, gorunum, gorunumDegisti }: Ozellik) {
  const konu: Konu = KONULAR[secim.konu];
  const renk = RENKLER[secim.renk];
  const [bolumIc, setBolum] = useState<string | null>(null);
  const [arananIc, setAranan] = useState("");
  const bolum = gorunum ? gorunum.bolum : bolumIc;
  const aranan = gorunum ? gorunum.aranan : arananIc;
  const [menuIc, setMenu] = useState(false);
  const hamburger = secim.menu === "hamburger";
  const menuAcik = hamburger && !!(gorunum ? gorunum.menuAcik : menuIc);
  const menuDugmesi = useRef<HTMLButtonElement>(null);
  useEffect(() => gorunumDegisti?.({ bolum: bolumIc, aranan: arananIc, ...(menuAcik && { menuAcik }) }), [bolumIc, arananIc, menuAcik, gorunumDegisti]);
  const [durum, setDurum] = useState<string | null>(null);
  const araniyor = secim.arama === "var" && sade(aranan) !== "";
  const acik = araniyor ? undefined : konu.bolumler.find((b) => b.ad === bolum);
  const ogeler = araniyor ? ara(konu, aranan) : acik?.ogeler ?? oneCikanlar(konu);
  const baslik = araniyor ? `"${aranan.trim()}" için ${ogeler.length ? `${ogeler.length} sonuç` : "sonuç yok"}` : acik?.ad ?? ACILIS;

  const gorunen = (arama: string) => (sade(arama) ? `Arama: ${arama.trim()}` : bolum ?? ACILIS);
  /** Hamburger: açılan liste sitenin üstüne gelir; ısı haritası onu ayrı görünüm sayar */
  const menuAyarla = (ac: boolean) => { setMenu(ac); bolumAcildi?.(ac ? "Menü açık" : gorunen(aranan)); };
  const bolumAc = (ad: string) => { setBolum(ad); setAranan(""); setDurum(null); setMenu(false); bolumAcildi?.(ad); menuDugmesi.current?.focus(); };
  const arat = (yeni: string) => { setAranan(yeni); setDurum(null); setMenu(false); bolumAcildi?.(gorunen(yeni)); };
  const al = (o: Oge) => {
    if (o.yok) return bildir(`${o.ad}: ${konu.durumlar[1].toLocaleLowerCase("tr")}.`, false);
    bildir(`${o.ad} ${konu.oldu}`, o.ad === hedef);
    if (o.ad === hedef) tamam?.();
  };
  const bildir = (ileti: string, istenen: boolean) => setDurum(gorevde && !istenen ? `${ileti} Görevde istenen bu değil, aramayı sürdür.` : ileti);

  return (
    <div
      className="ms"
      data-boyut={secim.boyut}
      data-durum={secim.durum}
      data-menu={secim.menu}
      data-tanitim={secim.tanitim}
      data-duzen={secim.duzen}
      data-dokunma={secim.dokunma}
      data-kart={secim.kart}
      data-dugme={secim.dugme}
      style={{ "--ms-ana": renk.ana, "--ms-acik": renk.acik, "--ms-metin": METIN.ana, "--ms-soluk": METIN.soluk, "--ms-bant": BANT, "--ms-var": DURUM_RENGI.var, "--ms-yok": DURUM_RENGI.yok, fontFamily: `${YAZILAR[secim.yazi].aile}, system-ui, sans-serif` } as CSSProperties}
    >
      <div className="ms-ic">
        {secim.kampanya === "var" && (
          <button type="button" className="ms-kampanya" data-bolge="kampanya" data-yanlis="Görevle ilgisiz kampanya" onClick={() => bildir(konu.kampanya.kosul, false)}>{konu.kampanya.ad}</button>
        )}
        <div className="ms-bas">
          <p className="ms-logo" data-bolge="logo"><konu.Simge aria-hidden />{konu.site}</p>
          <nav className="ms-menu" data-bolge="menu" data-acik={menuAcik || undefined} aria-label={`${konu.site} menüsü`}
            onKeyDown={(e) => { if (menuAcik && e.key === "Escape") { e.stopPropagation(); menuAyarla(false); menuDugmesi.current?.focus(); } }}>
            {hamburger && <button ref={menuDugmesi} type="button" className="ms-ac" aria-label="Menü" aria-expanded={menuAcik} onClick={() => menuAyarla(!menuAcik)}><Menu aria-hidden /></button>}
            {(!hamburger || menuAcik) && konu.bolumler.map((b) => (
              <button key={b.ad} type="button" aria-label={b.ad} aria-pressed={b === acik} data-yanlis={b.ogeler.some((o) => o.ad === hedef) ? undefined : "Görevde olmayan bölüm"} onClick={() => bolumAc(b.ad)}>
                {(secim.menu === "simge" || secim.menu === "alt") && <b.Simge aria-hidden />}{secim.menu !== "simge" && b.ad}
              </button>
            ))}
          </nav>
        </div>
        <div className="ms-govde">
          {secim.arama === "var" && (
            <label className="ms-arama" data-bolge="arama">
              <Search aria-hidden />
              <input type="search" aria-label={`${konu.site} içinde ara`} placeholder="Ara" autoComplete="off" value={aranan} onChange={(e) => arat(e.target.value)} />
            </label>
          )}
          {secim.tanitim !== "yok" && (
            <div className="ms-tanitim" data-bolge="tanitim">
              <div>
                <p className="ms-slogan">{konu.slogan}</p>
                <p>{konu.tanitim}</p>
              </div>
              {secim.tanitim === "buyuk" && <span className="ms-resim" style={{ background: konu.resim.zemin }}><Resim cizim={konu.resim} /></span>}
            </div>
          )}
          <section className="ms-liste" aria-label={baslik}>
            <p className="ms-bolum">{baslik}</p>
            <p role="status" className="ms-durum">{durum}</p>
            <ul>
              {ogeler.map((o) => (
                <li key={o.ad}>
                  {secim.kart !== "yazi" && <span className="ms-gorsel" data-bolge="gorsel" style={{ background: o.cizim.zemin }}><Resim cizim={o.cizim} /></span>}
                  <p className="ms-baslik" data-bolge="baslik">{o.ad}</p>
                  <p className="ms-aciklama" data-bolge="aciklama">{o.aciklama}</p>
                  <div className="ms-alt">
                    <p className="ms-fiyat" data-bolge="fiyat">
                      {o.fiyat}
                      {/* "Yalnız renk": durum yalnız noktanın renginde (bilinçli kusur, Etkinlik 2'nin gizli ihtiyacı) */}
                      <span className="ms-hal" data-yok={o.yok ? "" : undefined}><i aria-hidden />{secim.durum === "yazi" && konu.durumlar[o.yok ? 1 : 0]}</span>
                    </p>
                    <button type="button" className="ms-ana" data-bolge="ana-dugme" aria-label={`${konu.dugme}: ${o.ad}`} data-yanlis={o.ad === hedef ? undefined : "Görevde olmayan öğe"} onClick={() => al(o)}>
                      {secim.dugme === "simge" ? <konu.DugmeSimge aria-hidden /> : konu.dugme}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
