import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, Check, Leaf, Minus, Plus, Search } from "lucide-react";
import { Tabak } from "../../ortak/Tabak";
import { KATEGORILER, URUNLER, kategoriAdi, tl, type KategoriId, type Urun } from "../../veri/menu";
import type { Ayar } from "./ayar";

/* Bu ekranlar yalnız `ayar`a ve kendi girdilerine bakar; önce / sonra karşılaştırması aynı bileşenleri çizer. */

export interface Uye { ad: string; no: string }

export function MenuEkrani({ ayar, kategori, kategoriSec, urunAc }: {
  ayar: Ayar;
  kategori: KategoriId | null;
  kategoriSec: (k: KategoriId | null) => void;
  urunAc: (u: Urun) => void;
}) {
  const [ara, setAra] = useState("");
  const [vejetaryen, setVejetaryen] = useState(false);
  const aranan = ara.trim().toLocaleLowerCase("tr");
  const suzuluyor = ayar.arama && (aranan !== "" || vejetaryen);
  const uygun = URUNLER.filter(
    (u) =>
      // Arama her kategoride arar; seçili kategori sonucu gizlemesin
      (!kategori || (ayar.arama && aranan !== "") || u.kategori === kategori) &&
      (!ayar.arama || ((!vejetaryen || u.vejetaryen) && u.ad.toLocaleLowerCase("tr").includes(aranan))),
  );
  const karolar = ayar.menu === "karo" && !kategori && !suzuluyor;

  return (
    <div>
      <h2 className="text-[1.5em] font-bold leading-tight tracking-tight">Bugün ne yiyorsun?</h2>

      {ayar.arama && (
        <div className="mt-3 flex gap-2">
          <label className="relative flex-1">
            <span className="sr-only">Yemek ara</span>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--cv-soluk)]" />
            <input type="text" className="cv-girdi !pl-9" placeholder="Yemek ara" value={ara} onChange={(e) => setAra(e.target.value)} />
          </label>
          <button type="button" aria-pressed={vejetaryen} className={`cv-sade flex shrink-0 items-center gap-1.5 ${vejetaryen ? "cv-secili" : ""}`} onClick={() => setVejetaryen(!vejetaryen)}>
            <Leaf aria-hidden className="size-4" />Vejetaryen
          </button>
        </div>
      )}

      {ayar.menu === "sekme" && (
        <nav aria-label="Kategoriler" className="mt-3 flex flex-wrap gap-1.5">
          {[null, ...KATEGORILER.map((k) => k.id)].map((k) => (
            <button key={k ?? "hepsi"} type="button" aria-pressed={kategori === k} onClick={() => kategoriSec(k)} className={`cv-sade !min-h-9 !rounded-full !px-[0.9em] !py-[0.3em] text-[0.92em] ${kategori === k ? "cv-secili" : ""}`}>
              {k ? kategoriAdi(k) : "Hepsi"}
            </button>
          ))}
        </nav>
      )}

      {ayar.menu === "karo" && kategori && (
        <button type="button" className="mt-3 flex items-center gap-1.5 font-semibold text-[var(--cv-ana)]" onClick={() => kategoriSec(null)}>
          <ArrowLeft aria-hidden className="size-4" />Bütün kategoriler
        </button>
      )}

      {karolar ? (
        <nav aria-label="Kategoriler" className="mt-4 grid grid-cols-2 gap-3 @4xl:grid-cols-5">
          {KATEGORILER.map((k) => (
            <button key={k.id} type="button" onClick={() => kategoriSec(k.id)} className="rounded-2xl bg-[var(--cv-yuzey)] p-4 text-center text-[1.1em] font-semibold hover:outline-2 hover:outline-[var(--cv-ana)]">
              <Tabak id={URUNLER.find((u) => u.kategori === k.id)!.id} className="mx-auto mb-2 size-20 @4xl:size-28" />
              {k.ad}
            </button>
          ))}
        </nav>
      ) : uygun.length === 0 ? (
        <p className="mt-6 text-[var(--cv-soluk)]">Bu aramaya uyan yemek yok. Aramayı kısaltmayı dene.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-3 @xl:grid-cols-3 @4xl:grid-cols-4 @6xl:grid-cols-6">
          {uygun.map((u) => (
            <li key={u.id}>
              <button type="button" onClick={() => urunAc(u)} className="h-full w-full rounded-2xl bg-[var(--cv-yuzey)] p-3 text-left hover:outline-2 hover:outline-[var(--cv-ana)]">
                <Tabak id={u.id} className="mx-auto mb-2 w-[78%]" />
                <span className="block font-semibold leading-tight">{u.ad}</span>
                <span className="font-mono text-[var(--cv-soluk)]">{tl(u.fiyat)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function GeriDugmesi({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="mb-3 flex items-center gap-1.5 font-semibold text-[var(--cv-ana)]" onClick={onClick}>
      <ArrowLeft aria-hidden className="size-4" />{children}
    </button>
  );
}

export function DetayEkrani({ ayar, urun, adet, setAdet, geri, sepeteEkle, siparisFormu }: {
  ayar: Ayar; urun: Urun; adet: number; setAdet: (n: number) => void; geri: () => void; sepeteEkle: () => void; siparisFormu: ReactNode;
}) {
  return (
    <div>
      <GeriDugmesi onClick={geri}>Menüye dön</GeriDugmesi>
      <div className="@4xl:grid @4xl:grid-cols-2 @4xl:gap-10">
        <div className="grid place-items-center rounded-2xl bg-[var(--cv-yuzey)] p-4"><Tabak id={urun.id} className="size-36 @4xl:size-72" /></div>
        <div>
          <div className="mt-4 flex items-baseline justify-between gap-3 @4xl:mt-0">
            <h2 className="text-[1.5em] font-bold leading-tight tracking-tight">{urun.ad}</h2>
            <p className="font-mono text-[1.3em] font-semibold">{tl(urun.fiyat)}</p>
          </div>
          <p className="mt-1">{urun.aciklama}</p>
          <p className="mt-2 text-[0.94em] text-[var(--cv-soluk)]">{urun.porsiyon}, {urun.kalori} kcal, {urun.sureDk} dakikada hazır</p>
          <p className="text-[0.94em] text-[var(--cv-soluk)]">Alerjen: <b className="font-semibold text-[var(--cv-yazi)]">{urun.alerjen}</b></p>
          {ayar.tekEkran ? (
            <div className="mt-4 space-y-4"><AdetSecici adet={adet} setAdet={setAdet} />{siparisFormu}</div>
          ) : (
            <button type="button" className="cv-ana mt-4 w-full" onClick={sepeteEkle}>Sepete ekle</button>
          )}
        </div>
      </div>
    </div>
  );
}

export function AdetSecici({ adet, setAdet }: { adet: number; setAdet: (n: number) => void }) {
  return (
    <div className="flex items-center gap-3" role="group" aria-label="Adet">
      <button type="button" aria-label="Azalt" aria-disabled={adet <= 1} className="cv-sade grid w-11 place-items-center !p-0 aria-disabled:opacity-45" onClick={() => setAdet(Math.max(1, adet - 1))}><Minus aria-hidden className="size-4" /></button>
      <span aria-live="polite" className="min-w-6 text-center font-mono text-[1.15em] font-semibold">{adet}</span>
      <button type="button" aria-label="Artır" aria-disabled={adet >= 5} className="cv-sade grid w-11 place-items-center !p-0 aria-disabled:opacity-45" onClick={() => setAdet(Math.min(5, adet + 1))}><Plus aria-hidden className="size-4" /></button>
    </div>
  );
}

const DOGRULA = {
  ad: (s: string) => (s.trim().length >= 2 ? null : "Adını yaz, teslimde bu adla çağıracağız."),
  no: (s: string) => {
    const t = s.trim();
    if (/^\d{9}$/.test(t)) return null;
    if (t === "") return "Öğrenci numaranı yaz, 9 rakam.";
    if (/\D/.test(t)) return "Yalnız rakam kullan, ör. 202612345.";
    return t.length < 9 ? `${9 - t.length} rakam daha yaz.` : `${t.length - 9} rakam fazla.`;
  },
};

/** Hızlı üyelik: iki alan, şifre yok. Üye olan bir daha doldurmaz. */
export function SiparisFormu({ uye, tutar, hata, tamam }: { uye: Uye | null; tutar: number; hata: (n: string) => void; tamam: (u: Uye) => void }) {
  const [f, setF] = useState<Uye>(uye ?? { ad: "", no: "" });
  const [bakildi, setBakildi] = useState<Partial<Record<keyof Uye, boolean>>>({});
  const kimlik = useId();
  const kutular = { ad: useRef<HTMLInputElement>(null), no: useRef<HTMLInputElement>(null) };

  const gonder = (e: FormEvent) => {
    e.preventDefault();
    if (uye) return tamam(uye);
    const ilk = (["ad", "no"] as const).find((k) => DOGRULA[k](f[k]));
    if (!ilk) return tamam({ ad: f.ad.trim(), no: f.no.trim() });
    setBakildi({ ad: true, no: true }); // ileti aşağıdaki etkiyle sayılır
    kutular[ilk].current?.focus();
  };

  // Hata: ekranda beliren her ileti bir kez sayılır (alandan çıkınca ya da gönderince). Yazarken değişen metin yeniden sayılmaz.
  const gorunen = { ad: !!bakildi.ad && !!DOGRULA.ad(f.ad), no: !!bakildi.no && !!DOGRULA.no(f.no) };
  const onceki = useRef(gorunen);
  useEffect(() => {
    for (const k of ["ad", "no"] as const) if (gorunen[k] && !onceki.current[k]) hata(`Üyelik formu: ${DOGRULA[k](f[k])}`);
    onceki.current = gorunen;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gorunen.ad, gorunen.no]);

  const alan = (k: keyof Uye, etiket: string, ipucu: string) => {
    const sorun = DOGRULA[k](f[k]);
    const goster = bakildi[k] && sorun;
    return (
      <div>
        <label htmlFor={`${kimlik}${k}`} className="mb-1 block font-semibold">{etiket}</label>
        <span className="relative block">
          <input ref={kutular[k]} id={`${kimlik}${k}`} type="text" inputMode={k === "no" ? "numeric" : undefined} autoComplete="off" className={`cv-girdi ${goster ? "!border-[var(--cv-hata)]" : ""}`} value={f[k]} aria-invalid={!!goster} aria-describedby={`${kimlik}${k}i`} onChange={(e) => setF({ ...f, [k]: e.target.value })} onBlur={() => f[k] && setBakildi((b) => ({ ...b, [k]: true }))} />
          {!sorun && <Check aria-hidden className="absolute right-3 top-1/2 size-5 -translate-y-1/2 text-[var(--cv-ana)]" />}
        </span>
        <p id={`${kimlik}${k}i`} className={`mt-1 text-[0.9em] ${goster ? "text-[var(--cv-hata)]" : "text-[var(--cv-soluk)]"}`}>{goster || ipucu}</p>
      </div>
    );
  };

  return (
    <form onSubmit={gonder} noValidate autoComplete="off" className="space-y-3">
      {uye ? <p>Siparişi <b>{uye.ad}</b> olarak veriyorsun.</p> : <>{alan("ad", "Adın", "Teslimde bu adla çağıracağız.")}{alan("no", "Öğrenci numaran", "9 rakam, ör. 202612345. Şifre gerekmez.")}</>}
      <button type="submit" className="cv-ana w-full">{uye ? "Siparişi tamamla" : "Üye ol ve siparişi tamamla"}, {tl(tutar)}</button>
    </form>
  );
}
