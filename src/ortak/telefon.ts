import { useSyncExternalStore } from "react";

const sorgu = matchMedia("(max-width: 899px)");
export const useTelefon = () =>
  useSyncExternalStore(
    (f) => { sorgu.addEventListener("change", f); return () => sorgu.removeEventListener("change", f); },
    () => sorgu.matches,
  );
