/** Girişte dolu düğmesi olacak kart: Sunum (0) → Tasarım Pusulası (1) → Yöntemi sen uygula (2).
 *  Sonraki bir etkinliğe başlamak öncekileri geçilmiş sayar. */
export function siradakiEtkinlik({ sunum, pusulaBiten, kurBasladi }: { sunum: boolean; pusulaBiten: number; kurBasladi: boolean }): 0 | 1 | 2 {
  if (kurBasladi || pusulaBiten) return 2;
  return sunum ? 1 : 0;
}
