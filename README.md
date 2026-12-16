# İBE Laboratuvarı: üç yöntem, tek görev

İnsan-Bilgisayar Etkileşimi dersi için etkileşimli simülasyon. Aynı site (Üniversite Yemekhane Sipariş Sistemi) ve aynı
görev üç geliştirme yöntemiyle yan yana sunulur: **Şelale**, **Spiral**, **Çevik**. Öğrenci siparişi üçünde de verir;
uygulama süreyi, yanlış tıklamayı, hatayı, geri bildirimi ve memnuniyeti ölçüp karşılaştırır.

Arayüzlerdeki kusurlar bilinçlidir. Her birinin hangi kavramı anlattığı panel başlığındaki **Kavramlar** düğmesinde yazar.

## Çalıştırma

```bash
./calistir.sh
```

Elle: Node.js 22+ ile `npm ci`, sonra `npm run dev` → http://localhost:5180

| Komut | İş |
|---|---|
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Tip denetimi + `dist/` (statik; herhangi bir web sunucusuna konur) |
| `npm run preview` | `dist/` önizlemesi, http://localhost:5181 |
| `npm test` | Birim testleri (ölçüm, risk, şifre kuralları, geri bildirim) |
| `npm run e2e` | Uçtan uca testler; sistemdeki Google Chrome'u kullanır. `EKRAN=<klasör>` verilirse ekran görüntüsü de alır |

Sunucu, hesap ve internet gerekmez (paket kurulumu dışında); yazı tipleri ve çizimler pakette.

## Derste kullanım

1. Projektörde aç. Üst çubuktaki projektör simgesi tarayıcı çubuklarını gizler.
2. **Etkinliği başlat**, sonra önerilen sıradaki tasarımda **Görevi başlat**.
3. Sipariş bitince 1–5 puan verilir, akademik açıklama açılır, **Sıradaki** ile devam edilir.
4. Üçü bitince **Sonuçları göster**. Başka öğrenci için sonuç ekranında **Yeni katılımcı**.

- Aynı anda tek görevin saati işler. Başka tasarıma geçmek, **Duraklat**, **Kavramlar** ve **Sonuçlar** saati durdurur.
- Görevi bırakmak için: **Duraklat** → **Görevi bırak**.
- Önerilen sıra katılımcıya göre döner (3×3 Latin kare); öğrenme etkisi tek tasarıma yığılmaz.

## Ölçümler

| Ölçüt | Tanım |
|---|---|
| Görev süresi | Başlatmadan siparişin tamamlanmasına; duraklatmalar hariç. Bırakılan görev ortalamaya girmez |
| Yanlış tıklama | Tıklanamayan yere ya da göreve götürmeyen öğeye (`data-yanlis`) tıklama. Üç sitede aynı kural |
| Hata | Kullanıcıya gösterilen her hata iletisi, nedeniyle |
| Görev tamamlama | Tamamlayan / deneyen |
| Memnuniyet | Görev sonunda 1–5 |
| Geri bildirim | Şelale'de talep ve bildirim, Spiral'de prototip görüşü, Çevik'te geri bildirim |

Ölçülmeyen değer **Ölçülmedi** yazar; örnek veri üretilmez. Spiral'deki bütçe, hafta ve risk sayıları kurgudur ve
ekranda "simülasyon değeri" diye belirtilir. Ölçümler yalnız bu tarayıcıda (`localStorage`) durur.

## Güvenlik sınırları

- Yanıp sönme yok; "hareketi azalt" ayarına uyulur.
- Kaçan kapatma düğmesi en çok üç kez kaçar. Esc ve klavye her zaman kapatır.
- Şifre kuralları sonlu ve birlikte sağlanabilir (ör. `Pilav25!`); üç başarısız denemede gizli kural açıklanır.
- Ad, öğrenci numarası ve şifre hiçbir yere yazılmaz; tarayıcının şifre kaydetme sorusu da tetiklenmez.

## Sunum ve proje ekleme

Davet edilen kişi `public/projeler/<adı>/` klasörünü GitHub'a yükler; adımlar: [public/projeler/OKU.md](public/projeler/OKU.md).
Eklenenler uygulamanın **Projeler** sayfasında açılır. Bu bilgisayara almak için `git pull`.

- Davet ve izin kaldırma: https://github.com/MrFedai/IBE/settings/access
- Eklenen proje yalıtık çalışır: yeni sekme açabilir, ölçümleri okuyamaz. Yeni sekmedeki yalıtımı `npm run dev` / `preview` sunucusu
  başlıkla sağlar; `dist/` başka sunucuya konursa `/projeler/` için aynı başlık gerekir (`arac/projeler.ts`, `YALITIM`).
- Yazma izni bütün depoyu kapsar. Çekmeden önce yabancı değişiklik var mı bak: `git fetch && git diff --stat HEAD origin/dev`

## Yapı

```
src/
  veri/      menu.ts (üç sitenin ortak ürünleri) · kavramlar.ts (akademik metinler)
  olcum/     durum.ts (saf indirgeyici, özet, saklama) · baglam.tsx (React bağı, useSite)
  lab/       üst çubuk, paneller, görev kartı, kavram paneli
  siteler/   selale/ · spiral/ · cevik/  (her biri kendi görünümüyle)
  projeler/  davetlilerin projelerini gösteren sayfa
  sonuc/     grafikler ve karşılaştırma tablosu
e2e/         uçtan uca akışlar
```

Siteler laboratuvarı yalnız `useSite()` ile tanır: `adim`, `hata`, `geriBildirim`, `etkin`.
Adresler: `#/`, `#/tasarim/selale`, `#/tasarim/spiral`, `#/tasarim/cevik`, `#/sonuclar`, `#/projeler`.
