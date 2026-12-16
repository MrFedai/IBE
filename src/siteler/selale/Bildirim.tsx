import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useSite } from "../../olcum/baglam";

const METINLER = [
  "Sayın kullanıcı, 2019 yılı faaliyet raporu yayımlanmıştır.",
  "Yemekhane hizmet memnuniyeti yönergesi güncellenmiştir (EK-7).",
  "Sistem en iyi 1024 x 768 çözünürlükte görüntülenir.",
  "Gıda Talep İşlemleri modülü kullanım kılavuzu 84 sayfadır.",
  "Çalışma saatleri dışında yapılan talepler ertesi gün değerlendirilir.",
];
const ILK_MS = 7000;
const ARA_MS = 15000;
const KACIS_HAKKI = 3;
const KOSELER = [
  { right: "0.4rem", top: "0.4rem" },
  { left: "0.4rem", bottom: "0.4rem" },
  { right: "0.4rem", bottom: "0.4rem" },
  { left: "0.4rem", top: "0.4rem" },
];

/** Düzenli aralıkla açılan bildirim. Kapatma düğmesi en çok üç kez kaçar, sonra durur; Esc her zaman kapatır. */
export function Bildirimler() {
  const { etkin } = useSite();
  const [sira, setSira] = useState(0);
  const [acik, setAcik] = useState(false);
  const [kacis, setKacis] = useState(0);
  const dugme = useRef<HTMLButtonElement>(null);
  const sonKacis = useRef(0);

  useEffect(() => {
    if (!etkin || acik) return;
    const t = setTimeout(() => { setKacis(0); setAcik(true); }, sira === 0 ? ILK_MS : ARA_MS);
    return () => clearTimeout(t);
  }, [etkin, acik, sira]);

  const kapat = () => { setAcik(false); setSira((s) => s + 1); };

  useEffect(() => {
    if (!etkin || !acik) return;
    const tus = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAcik(false);
      setSira((s) => s + 1);
    };
    window.addEventListener("keydown", tus);
    return () => window.removeEventListener("keydown", tus);
  }, [etkin, acik]);

  const yaklasti = (e: PointerEvent) => {
    if (e.pointerType === "touch" || kacis >= KACIS_HAKKI || !dugme.current) return;
    const simdi = performance.now();
    if (simdi - sonKacis.current < 450) return;
    const k = dugme.current.getBoundingClientRect();
    const uzak = Math.hypot(e.clientX - (k.left + k.width / 2), e.clientY - (k.top + k.height / 2));
    // Eşik düğmenin boyuyla ölçülür: site büyütülünce sabit piksel düğmenin içinde kalır, kenarından basılırdı.
    if (uzak < k.width * 0.85) {
      sonKacis.current = simdi;
      setKacis((n) => n + 1);
    }
  };

  /** Kayma ekran pikseliyle ölçülür ama büyütülmüş sitenin içinde uygulanır; çevrilmezse düğme ekranın dışından gelir. */
  const yerel = ({ x, y }: { x: number; y: number }) => {
    const buyutme = dugme.current?.currentCSSZoom ?? 1;
    return { x: x / buyutme, y: y / buyutme };
  };

  if (!acik) return null;
  return (
    <MotionConfig transformPagePoint={yerel}>
    <motion.div
      role="status"
      data-test="selale-bildirim"
      onPointerMove={yaklasti}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="absolute inset-x-[8%] top-[24%] z-20 border-4 border-double border-[#7a1f1f] bg-[#fff3c4] px-10 py-9 text-center shadow-[6px_6px_0_rgb(0_0_0/.35)]"
    >
      <p className="sl-baslik text-base underline">DUYURU {sira + 1}</p>
      <p className="mt-1">{METINLER[sira % METINLER.length]}</p>
      <p className="mt-2 text-[0.62rem] text-[#6b6343]">Kapatmak için ESC tuşu da kullanılabilir.</p>
      <motion.button
        ref={dugme}
        layout
        transition={{ duration: 0.18 }}
        type="button"
        onClick={kapat}
        aria-label="Bildirimi kapat"
        style={{ position: "absolute", ...KOSELER[kacis % KOSELER.length] }}
        className="sl-gri text-[0.7rem]"
      >
        Kapat
      </motion.button>
    </motion.div>
    </MotionConfig>
  );
}
