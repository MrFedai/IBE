/** Birer birer açılan şifre kuralları. Sonlu ve birlikte sağlanabilir: ör. "Pilav25!" hepsini geçer. */
const YEMEKLER = ["pilav", "çorba", "corba", "köfte", "kofte", "ayran"];

export const SIFRE_KURALLARI: { metin: string; gecer: (s: string) => boolean }[] = [
  { metin: "Şifre en az 6 karakter olmalıdır.", gecer: (s) => s.length >= 6 },
  { metin: "Şifre en az iki rakam içermelidir.", gecer: (s) => (s.match(/\d/g) ?? []).length >= 2 },
  { metin: "Şifre büyük harf içermelidir.", gecer: (s) => /\p{Lu}/u.test(s) },
  { metin: "Şifre özel karakter (! ? * #) içermelidir.", gecer: (s) => /[!?*#]/.test(s) },
  {
    metin: "Şifre bir yemekhane ürünü (pilav, çorba, köfte, ayran) içermelidir.",
    gecer: (s) => {
      const k = s.toLocaleLowerCase("tr");
      return YEMEKLER.some((y) => k.includes(y));
    },
  },
  { metin: "Şifre 14 karakteri aşmamalıdır.", gecer: (s) => s.length <= 14 },
];

/** Görünen kural sayısı: sırayla geçilen kurallar + bir. Açılan kural geri gizlenmez. */
export function acikKuralSayisi(sifre: string, onceki: number): number {
  let n = 0;
  while (n < SIFRE_KURALLARI.length && SIFRE_KURALLARI[n].gecer(sifre)) n++;
  return Math.max(onceki, Math.min(n + 1, SIFRE_KURALLARI.length));
}

export const sifreGecerli = (s: string) => SIFRE_KURALLARI.every((k) => k.gecer(s));
