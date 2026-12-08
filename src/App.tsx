import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useMatch } from "react-router";
import { Lab } from "./lab/Lab";
import { UstBar } from "./lab/UstBar";
import { useLab } from "./olcum/baglam";
import { TASARIMLAR, type TasarimId } from "./olcum/durum";
import { Sonuclar } from "./sonuc/Sonuclar";

export function App() {
  const { gonder } = useLab();
  const { pathname } = useLocation();
  const tekli = useMatch("/tasarim/:id")?.params.id;
  const sonucta = pathname === "/sonuclar";
  const tamEkran = TASARIMLAR.find((t) => t === tekli) as TasarimId | undefined;

  // Sonuçlara bakarken görev saati işlemesin.
  useEffect(() => { if (sonucta) gonder({ tip: "duraklat", simdi: Date.now() }); }, [sonucta, gonder]);

  return (
    <div className="flex min-h-dvh flex-col min-[900px]:h-dvh">
      <UstBar sonucta={sonucta} />
      {/* Siteler hep bağlı kalır: tam ekrana ya da sonuçlara geçince yarım sipariş kaybolmaz. */}
      <Lab gizli={sonucta} tamEkran={tamEkran ?? null} />
      <Routes>
        <Route path="/" element={null} />
        {TASARIMLAR.map((t) => <Route key={t} path={`/tasarim/${t}`} element={null} />)}
        <Route path="/sonuclar" element={<Sonuclar />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
