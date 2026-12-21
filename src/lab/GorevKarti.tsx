import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useLab } from "../olcum/baglam";
import { TASARIM_ADI, onerilenSira, sonlandi, sureYaz, type TasarimId } from "../olcum/durum";
import { useTelefon } from "../ortak/telefon";

const PUANLAR = ["Çok kötü", "Kötü", "Orta", "İyi", "Çok iyi"];

/** Sitenin altında duran laboratuvar kartı: başlat, sürdür, puanla. Site etkinken görünmez. */
export function GorevKarti({ id, puanlandi }: { id: TasarimId; puanlandi: () => void }) {
  const { d, gonder } = useLab();
  const o = d.olcumler[id];
  const sira = onerilenSira(d.katilimciNo);
  const siradaki = sira.find((t) => !sonlandi(d.olcumler[t]));
  const git = useNavigate();
  const { pathname } = useLocation();
  const telefon = useTelefon();
  /** Geniş ekranda görev tek sitede, tam genişlikte yapılır; yan yana görünüm yalnız genel bakıştır. */
  const tamAc = (t: TasarimId) => { if (!telefon && pathname !== `/tasarim/${t}`) git(`/tasarim/${t}`); };
  const baslat = () => { gonder({ tip: "gorevBaslat", id, simdi: Date.now() }); tamAc(id); };

  if (o.durum === "hazir") {
    const oneri = d.aktif === null && siradaki === id;
    return (
      <Kart>
        {/* Görev metni üst çubukta; burada tekrarlanmaz, kart siteyi az örter */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-[0.85rem] s12">Önerilen sıra: <b className="font-semibold">{sira.indexOf(id) + 1}</b></p>
          <button type="button" className={`dgm flex-1 ${oneri ? "dgm-ana" : ""}`} onClick={baslat}><Play aria-hidden />Görevi başlat</button>
        </div>
      </Kart>
    );
  }
  if (o.durum === "askida")
    return (
      <Kart>
        <p className="font-semibold s18">Görev {sureYaz(o.birikenMs)} süresinde askıda</p>
        <div className="mt-3 flex gap-2 sunum:flex-wrap">
          <button type="button" className="dgm" onClick={() => gonder({ tip: "birak", id, simdi: Date.now() })}>Görevi bırak</button>
          <button type="button" className="dgm flex-1" onClick={baslat}><Play aria-hidden />Kaldığı yerden sürdür</button>
        </div>
      </Kart>
    );
  if (sonlandi(o) && o.memnuniyet === null)
    return (
      <Kart>
        <p className="font-semibold s18">{o.durum === "bitti" ? `Siparişi ${sureYaz(o.birikenMs)} sürede tamamladın.` : "Görevi bıraktın."}</p>
        <p className="mt-0.5 text-[0.85rem] s18">{TASARIM_ADI[id]} tasarımını kullanmaktan ne kadar memnun kaldın?</p>
        <div role="group" aria-label="Memnuniyet puanı" className="mt-3 grid grid-cols-5 gap-1.5 sunum:grid-cols-[repeat(auto-fit,minmax(4.6rem,1fr))]">
          {PUANLAR.map((ad, i) => (
            <button key={ad} type="button" className="dgm !h-auto flex-col !gap-0 !rounded-[8px] !whitespace-normal !px-1 py-1.5" onClick={() => { gonder({ tip: "puan", id, puan: i + 1 }); puanlandi(); }}>
              <span className="tabular-nums text-[1.2rem] font-semibold s18">{i + 1}</span>
              <span className="text-[0.7rem] text-muted s18">{ad}</span>
            </button>
          ))}
        </div>
      </Kart>
    );
  if (d.etkinlik !== "calisiyor")
    return (
      <Kart>
        <p className="font-semibold s18">Etkinlik duraklatıldı</p>
        <p className="mt-0.5 text-[0.8rem] text-muted s12">{!sonlandi(o) ? "Saat durdu, site olduğu gibi bekliyor." : d.aktif ? `${TASARIM_ADI[d.aktif]} görevi yarım; bu sitede o bitince gezebilirsin.` : "Sürdürünce bu sitede serbestçe gezebilirsin."}</p>
        <div className="mt-3 flex gap-2 sunum:flex-wrap">
          {!sonlandi(o) && <button type="button" className="dgm" onClick={() => gonder({ tip: "birak", id, simdi: Date.now() })}>Görevi bırak</button>}
          <button type="button" className={`dgm flex-1 ${sonlandi(o) ? "" : "dgm-ana"}`} onClick={() => { gonder({ tip: "etkinlikBaslat", simdi: Date.now() }); tamAc(d.aktif ?? id); }}><Play aria-hidden />{sonlandi(o) && d.aktif ? `Sürdür: ${TASARIM_ADI[d.aktif]}` : "Sürdür"}</button>
        </div>
      </Kart>
    );
  return null;
}

function Kart({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 z-40 flex items-end p-4 sunum:p-2">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }} className="kart mx-auto w-full max-w-[32rem] p-3 sunum:max-h-full sunum:overflow-y-auto sunum:p-3 shadow-xl">
        {children}
      </motion.div>
    </div>
  );
}
