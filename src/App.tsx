import { useEffect, useReducer, useState } from "react";
import { Navigate, Route, Routes, useLocation, useMatch } from "react-router";
import { CanliBaglam, useYansit } from "./canli/Baglan";
import { Izle } from "./canli/Izle";
import { Giris } from "./giris/Giris";
import { Pusula } from "./giris/Pusula";
import { Sunum } from "./giris/Sunum";
import { Katil } from "./katilim/Katil";
import { cikistanSonra, tamAd, useKatilimci } from "./katilim/kimlik";
import { Kur } from "./kur/Kur";
import { indirgeKur, kaydetKur, yukleKur } from "./kur/durum";
import { Lab } from "./lab/Lab";
import { UstBar, type Sayfa } from "./lab/UstBar";
import { useLab } from "./olcum/baglam";
import { TASARIMLAR, type TasarimId } from "./olcum/durum";
import { Projeler } from "./projeler/Projeler";
import { Sonuclar } from "./sonuc/Sonuclar";

const SAYFALAR: Record<string, Sayfa> = { "/": "giris", "/sunum": "sunum", "/katil": "katil", "/pusula": "pusula", "/kur": "kur", "/sonuclar": "sonuclar", "/projeler": "projeler", "/izle": "izle" };

export function App() {
  const { gonder } = useLab();
  const [kur, kurGonder] = useReducer(indirgeKur, undefined, yukleKur);
  const { pathname } = useLocation();
  const tekli = useMatch("/tasarim/:id")?.params.id;
  const sayfa = SAYFALAR[pathname] ?? "lab";
  const tamEkran = TASARIMLAR.find((t) => t === tekli) as TasarimId | undefined;
  const [pusulaAcildi, setPusulaAcildi] = useState(false);
  const [sunumAcildi, setSunumAcildi] = useState(false);
  const canli = useYansit(kur, kurGonder);
  const ben = useKatilimci();
  const benId = ben?.id ?? null;
  const benAd = ben ? tamAd(ben) : null;

  // Ölçümler girişteki kimliğe bağlanır; başka kişi girince öncekinin sonuçları kendi adıyla ayrılır.
  useEffect(() => { gonder({ tip: "kimlik", kimlik: benId && benAd ? { id: benId, ad: benAd } : null, simdi: Date.now() }); }, [benId, benAd, gonder]);

  useEffect(() => kaydetKur(kur), [kur]);
  useEffect(() => {
    // Başka sayfadayken görev saati işlemesin; Etkinlik 2'de yarıda bırakılan test sayılmaz.
    if (sayfa !== "lab") gonder({ tip: "duraklat", simdi: Date.now() });
    if (sayfa !== "kur") kurGonder({ tip: "testIptal" });
    if (sayfa === "pusula") setPusulaAcildi(true);
    if (sayfa === "sunum") setSunumAcildi(true);
  }, [sayfa, gonder]);

  return (
    <CanliBaglam.Provider value={canli}>
      {/* Sunum ve Pusula çerçevedir: telefonda sayfa kaymasın, çerçeve ekranın kalanını doldursun (yoksa alttaki düğmeler ekran dışında kalır, parmak çerçeveyi kaydırır) */}
      <div className={`flex min-h-dvh flex-col min-[900px]:h-dvh ${sayfa === "sunum" || sayfa === "pusula" ? "h-dvh" : ""}`}>
        <UstBar sayfa={sayfa} />
        {/* Katılım bir kez: girişsiz açılan her sayfa (projektör ekranı hariç) önce ad soyad ister, sonra oraya döner. */}
        {!ben && sayfa !== "katil" && sayfa !== "izle" && <Navigate to={`/katil?geri=${encodeURIComponent(cikistanSonra() ?? pathname)}`} replace />}
        {/* Siteler hep bağlı kalır: tam ekrana ya da sonuçlara geçince yarım sipariş kaybolmaz. Pusula da ilk açılıştan sonra öyle. */}
        <Lab gizli={sayfa !== "lab"} tamEkran={tamEkran ?? null} />
        {sunumAcildi && <Sunum gizli={sayfa !== "sunum"} />}
        {pusulaAcildi && <Pusula gizli={sayfa !== "pusula"} />}
        <Routes>
          <Route path="/" element={<Giris kur={kur} />} />
          <Route path="/katil" element={<Katil />} />
          <Route path="/sunum" element={null} />
          <Route path="/pusula" element={null} />
          <Route path="/tasarimlar" element={null} />
          {TASARIMLAR.map((t) => <Route key={t} path={`/tasarim/${t}`} element={null} />)}
          <Route path="/kur" element={<Kur d={kur} gonder={kurGonder} />} />
          <Route path="/sonuclar" element={<Sonuclar />} />
          <Route path="/projeler" element={<Projeler />} />
          <Route path="/izle" element={<Izle />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </CanliBaglam.Provider>
  );
}
