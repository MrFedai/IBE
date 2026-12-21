import type { Nokta } from "./hesap";
import { webgazerKaynagi } from "./webgazer";

/** Kameradan işlenen bir kare. `nokta`: pencere pikselinde bakış; öğretilmeden önce null. */
export interface Bakis { yuz: boolean; nokta: Nokta | null }

/** Öğretilmiş model; içini yalnız onu üreten kaynak bilir. Yalnız bellekte tutulur. */
export type GozModeli = object;

/** Göz takibinin tek kapısı: kütüphane değişirse yalnız bunun arkası değişir, testler de noktayı buradan besler. */
export interface BakisKaynagi {
  /** Kütüphaneyi yükler; ilk kare işlenince çözülür. Akışın sahibi çağırandır, kaynak onu kapatmaz. `model`: kişinin önceki ayarı. */
  baslat(kamera: MediaStream, dinle: (b: Bakis) => void, model: GozModeli | null): Promise<void>;
  /** Kişi şu an bu noktaya bakıyor. Yüz görünmüyorsa false. */
  ogret(n: Nokta): boolean;
  /** Boş modelle yeniden başlar; önceki model nesnesi değişmez */
  sifirla(): void;
  /** Şimdiki model; nesnesi `kapat`tan sonra da geçerlidir */
  model(): GozModeli | null;
  kapat(): void;
}

declare global {
  interface Window { __ibeBakisKaynagi?: () => BakisKaynagi }
}

// Testin kaynağı yalnız geliştirme sunucusunda geçerlidir; yayın paketine girmez.
export const kaynakKur = (): BakisKaynagi => (import.meta.env.DEV && window.__ibeBakisKaynagi?.()) || webgazerKaynagi();
