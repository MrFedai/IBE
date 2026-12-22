import type { ReactNode } from "react";
import { sureYaz } from "../olcum/durum";
import { karsilananTur, type Takim, type TestSonucu } from "./durum";
import { IHTIYACLAR, YONTEMLER, type Ihtiyac } from "./oyun";
import { KONULAR } from "./secenekler";

export const gorevDurumu = (t: TestSonucu) => (t.bitti ? "Görev tamamlandı" : t.doldu ? "Süre doldu" : "Görev bırakıldı");

/** Takımın adı yöntemidir; aynı yöntemden iki takım varsa numaralanır */
export const takimAdlari = (takimlar: { yontem: Takim["yontem"] }[]) =>
  takimlar.map((t, i) => YONTEMLER[t.yontem].ad + (takimlar.filter((u) => u.yontem === t.yontem).length > 1 ? ` ${takimlar.slice(0, i + 1).filter((u) => u.yontem === t.yontem).length}` : ""));

/**
 * Teslim eden takımlar yan yana (Etkinlik 2 karşılaştırması; izleyici ekranında da aynısı).
 * `ihtiyaclar`: takım başına gizli ihtiyaç; biri farklıysa ayrı satırda yazar. Konu da öyle: hepsi aynıysa başlıkta, farklıysa takım başına satırda
 * (izleyicide takımlar ayrı konu kurabilir; tek cihazda konu tektir).
 */
type Satir = [string, (t: Takim, i: number) => ReactNode];
export function KarsilastirmaTablosu({ takimlar, ihtiyac, ihtiyaclar }: { takimlar: Takim[]; ihtiyac: Ihtiyac; ihtiyaclar?: (Ihtiyac | null)[] }) {
  const adlar = takimAdlari(takimlar);
  const ihtiyacı = (i: number) => ihtiyaclar?.[i] ?? ihtiyac;
  const farkli = takimlar.some((_, i) => ihtiyacı(i) !== ihtiyac);
  const konuAdi = (t: Takim) => KONULAR[t.secim.konu].ad;
  const konuFarkli = takimlar.some((t) => t.secim.konu !== takimlar[0]!.secim.konu);
  const satirlar: Satir[] = [
    ...(konuFarkli ? [["Konu", konuAdi] as Satir] : []),
    ...(farkli ? [["Gizli ihtiyaç", (_: Takim, i: number) => IHTIYACLAR[ihtiyacı(i)].ad] as Satir] : []),
    ["Teslim testi", (t) => gorevDurumu(t.teslim)],
    ["Teslim süresi", (t) => (t.teslim.sureMs === null ? "Ölçülmedi" : sureYaz(t.teslim.sureMs))],
    ["Yanlış tıklama", (t) => t.teslim.yanlis ?? "Ölçülmedi"],
    ["Test sayısı", (t) => t.turlar.length + 1],
    ["Değişiklik sayısı", (t) => <>{t.degisiklik}{t.istek !== null && <span className="block text-[0.85rem] font-normal text-muted s12">+{t.istek} istek, test edilmedi</span>}</>],
    ["İhtiyaç karşılandı", (t, i) => { const tur = karsilananTur(t, ihtiyacı(i)); return <span className={tur ? "text-pos" : "text-neg"}>{tur ?? "Karşılanmadı"}</span>; }],
  ];
  return (
    <table className="w-full text-left" data-test="karsilastirma">
      <thead><tr className="border-b border-line"><th className="p-2 font-normal text-muted s18" scope="col">{!konuFarkli && `Konu: ${konuAdi(takimlar[0]!)}`}</th>{adlar.map((a) => <th key={a} scope="col" className="p-2 text-[1.1rem] s18">{a}</th>)}</tr></thead>
      <tbody>
        {satirlar.map(([ad, deger]) => (
          <tr key={ad} className="border-b border-line last:border-0">
            <th scope="row" className="p-2 font-normal text-muted s18">{ad}</th>
            {takimlar.map((t, i) => <td key={i} className="p-2 font-semibold s18">{deger(t, i)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
