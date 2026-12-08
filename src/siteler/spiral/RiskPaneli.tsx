import { Banknote, Clock3, Gauge, ListPlus, Smile } from "lucide-react";
import { ILK_HAFTA, RISKLER, RISK_ADI, SEVIYE_ADI, seviye, type Proje, type RiskId } from "./risk";

const IKON: Record<RiskId, typeof Gauge> = { performans: Gauge, butce: Banknote, memnuniyet: Smile, gereksinim: ListPlus, zaman: Clock3 };
const KISA: Record<RiskId, string> = { performans: "Performans", butce: "Bütçe", memnuniyet: "Memnuniyet", gereksinim: "Gereksinim", zaman: "Zaman" };

/** Dar alanda beş sütunlu şerit, geniş alanda tam adlı liste. Renk her zaman kelimeyle birlikte. */
export function RiskPaneli({ proje, liste = false }: { proje: Proje; liste?: boolean }) {
  return (
    <section aria-label="Risk yönetimi paneli">
      <ul className={liste ? "space-y-2.5" : "grid grid-cols-5 gap-1.5"}>
        {RISKLER.map((r) => {
          const n = proje.riskler[r];
          const s = seviye(n);
          const Ikon = IKON[r];
          return (
            <li key={r} data-risk={r} data-seviye={s} className={liste ? "" : "min-w-0"}>
              <p className={`flex items-center gap-1 ${liste ? "justify-between text-[0.8rem]" : "text-[0.66rem]"}`}>
                <span className="flex min-w-0 items-center gap-1">
                  <Ikon aria-hidden className={liste ? "size-4 shrink-0" : "hidden size-3 shrink-0 @xl:block"} />
                  <span className="truncate">{liste ? RISK_ADI[r] : KISA[r]}</span>
                </span>
                {liste && <b style={{ color: `var(--sp-${s})` }}>{SEVIYE_ADI[s]}</b>}
              </p>
              <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-[#e3ddf0]">
                <div className="h-full origin-left rounded-full transition-transform duration-300" style={{ transform: `scaleX(${n / 100})`, background: `var(--sp-${s}-dolgu)` }} />
              </div>
              {!liste && <b className="text-[0.66rem]" style={{ color: `var(--sp-${s})` }}>{SEVIYE_ADI[s]}</b>}
            </li>
          );
        })}
      </ul>
      <p className={`${liste ? "mt-4 border-t border-[var(--sp-cizgi)] pt-3 text-[0.8rem]" : "mt-1 text-[0.7rem]"} text-[var(--sp-soluk)]`}>
        Harcanan <b className="font-mono text-[var(--sp-murekkep)]">{proje.harcanan}/{proje.butce}</b> bin ₺ · Süre{" "}
        <b className="font-mono text-[var(--sp-murekkep)]">{proje.hafta}</b> hafta{proje.hafta > ILK_HAFTA && ` (+${proje.hafta - ILK_HAFTA})`} · simülasyon değeri
      </p>
    </section>
  );
}
