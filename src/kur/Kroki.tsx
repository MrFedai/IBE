import type { ReactNode } from "react";
import type { ModulId, Moduller } from "./secenekler";

/** Dolu alan modülün kendisi, açık alan sayfanın kalanı */
const D = (p: { x: number; y: number; w: number; h: number; r?: number }) => <Kutu {...p} fill="var(--primary-ink)" />;
const A = (p: { x: number; y: number; w: number; h: number; r?: number }) => <Kutu {...p} fill="var(--line2)" />;
const Kutu = ({ x, y, w, h, r = 1, fill }: { x: number; y: number; w: number; h: number; r?: number; fill: string }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />;
const Nokta = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="2.2" fill="var(--primary-ink)" />;
const Uclu = ({ y, h }: { y: number; h: number }) => <>{[1, 17, 33].map((x) => <A key={x} x={x} y={y} w={14} h={h} />)}</>;

const KROKI: { [M in ModulId]: Record<Moduller[M], ReactNode> } = {
  boyut: {
    normal: <>{[6, 12, 18].map((y) => <D key={y} x={8} y={y} w={32} h={2.5} />)}</>,
    buyuk: <>{[4, 14].map((y) => <D key={y} x={4} y={y} w={40} h={6} />)}</>,
  },
  durum: {
    renk: <><circle cx={10} cy={13.5} r={4} fill="var(--primary-ink)" /><A x={18} y={12} w={24} h={3} /></>,
    yazi: <><circle cx={8} cy={13.5} r={4} fill="var(--primary-ink)" /><D x={15} y={11} w={27} h={5} /></>,
  },
  menu: {
    ust: <><D x={1} y={1} w={46} h={5} /><A x={1} y={8} w={46} h={18} /></>,
    yan: <><D x={1} y={1} w={13} h={25} /><A x={16} y={1} w={31} h={25} /></>,
    simge: <>{[4, 10, 16, 22].map((y) => <Nokta key={y} x={4} y={y} />)}<A x={10} y={1} w={37} h={25} /></>,
    alt: <><A x={1} y={1} w={46} h={17} /><D x={1} y={20} w={46} h={6} /></>,
    hamburger: <>{[2, 6, 10].map((y) => <D key={y} x={2} y={y} w={12} h={2.4} />)}<A x={18} y={1} w={29} h={12} /><A x={1} y={15} w={46} h={11} /></>,
  },
  tanitim: {
    buyuk: <><D x={1} y={1} w={46} h={14} /><Uclu y={17} h={9} /></>,
    ince: <><D x={1} y={1} w={46} h={4} /><Uclu y={7} h={19} /></>,
    yok: <Uclu y={1} h={25} />,
  },
  arama: {
    var: <><rect x={2} y={8.5} width={44} height={10} rx={5} fill="none" stroke="var(--primary-ink)" strokeWidth={2} /><circle cx={9} cy={13} r={2} fill="none" stroke="var(--primary-ink)" strokeWidth={1.5} /><path d="M10.5 14.500l2 2" stroke="var(--primary-ink)" strokeWidth={1.5} /></>,
    yok: <A x={1} y={1} w={46} h={25} />,
  },
  kampanya: {
    var: <><D x={1} y={1} w={46} h={6} /><A x={1} y={9} w={46} h={17} /></>,
    yok: <A x={1} y={1} w={46} h={25} />,
  },
  duzen: {
    izgara: <>{[1, 17, 33].map((x) => <D key={x} x={x} y={4} w={14} h={19} />)}</>,
    liste: <>{[1, 10, 19].map((y) => <D key={y} x={1} y={y} w={46} h={7} />)}</>,
    tek: <><D x={14} y={1} w={20} h={12} /><D x={14} y={15} w={20} h={11} /></>,
  },
  dokunma: {
    siki: <>{[5, 11, 17].map((y) => [11, 20, 29].map((x) => <D key={`${x} ${y}`} x={x} y={y} w={8} h={5} />))}</>,
    genis: <>{[3, 26].map((x) => <D key={x} x={x} y={6} w={19} h={15} r={3} />)}</>,
  },
  kart: {
    buyuk: <><D x={13} y={1} w={22} h={16} /><A x={13} y={19} w={22} h={3} /><A x={13} y={24} w={14} h={2} /></>,
    kucuk: <><D x={6} y={8} w={10} h={10} /><A x={19} y={9} w={23} h={3} /><A x={19} y={14} w={15} h={3} /></>,
    yazi: <><A x={8} y={7} w={32} h={3} /><A x={8} y={12} w={32} h={3} /><A x={8} y={17} w={20} h={3} /></>,
  },
  dugme: {
    dolu: <><D x={7} y={7} w={34} h={13} r={3} /><rect x={14} y={12} width={20} height={3} rx={1} fill="var(--surface)" /></>,
    cerceve: <><rect x={8} y={8} width={32} height={11} rx={3} fill="none" stroke="var(--primary-ink)" strokeWidth={2} /><D x={14} y={12} w={20} h={3} /></>,
    simge: <><D x={17.5} y={7} w={13} h={13} r={3} /><path d="M24 10v7M20.5 13.500h7" stroke="var(--surface)" strokeWidth={2} /></>,
  },
};

/** Modül seçeneğinin küçük krokisi */
export const Kroki = ({ modul, deger, className }: { modul: ModulId; deger: string; className?: string }) => (
  <svg viewBox="0 0 48 27" className={className} aria-hidden>{(KROKI[modul] as Record<string, ReactNode>)[deger]}</svg>
);
