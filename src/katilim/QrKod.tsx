import { useEffect, useState } from "react";
import QRCode from "qrcode";

/** Projektörde okunacak QR: her zaman beyaz zemin üstünde siyah (koyu temada da), çevresinde sessiz bölge. Adres değişince yeniden çizilir. */
export function QrKod({ metin, etiket, className = "" }: { metin: string; etiket: string; className?: string }) {
  const [svg, setSvg] = useState<string | null>(null);
  const [hata, setHata] = useState(false);
  useEffect(() => {
    let iptal = false;
    setSvg(null);
    QRCode.toString(metin, { type: "svg", errorCorrectionLevel: "M", margin: 2, color: { dark: "#000000", light: "#ffffff" } })
      .then((s) => { if (!iptal) { setSvg(s); setHata(false); } })
      .catch(() => { if (!iptal) setHata(true); });
    return () => { iptal = true; };
  }, [metin]);
  if (hata) return <p role="alert" className="text-[0.85rem] text-warn">QR çizilemedi; kodu elle yazın.</p>;
  return (
    <div role="img" aria-label={etiket} data-test="qr" data-adres={metin}
      className={`aspect-square shrink-0 rounded-[10px] bg-white p-1 [&>svg]:block [&>svg]:h-full [&>svg]:w-full ${svg ? "" : "animate-pulse"} ${className}`}
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined} />
  );
}
