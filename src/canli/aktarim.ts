import { kanalAdi } from "./paket";

export type PaketTuru = "durum" | "oda" | "ayril";

/** Bir odanın kanalı. `gonder` bağlı değilken paketi atar (bekletmez): bağlantı dönünce tam durum yeniden gider. */
export interface Kanal {
  gonder(tur: PaketTuru, veri: object): void;
  kapat(): void;
}
/** `dinle` gelen her paketi doğrulanmamış haliyle alır; `durum` bağlantı açılınca / kopunca çağrılır. */
export type Aktarim = (kod: string, dinle: (tur: PaketTuru, veri: unknown) => void, durum: (bagli: boolean) => void) => Kanal;

declare global {
  interface Window { __ibeAktarim?: Aktarim }
}

const TURLER: PaketTuru[] = ["durum", "oda", "ayril"];

/** Supabase Realtime broadcast: tablo yok, sunucuda kayıt yok. İstemci yalnız bağlanınca yüklenir. */
function supabaseAktarim(url: string, anahtar: string): Aktarim {
  return (kod, dinle, durum) => {
    let kapandi = false;
    let kapat = () => {};
    let gonder: Kanal["gonder"] = () => {};
    void import("@supabase/realtime-js").then(({ RealtimeClient }) => {
      if (kapandi) return;
      const istemci = new RealtimeClient(`${url.replace(/\/+$/, "")}/realtime/v1`, { params: { apikey: anahtar } });
      const kanal = istemci.channel(kanalAdi(kod), { config: { broadcast: { self: false, ack: false } } });
      for (const tur of TURLER) kanal.on("broadcast", { event: tur }, (m) => dinle(tur, m.payload));
      let bagli = false;
      kanal.subscribe((s) => { bagli = s === "SUBSCRIBED"; durum(bagli); });
      // Bağlı değilken gönderilmez: kütüphane yoksa REST'e düşer, kopukluk gizlenir.
      gonder = (tur, veri) => { if (bagli) void kanal.send({ type: "broadcast", event: tur, payload: veri }); };
      kapat = () => { bagli = false; void istemci.removeChannel(kanal).finally(() => istemci.disconnect()); };
    }, () => durum(false));
    return { gonder: (t, v) => gonder(t, v), kapat: () => { kapandi = true; kapat(); } };
  };
}

const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const ANAHTAR = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** Anahtar yoksa null: canlı düğmeleri görünmez. Testin bellek içi aktarımı yalnız geliştirme sunucusunda geçerlidir. */
export const aktarimKur = (): Aktarim | null =>
  (import.meta.env.DEV && window.__ibeAktarim) || (URL_ && ANAHTAR ? supabaseAktarim(URL_, ANAHTAR) : null);
