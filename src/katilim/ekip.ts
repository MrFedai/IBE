import { useSyncExternalStore } from "react";

/**
 * Sunum ekibi girişi. Parola kaynakta yok: aşağıdaki değer, ekip parolasından türetilen anahtarla (PBKDF2-SHA256, 310 000 tur)
 * AES-GCM ile şifrelenmiş sabit bir yazıdır. Doğru parola onu açar, yanlış parola açamaz. Parola değişirse yeni değer üretilir
 * (README, "Sunum ekibi"). Sunum ekibi rolü yalnız bu cihazda tutulur; sunucu tarafında yetki değildir.
 */
const DENETIM = { salt: "DtMkUemoYfPA+ZI0cZ9r4g==", iv: "5BCcQL3+bcrpCAlO", data: "px2UFmJHKLVLDZ/BVIdlbw51DUPMXODNzHHS03n1tt6TJA==" };
const BEKLENEN = "ibe-sunum-ekibi-v1";
const ANAHTAR = "ibe-ekip-v1";

const b64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export async function ekipParolasiDogru(parola: string): Promise<boolean> {
  try {
    const temel = await crypto.subtle.importKey("raw", new TextEncoder().encode(parola), "PBKDF2", false, ["deriveKey"]);
    const anahtar = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: b64(DENETIM.salt), iterations: 310_000 }, temel, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const acik = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(DENETIM.iv) }, anahtar, b64(DENETIM.data));
    return new TextDecoder().decode(acik) === BEKLENEN;
  } catch {
    return false; // yanlış parola: doğrulama etiketi tutmaz
  }
}

const oku = () => { try { return localStorage.getItem(ANAHTAR) === "1"; } catch { return bellek; } };
let bellek = false;
const dinleyenler = new Set<() => void>();
if (typeof window !== "undefined") {
  bellek = oku();
  window.addEventListener("storage", (e) => { if (e.key === ANAHTAR || e.key === null) { bellek = oku(); dinleyenler.forEach((f) => f()); } });
}

export function ekipYap(ekip: boolean) {
  bellek = ekip;
  try { if (ekip) localStorage.setItem(ANAHTAR, "1"); else localStorage.removeItem(ANAHTAR); } catch { /* yalnız bu sekmede */ }
  dinleyenler.forEach((f) => f());
}
export const useEkip = () => useSyncExternalStore((f) => { dinleyenler.add(f); return () => { dinleyenler.delete(f); }; }, () => bellek);
