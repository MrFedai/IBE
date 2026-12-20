/** Şifre kuralları: hepsi baştan yazar ve birlikte sağlanabilir (ör. "Pilav25!"). */
export const SIFRE_KURALLARI: { metin: string; gecer: (s: string) => boolean }[] = [
  { metin: "Şifre en az 6 karakter olmalıdır.", gecer: (s) => s.length >= 6 },
  { metin: "Şifre en az iki rakam içermelidir.", gecer: (s) => (s.match(/\d/g) ?? []).length >= 2 },
  { metin: "Şifre büyük harf içermelidir.", gecer: (s) => /\p{Lu}/u.test(s) },
  { metin: "Şifre özel karakter (! ? * #) içermelidir.", gecer: (s) => /[!?*#]/.test(s) },
];

export const sifreGecerli = (s: string) => SIFRE_KURALLARI.every((k) => k.gecer(s));
