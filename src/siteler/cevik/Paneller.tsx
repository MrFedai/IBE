import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import { URUNLER } from "../../veri/menu";
import { DetayEkrani, MenuEkrani, SiparisFormu } from "./Ekranlar";
import { PALET_ADI, SECENEKLER, YAZI_ADI, ayniMi, type Ayar, type Secenek, type Surum } from "./ayar";

const bos = () => {};

export const cvNitelik = (a: Ayar) => ({ "data-tema": a.tema, "data-palet": a.palet, "data-yazi": a.yazi });

/** Dar alanda alttan açılır, genişte ortalanır. Esc ve ✕ kapatır. */
export function Levha({ baslik, kapat, children }: { baslik: string; kapat: () => void; children: ReactNode }) {
  const kutu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const once = document.activeElement as HTMLElement | null;
    kutu.current?.focus();
    return () => once?.focus?.();
  }, []);
  return (
    <div className="absolute inset-0 z-20 flex items-end bg-black/45 @4xl:items-center @4xl:justify-center" data-gecerli onClick={(e) => e.target === e.currentTarget && kapat()}>
      <motion.div
        ref={kutu}
        tabIndex={-1}
        role="dialog"
        aria-label={baslik}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
        onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); kapat(); } }}
        className="max-h-[92%] w-full overflow-y-auto rounded-t-2xl bg-[var(--cv-zemin)] p-5 outline-none @4xl:w-[46rem] @4xl:rounded-2xl"
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[1.25em] font-bold tracking-tight">{baslik}</h2>
          <button type="button" aria-label="Kapat" className="grid size-11 place-items-center rounded-xl hover:bg-[var(--cv-yuzey)]" onClick={kapat}><X aria-hidden className="size-5" /></button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}

/** Verilen ayarla çizilmiş gerçek ekranın küçültülmüş hali */
function Onizleme({ ad, ayar, ekran }: { ad: string; ayar: Ayar; ekran: Surum["ekran"] }) {
  return (
    <figure className="min-w-0">
      <figcaption className="mb-1 font-semibold">{ad}</figcaption>
      <div inert className="relative h-64 overflow-hidden rounded-xl border-2 border-[var(--cv-cizgi)] @4xl:h-80">
        <div className="@container absolute left-0 top-0 w-[200%] origin-top-left scale-50">
          <div className="cv h-[40rem] overflow-hidden p-5" {...cvNitelik(ayar)}>
            {ekran === "menu" ? (
              <MenuEkrani ayar={ayar} kategori={null} kategoriSec={bos} urunAc={bos} />
            ) : (
              <DetayEkrani ayar={ayar} urun={URUNLER[2]} adet={1} setAdet={bos} geri={bos} sepeteEkle={bos} siparisFormu={<SiparisFormu uye={null} tutar={URUNLER[2].fiyat} hata={bos} tamam={bos} />} />
            )}
          </div>
        </div>
      </div>
    </figure>
  );
}

export function Karsilastirma({ once, sonra, ekran }: { once: Ayar; sonra: Ayar; ekran: Surum["ekran"] }) {
  return (
    <div className="grid grid-cols-2 gap-3" data-test="once-sonra">
      <Onizleme ad="Önce" ayar={once} ekran={ekran} />
      <Onizleme ad="Sonra" ayar={sonra} ekran={ekran} />
    </div>
  );
}

export function GeriBildirimLevhasi({ ayar, gonderildi, kabul, kapat }: { ayar: Ayar; gonderildi: (s: Secenek) => void; kabul: (s: Secenek, yeni: Ayar) => void; kapat: () => void }) {
  const [secili, setSecili] = useState<Secenek | null>(null);
  const yeni = secili?.uygula(ayar);

  if (!secili || !yeni)
    return (
      <Levha baslik="Neyi değiştirelim?" kapat={kapat}>
        <ul className="space-y-2">
          {SECENEKLER.map((s) => (
            <li key={s.id}>
              <button type="button" className="cv-sade flex w-full items-center justify-between text-left" onClick={() => { setSecili(s); gonderildi(s); }}>
                {s.metin}<ChevronRight aria-hidden className="size-4 shrink-0" />
              </button>
            </li>
          ))}
        </ul>
      </Levha>
    );

  if (ayniMi(yeni, ayar))
    return (
      <Levha baslik="Bu değişiklik zaten yapıldı" kapat={kapat}>
        <p className="mb-4">“{secili.metin}” isteğin sonraki döngü için not edildi.</p>
        <button type="button" className="cv-ana w-full" onClick={kapat}>Tamam</button>
      </Levha>
    );

  return (
    <Levha baslik="Yeni sürüm hazır" kapat={kapat}>
      <p className="mb-3">{secili.degisen}</p>
      <Karsilastirma once={ayar} sonra={yeni} ekran={secili.ekran} />
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" className="cv-sade" onClick={kapat}>Eskisi kalsın</button>
        <button type="button" className="cv-ana" onClick={() => kabul(secili, yeni)}>Yenisini kullan</button>
      </div>
    </Levha>
  );
}

export function SurumLevhasi({ surumler, kullanilan, don, kapat }: { surumler: Surum[]; kullanilan: number; don: (i: number) => void; kapat: () => void }) {
  const [i, setI] = useState(kullanilan);
  const s = surumler[i];
  return (
    <Levha baslik="Sürümler" kapat={kapat}>
      <div role="group" aria-label="Sürüm seç" className="mb-3 flex flex-wrap gap-1.5">
        {surumler.map((_, n) => (
          <button key={n} type="button" aria-pressed={n === i} className={`cv-sade !min-h-9 !py-1 ${n === i ? "cv-secili" : ""}`} onClick={() => setI(n)}>Sürüm {n + 1}</button>
        ))}
      </div>
      <p className="font-semibold">{i === 0 ? s.neden : `Geri bildirim: “${s.neden}”`}</p>
      <p className="mb-3 text-[var(--cv-soluk)]">{s.degisen}</p>
      {i === 0 ? (
        <p>Karşılaştırma için geri bildirim gönder; her kabul edilen değişiklik yeni bir sürüm açar.</p>
      ) : (
        <Karsilastirma once={s.once} sonra={s.ayar} ekran={s.ekran} />
      )}
      {surumler.length > 1 && <button type="button" className="cv-sade mt-4 w-full" onClick={() => don(i)}>Sürüm {i + 1} ile devam et</button>}
    </Levha>
  );
}

export function TercihLevhasi({ ayar, degistir, kapat }: { ayar: Ayar; degistir: (a: Ayar) => void; kapat: () => void }) {
  const grup = <T extends string | number>(ad: string, deger: T, secenekler: [T, string][], sec: (v: T) => void) => (
    <fieldset>
      <legend className="mb-1.5 font-semibold">{ad}</legend>
      <div className="flex flex-wrap gap-2">
        {secenekler.map(([v, etiket]) => (
          <button key={v} type="button" aria-pressed={v === deger} className={`cv-sade flex-1 ${v === deger ? "cv-secili" : ""}`} onClick={() => sec(v)}>{etiket}</button>
        ))}
      </div>
    </fieldset>
  );
  return (
    <Levha baslik="Tercihler" kapat={kapat}>
      <div className="space-y-4">
        {grup("Tema", ayar.tema, [["acik", "Açık"], ["koyu", "Koyu"]], (tema) => degistir({ ...ayar, tema }))}
        {grup("Yazı boyutu", ayar.yazi, YAZI_ADI.map((a, i) => [i as Ayar["yazi"], a]), (yazi) => degistir({ ...ayar, yazi }))}
        {grup("Renk", ayar.palet, Object.entries(PALET_ADI) as [Ayar["palet"], string][], (palet) => degistir({ ...ayar, palet }))}
        {grup("Menü", ayar.menu, [["sekme", "Sekmeler"], ["karo", "Büyük karolar"]], (menu) => degistir({ ...ayar, menu }))}
      </div>
    </Levha>
  );
}
