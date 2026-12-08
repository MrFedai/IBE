import { createContext, useContext, useEffect, useMemo, useReducer, useState, type Dispatch, type ReactNode } from "react";
import { indirge, kaydet, sonlandi, sureMs, yukle, type AdimNo, type Durum, type Eylem, type TasarimId } from "./durum";

const DurumBaglami = createContext<{ d: Durum; gonder: Dispatch<Eylem> } | null>(null);

export function OlcumSaglayici({ children }: { children: ReactNode }) {
  const [d, gonder] = useReducer(indirge, undefined, yukle);
  useEffect(() => kaydet(d), [d]);
  const deger = useMemo(() => ({ d, gonder }), [d]);
  return <DurumBaglami value={deger}>{children}</DurumBaglami>;
}

export function useLab() {
  const b = useContext(DurumBaglami);
  if (!b) throw new Error("OlcumSaglayici yok");
  return b;
}

/** Site şu an kullanılabilir mi: kendi görevi sürüyor ya da görevini bitirmiş, serbest geziyor. */
export const siteEtkin = (d: Durum, id: TasarimId) =>
  d.etkinlik === "calisiyor" &&
  (d.aktif === id || (d.aktif === null && sonlandi(d.olcumler[id]) && d.olcumler[id].memnuniyet !== null));

/** Süren görevde saniyede dört kez tazelenen süre. */
export function useSure(id: TasarimId) {
  const { d } = useLab();
  const o = d.olcumler[id];
  const [simdi, setSimdi] = useState(() => Date.now());
  useEffect(() => {
    if (o.dilimBasi === null) return;
    setSimdi(Date.now());
    const t = setInterval(() => setSimdi(Date.now()), 250);
    return () => clearInterval(t);
  }, [o.dilimBasi]);
  return sureMs(o, simdi);
}

/** Sitelerin laboratuvarla tek teması. Site kendi ölçümünü bilmez, yalnız olanı bildirir. */
export interface SiteArac {
  etkin: boolean;
  adim: (no: AdimNo) => void;
  hata: (neden: string) => void;
  geriBildirim: (metin: string) => void;
}

const SiteBaglami = createContext<SiteArac | null>(null);

export function SiteSaglayici({ id, children }: { id: TasarimId; children: ReactNode }) {
  const { d, gonder } = useLab();
  const etkin = siteEtkin(d, id);
  const arac = useMemo<SiteArac>(
    () => ({
      etkin,
      adim: (no) => gonder({ tip: "adim", id, no, simdi: Date.now() }),
      hata: (neden) => gonder({ tip: "hata", id, neden }),
      geriBildirim: (metin) => gonder({ tip: "geriBildirim", id, metin }),
    }),
    [etkin, id, gonder],
  );
  return <SiteBaglami value={arac}>{children}</SiteBaglami>;
}

export function useSite() {
  const s = useContext(SiteBaglami);
  if (!s) throw new Error("SiteSaglayici yok");
  return s;
}
