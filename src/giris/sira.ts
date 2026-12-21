/** Girişte dolu düğmesi olacak kart: Sunum (0) → Şelale, Spiral, Çevik (1) → Tasarım Pusulası (2) → Yöntemi sen uygula (3).
 *  Pusula'ya önce girmek Etkinlik 1'i atlatmaz. */
export function siradakiEtkinlik({ sunum, olculen, pusulaBiten, kurBasladi }: { sunum: boolean; olculen: number; pusulaBiten: number; kurBasladi: boolean }): 0 | 1 | 2 | 3 {
  if (kurBasladi) return 3;
  if (olculen === 3) return pusulaBiten ? 3 : 2;
  return sunum || olculen || pusulaBiten ? 1 : 0;
}
