/** İletisi doğrudan kullanıcıya gösterilir. */
export class IzinHatasi extends Error {}

const ad = (e: unknown) => (e instanceof DOMException ? e.name : "");
export const durdur = (a: MediaStream | null) => a?.getTracks().forEach((t) => t.stop());

export async function kameraAl(): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) throw new IzinHatasi("Tarayıcı bu adreste kamera açamıyor. Site https ya da localhost üzerinden açılmalı.");
  try {
    return await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" } });
  } catch (e) {
    if (ad(e) === "NotAllowedError") throw new IzinHatasi("Kamera izni verilmedi.");
    if (ad(e) === "NotFoundError") throw new IzinHatasi("Kamera bulunamadı.");
    if (ad(e) === "NotReadableError") throw new IzinHatasi("Kamera açılamadı. Başka bir uygulama kullanıyor olabilir.");
    throw new IzinHatasi("Kamera açılamadı.");
  }
}

// TypeScript'in DOM tiplerinde henüz yok
type SekmeIzi = MediaStreamTrack & { getCaptureHandle?: () => { handle?: string } | null };
type SekmeAygitlari = MediaDevices & { setCaptureHandleConfig?: (a: { handle?: string; permittedOrigins?: string[] }) => void };

/**
 * Gelen akış bu sekme mi? Sekme yeni bir rastgele ad alır; yalnız bu sekmenin akışı o adı yansıtır.
 * Ad paylaşımdan sonra konur: önce konursa Chrome, sayfaya tıklanmışken onu akışa çoğu kez hiç iletmiyor.
 */
async function buSekmeMi(iz: SekmeIzi): Promise<boolean> {
  if (iz.getSettings().displaySurface !== "browser") return false;
  const kimlik = crypto.randomUUID();
  (navigator.mediaDevices as SekmeAygitlari).setCaptureHandleConfig?.({ handle: kimlik, permittedOrigins: [location.origin] });
  for (let i = 0; i < 20; i++) {
    if (iz.getCaptureHandle?.()?.handle === kimlik) return true;
    await new Promise((r) => setTimeout(r, 50));
  }
  return false;
}

/** Yalnız bu sekme: başka sekme, pencere ya da bütün ekran seçilirse akış hemen kapatılır. */
export async function ekranAl(): Promise<MediaStream> {
  const aygitlar = navigator.mediaDevices as SekmeAygitlari | undefined;
  if (!aygitlar?.getDisplayMedia || !aygitlar.setCaptureHandleConfig) throw new IzinHatasi("Bu tarayıcı yalnız bu sekmeyi paylaşamıyor. Chrome ya da Edge kullan.");
  try {
    const akis = await aygitlar.getDisplayMedia({
      audio: false,
      video: { displaySurface: "browser", cursor: "never" },
      preferCurrentTab: true,
      selfBrowserSurface: "include",
      surfaceSwitching: "exclude",
      monitorTypeSurfaces: "exclude",
    } as DisplayMediaStreamOptions);
    const iz = akis.getVideoTracks()[0] as SekmeIzi | undefined;
    if (iz && (await buSekmeMi(iz))) return akis;
    durdur(akis);
    throw new IzinHatasi("Yalnız bu sekme paylaşılabilir; başka seçim hemen kapatıldı.");
  } catch (e) {
    if (e instanceof IzinHatasi) throw e;
    throw new IzinHatasi(ad(e) === "NotAllowedError" ? "Ekran paylaşılmadı." : "Ekran paylaşımı açılamadı.");
  }
}
