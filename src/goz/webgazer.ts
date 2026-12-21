import type { Nokta } from "./hesap";
import type { Bakis, BakisKaynagi, GozModeli } from "./kaynak";

/* WebGazer'ın (GPLv3) yalnız yüz izleyicisi ve regresyonu kullanılır. `webgazer.begin()` çağrılmaz: o her fare hareketinden
   öğrenir, sayfaya öğe ekler, veriyi oturumlar arası saklar ve kamerayı güvenilir kapatmaz. */
interface Gozler { left: object; right: object }
interface Izleyici {
  positionsArray: unknown;
  getEyePatches(v: HTMLVideoElement, k: HTMLCanvasElement, en: number, boy: number): Promise<Gozler | null | false>;
}
interface Regresyon {
  /** Öğretilen karelerin göz kesitleri; tahminde kullanılmaz */
  dataClicks: { data: unknown[] };
  addData(g: Gozler, konum: [number, number], tur: "click"): void;
  predict(g: Gozler): Nokta | null;
}
export interface WebGazer {
  params: { faceMeshSolutionPath: string; saveDataAcrossSessions: boolean };
  tracker: { TFFaceMesh: new () => Izleyici };
  reg: { RidgeReg: new () => Regresyon };
}

// Model bir kez yüklenir; yeniden kalibrasyonda ve sıradaki kişide bekletmez.
let izleyici: Izleyici | null = null;

export function webgazerKaynagi(): BakisKaynagi {
  let acik = true;
  let regresyon: Regresyon | null = null;
  let yeni: (() => Regresyon) | null = null;
  let gozler: Gozler | null = null;
  const video = document.createElement("video");
  const tuval = document.createElement("canvas");

  return {
    async baslat(kamera, dinle, model: GozModeli | null) {
      const { webgazer } = await import("webgazer/dist/webgazer.commonjs2.js");
      webgazer.params.saveDataAcrossSessions = false;
      webgazer.params.faceMeshSolutionPath = new URL("mediapipe/face_mesh", document.baseURI).href; // pakette: arac/modeller.ts
      const iz = (izleyici ??= new webgazer.tracker.TFFaceMesh());
      yeni = () => new webgazer.reg.RidgeReg();
      regresyon = (model as Regresyon | null) ?? yeni();

      video.muted = true;
      video.playsInline = true;
      video.srcObject = kamera;
      await video.play();
      tuval.width = video.videoWidth;
      tuval.height = video.videoHeight;
      const cizim = tuval.getContext("2d", { willReadFrequently: true })!;

      const kare = async (): Promise<Bakis> => {
        cizim.drawImage(video, 0, 0, tuval.width, tuval.height);
        gozler = (await iz.getEyePatches(video, tuval, tuval.width, tuval.height)) || null;
        return { yuz: !!gozler, nokta: (gozler && regresyon?.predict(gozler)) || null };
      };
      const dongu = async () => {
        const b = await kare().catch((): Bakis => { gozler = null; return { yuz: false, nokta: null }; }); // tek bozuk kare ölçümü durdurmasın
        if (!acik) return;
        dinle(b);
        requestAnimationFrame(dongu);
      };
      const ilk = await kare(); // model yüklenemezse hata buradan çıkar
      if (!acik) return;
      dinle(ilk);
      requestAnimationFrame(dongu);
    },
    ogret(n) {
      if (!gozler || !regresyon) return false;
      regresyon.addData(gozler, [n.x, n.y], "click");
      regresyon.dataClicks.data = []; // göz kesiti tutulmaz; modelde yalnız küçültülmüş (10 × 6) gri örnekler kalır
      return true;
    },
    sifirla() { regresyon = yeni?.() ?? null; },
    model: () => regresyon,
    kapat() {
      acik = false;
      gozler = null;
      regresyon = null;
      video.srcObject = null;
      tuval.width = 0; // son kamera karesi bellekte kalmasın
      if (izleyici) izleyici.positionsArray = null;
    },
  };
}
