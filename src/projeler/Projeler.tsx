import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Columns3, Download, FileText, FolderOpen, Maximize2 } from "lucide-react";
import { ORNEK_ADI } from "../olcum/durum";
import projeler from "virtual:projeler";

const YUKLE = "https://github.com/MrFedai/IBE/upload/dev/public/projeler";
const REHBER = "https://github.com/MrFedai/IBE/blob/dev/public/projeler/OKU.md";

export const adres = (klasor: string, dosya: string) => `./projeler/${[klasor, ...dosya.split("/")].map(encodeURIComponent).join("/")}`;
const baslik = (klasor: string) => klasor.replace(/[-_]+/g, " ").replace(/(^|\s)\p{L}/gu, (h) => h.toLocaleUpperCase("tr"));

/** Davetlilerin depoya eklediği sunum ve projeler */
export function Projeler() {
  const [secim, setSecim] = useState({ proje: 0, dosya: 0 });
  const proje = projeler[secim.proje];
  const dosya = proje?.dosyalar[secim.dosya];

  if (!proje || !dosya)
    return (
      <main className="grid flex-1 place-items-center p-6">
        <div className="max-w-lg text-center">
          <FolderOpen aria-hidden className="mx-auto size-10 text-muted" />
          <h2 className="sayfa-baslik mt-3 text-[2rem]">Henüz proje eklenmedi</h2>
          <p className="mt-1 text-muted">Davet edilenler kendi klasörünü GitHub'a yükler; bu bilgisayarda depo güncellenince burada görünür.</p>
          <Ekle className="mt-4 justify-center" />
          <Ornek className="mt-6 border-t border-line pt-4" />
        </div>
      </main>
    );

  const yol = adres(proje.klasor, dosya);
  return (
    <main className="flex min-h-0 flex-1 flex-col gap-3 p-3 min-[900px]:grid min-[900px]:grid-cols-[20rem_1fr]">
      <nav aria-label="Projeler" className="kart flex min-h-0 flex-col p-3">
        <h2 className="text-[1.15rem] font-bold s18">Projeler <span className="tabular-nums text-[0.9rem] text-muted s18">{projeler.length}</span></h2>
        <ul className="mt-2 min-h-0 flex-1 space-y-1 overflow-y-auto">
          {projeler.map((p, i) => (
            <li key={p.klasor}>
              <button type="button" aria-pressed={i === secim.proje} onClick={() => setSecim({ proje: i, dosya: 0 })} className={`w-full rounded-[8px] px-3 py-2 text-left hover:bg-surface2 s18 ${i === secim.proje ? "bg-primary-soft font-semibold" : ""}`}>{baslik(p.klasor)}</button>
              {i === secim.proje && p.dosyalar.length > 1 && (
                <ul className="mb-2 ml-3 border-l border-line pl-2 text-[0.82rem]">
                  {p.dosyalar.map((d, n) => (
                    <li key={d}><button type="button" aria-pressed={n === secim.dosya} onClick={() => setSecim({ proje: i, dosya: n })} className={`w-full break-all rounded-[8px] px-2 py-1.5 text-left hover:bg-surface2 s18 ${n === secim.dosya ? "text-primary-ink" : "text-muted"}`}>{d}</button></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Ornek className="mt-3 border-t border-line pt-3" />
        <Ekle className="mt-3 border-t border-line pt-3" />
      </nav>
      <section aria-label={`${baslik(proje.klasor)}: ${dosya}`} className="kart flex min-h-[70dvh] min-w-0 flex-col overflow-hidden min-[900px]:min-h-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2">
          <p className="min-w-0 truncate"><b className="s18">{baslik(proje.klasor)}</b> <span className="text-muted">{dosya}</span></p>
          <div className="flex gap-2">
            <a className="dgm" href={yol} download><Download aria-hidden />İndir</a>
            <button type="button" className="dgm" onClick={() => document.getElementById("proje-gosterim")?.requestFullscreen?.().catch(() => {})}><Maximize2 aria-hidden />Tam ekran</button>
          </div>
        </div>
        <div id="proje-gosterim" className="min-h-0 flex-1 bg-surface"><Gosterim key={yol} yol={yol} dosya={dosya} /></div>
      </section>
    </main>
  );
}

export function Gosterim({ yol, dosya }: { yol: string; dosya: string }) {
  const sinif = "h-full min-h-[60dvh] w-full min-[900px]:min-h-0";
  if (/\.(png|jpe?g|webp|gif|svg)$/i.test(dosya)) return <img src={yol} alt={dosya} className={`${sinif} object-contain`} />;
  if (/\.(mp4|webm)$/i.test(dosya)) return <video src={yol} controls className={sinif} />;
  if (/\.pdf$/i.test(dosya)) return <iframe src={yol} title={dosya} className={sinif} />;
  // Başkasının kodu yalıtılmış çalışır: laboratuvarın ölçümlerine ve sayfasına erişemez.
  // Bağlantılar yeni sekmede normal açılır; projenin kendi sayfası orada da yalıtık kalır (arac/projeler.ts, YALITIM).
  if (/\.html?$/i.test(dosya)) return <iframe src={yol} title={dosya} sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" className={`${sinif} bg-white`} />;
  if (/\.(txt|md|csv)$/i.test(dosya)) return <Metin yol={yol} />;
  return (
    <div className="grid h-full min-h-[60dvh] place-items-center p-6 text-center min-[900px]:min-h-0">
      <p><FileText aria-hidden className="mx-auto mb-2 size-9 text-muted" />Bu dosya türü tarayıcıda açılmaz. İndirip kendi programında aç.</p>
    </div>
  );
}

/** Sunucu metin dosyasında karakter kümesi bildirmediği için iframe Türkçe harfleri bozar; fetch her zaman UTF-8 okur. */
function Metin({ yol }: { yol: string }) {
  const [metin, setMetin] = useState<string | null>(null);
  useEffect(() => {
    let iptal = false;
    fetch(yol)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .catch(() => "Dosya okunamadı. İndirip açmayı dene.")
      .then((m) => { if (!iptal) setMetin(m); });
    return () => { iptal = true; };
  }, [yol]);
  return (
    <div className="h-full overflow-y-auto whitespace-pre-wrap break-words p-5 text-[1rem]">
      {metin === null ? "Açılıyor…" : metin.split(/(https?:\/\/[^\s<>"')]+)/).map((p, i) => (i % 2 ? <a key={i} href={p} target="_blank" rel="noreferrer" className="text-primary-ink underline">{p}</a> : p))}
    </div>
  );
}

/** Hazır üç site (önceden ilk etkinlik): girişte kartı yok, buradan açılır */
const Ornek = ({ className }: { className: string }) => (
  <div className={className} data-test="ornek-siteler">
    <p className="font-semibold s18">{ORNEK_ADI}</p>
    <p className="mt-0.5 text-[0.85rem] text-muted">Aynı yemek siparişi Şelale, Spiral ve Çevik arayüzünde; süre, hata ve memnuniyet ölçülür.</p>
    <Link to="/tasarimlar" className="dgm mt-2"><Columns3 aria-hidden />Örnek siteleri aç</Link>
  </div>
);

const Ekle = ({ className }: { className: string }) => (
  <p className={`flex flex-wrap gap-2 ${className}`}>
    <a className="dgm" href={YUKLE} target="_blank" rel="noreferrer">Proje ekle</a>
    <a className="dgm" href={REHBER} target="_blank" rel="noreferrer">Nasıl eklenir?</a>
  </p>
);
