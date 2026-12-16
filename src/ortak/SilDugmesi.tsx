import { useId, useRef } from "react";
import { Trash2 } from "lucide-react";

/** Geri alınmayan silme: düğme + onay penceresi */
export function SilDugmesi({ ad, baslik, aciklama, sil }: { ad: string; baslik: string; aciklama: string; sil: () => void }) {
  const onay = useRef<HTMLDialogElement>(null);
  const kimlik = useId();
  return (
    <>
      <button type="button" className="dgm" onClick={() => onay.current?.showModal()}><Trash2 aria-hidden />{ad}</button>
      <dialog ref={onay} aria-labelledby={kimlik} className="kart m-auto w-[min(28rem,92vw)] rounded-[14px] p-5 text-text backdrop:bg-black/60">
        <h2 id={kimlik} className="text-[1.05rem] font-bold s18">{baslik}</h2>
        <p className="mt-1 text-muted">{aciklama}</p>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button type="button" className="dgm" onClick={() => onay.current?.close()}>Vazgeç</button>
          <button type="button" className="dgm dgm-ana" onClick={() => { onay.current?.close(); sil(); }}>Sil</button>
        </div>
      </dialog>
    </>
  );
}
