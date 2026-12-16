const ETKILESIMLI = "button, a, input, select, textarea, label, option, summary";

/** Yanlış tıklama: tıklanabilir olmayan yere ya da göreve götürmeyen öğeye (data-yanlis) tıklama. Bütün sitelerde aynı kural. */
export const yanlisTik = (hedef: Element) =>
  !!hedef.closest("[data-yanlis]") || !(hedef.closest(ETKILESIMLI) || hedef.hasAttribute("data-gecerli"));
