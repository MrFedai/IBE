import type { Nokta } from "./hesap";
import { webgazerKaynagi } from "./webgazer";

/** Kameradan işlenen bir kare. `nokta`: pencere pikselinde bakış; öğretilmeden önce null. */
export interface Bakis { yuz: boolean; nokta: Nokta | null }

/** Göz takibinin tek kapısı: kütüphane değişirse yalnız bunun arkası değişir, testler de noktayı buradan besler. */
export interface BakisKaynagi {
  /** Modeli yükler; ilk kare işlenince çözülür. Akışın sahibi çağırandır, kaynak onu kapatmaz. */
  baslat(kamera: MediaStream, dinle: (b: Bakis) => void): Promise<void>;
  /** Kişi şu an bu noktaya bakıyor. Yüz görünmüyorsa false. */
  ogret(n: Nokta): boolean;
  sifirla(): void;
  kapat(): void;
}

declare global {
  interface Window { __ibeBakisKaynagi?: () => BakisKaynagi }
}

// Testin kaynağı yalnız geliştirme sunucusunda geçerlidir; yayın paketine girmez.
export const kaynakKur = (): BakisKaynagi => (import.meta.env.DEV && window.__ibeBakisKaynagi?.()) || webgazerKaynagi();
