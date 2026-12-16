# İBE Laboratuvarı: tasarım süreci, üç etkinlik

İnsan-Bilgisayar Etkileşimi dersinin 12. haftası (Tasarım Süreci, KOST) için etkileşimli uygulama. Girişte üç etkinlik
sırayla durur; her birine doğrudan da girilebilir.

1. **Tasarım Pusulası:** gerçek sitelerin tasarım kararları, 16 kategoride sorularla. `public/projeler/tasarım-pusulası/`
   içeriği değiştirilmeden, yalıtılmış açılır. Biçimi ve yazı tipi internetten gelir.
2. **Şelale, Spiral, Çevik:** aynı site (Üniversite Yemekhane Sipariş Sistemi) ve aynı görev üç geliştirme yöntemiyle.
   Yan yana görünüm genel bakış ve karşılaştırma içindir; geniş ekranda görev tek sitede, tam genişlikte yapılır
   (**Görevi başlat** siteyi tam ekran açar, **Sıradaki** bir sonrakini yine tam ekran açar).
   Öğrenci siparişi üçünde de verir; süre, yanlış tıklama, hata, geri bildirim ve memnuniyet ölçülüp karşılaştırılır. Sonunda
   "Küçük, orta ve büyük projede hangi yöntem daha uygun?" sorulur.
3. **Kendi siteni kur:** konu, yazı tipi, renk ve yerleşim seçilir; siteyi başkası dener, kuran bir kez düzeltir.

Etkinlik 2'deki arayüzlerin kusurları bilinçlidir. Her birinin hangi kavramı anlattığı panel başlığındaki **Kavramlar** düğmesinde yazar.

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
| `npm test` | Birim testleri (ölçüm, risk, şifre kuralları, geri bildirim, modüler site) |
| `npm run e2e` | Uçtan uca testler; sistemdeki Google Chrome'u kullanır. `EKRAN=<klasör>` verilirse ekran görüntüsü de alır |

Sunucu ve hesap gerekmez; internet yalnız paket kurulumunda ve Tasarım Pusulası'nda gerekir. Öteki yazı tipleri ve çizimler pakette.

## Derste kullanım

Projektörde aç; üst çubuktaki projektör simgesi tarayıcı çubuklarını gizler. Girişe **Etkinlikler** ile dönülür.

### Etkinlik 2: Şelale, Spiral, Çevik

1. Girişten Etkinlik 2'yi aç.
2. **Etkinliği başlat**, sonra önerilen sıradaki tasarımda **Görevi başlat**.
3. Sipariş bitince 1–5 puan verilir, akademik açıklama açılır, **Sıradaki** ile devam edilir.
4. Üçü bitince **Sonuçları göster**; üstteki proje boyutu sorusu yanıtlanır (görüştür, puanlanmaz). Başka öğrenci için sonuç ekranında **Yeni katılımcı**.

- Aynı anda tek görevin saati işler. Başka tasarıma geçmek, **Duraklat**, **Kavramlar** ve **Sonuçlar** saati durdurur.
- Görevi bırakmak için: **Duraklat** → **Görevi bırak**.
- Önerilen sıra katılımcıya göre döner (3×3 Latin kare); öğrenme etkisi tek tasarıma yığılmaz.

### Etkinlik 3: Kendi siteni kur

1. **Kur:** 5 konu, 4 yazı tipi, 5 renk, 3 yerleşim; önizleme anında değişir.
2. **Sırayı başkasına ver:** siteyi kuran değil, başka biri aynı bilgisayarda konuya uygun kısa görevi yapar. Tasarımcı kendi
   test deneği olursa sorunları göremez.
3. **Düzelt:** kuran, süreyi ve yanlış tıklamayı görür; yazı tipini, rengi ve yerleşimi bir kez değiştirir (konu sabit).
4. **Önce / sonra:** iki tasarım ve seçimler yan yana. **Yeni site** yeni kuran için baştan başlatır.

- Test sürerken sayfadan çıkılır ya da sayfa yenilenirse deneme sayılmaz, yeniden başlatılır.
- Telefonda (900 pikselden dar) site denenir ama ölçülmez.

## Ölçümler

| Ölçüt | Tanım |
|---|---|
| Görev süresi | Başlatmadan siparişin tamamlanmasına; duraklatmalar hariç. Bırakılan görev ortalamaya girmez |
| Yanlış tıklama | Tıklanamayan yere ya da göreve götürmeyen öğeye (`data-yanlis`) tıklama. Etkinlik 3 dahil bütün sitelerde aynı kural |
| Hata | Kullanıcıya gösterilen her hata iletisi, nedeniyle |
| Görev tamamlama | Tamamlayan / deneyen |
| Memnuniyet | Görev sonunda 1–5 |
| Geri bildirim | Şelale'de talep ve bildirim, Spiral'de prototip görüşü, Çevik'te geri bildirim |

Ölçülmeyen değer **Ölçülmedi** yazar; örnek veri üretilmez. Spiral'deki bütçe, hafta ve risk sayıları kurgudur ve
ekranda "simülasyon değeri" diye belirtilir. Ölçümler yalnız bu tarayıcıda (`localStorage`) durur.
Görevler artık tam genişlikte yapılır; eski yan yana ölçümlerle karşılaştırırken bunu hesaba kat (eski ölçümler silinmez).
Etkinlik 3'ün süresi ve yanlış tıklaması ayrı saklanır (`ibe-kur-v1`), Etkinlik 2 ortalamalarına girmez.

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
  giris/     üç etkinlikli giriş, Tasarım Pusulası sayfası
  kur/       Etkinlik 3: secenekler.ts (konu, yazı, renk, yerleşim) · durum.ts (saf indirgeyici) · ModulerSite.tsx + site.css · Kur.tsx
  projeler/  davetlilerin projelerini gösteren sayfa
  sonuc/     grafikler, karşılaştırma tablosu, proje boyutu sorusu
e2e/         uçtan uca akışlar
```

Siteler laboratuvarı yalnız `useSite()` ile tanır: `adim`, `hata`, `geriBildirim`, `etkin`.
Modüler sitenin bölgeleri (`logo`, `menu`, `tanitim`, `gorsel`, `baslik`, `aciklama`, `fiyat`, `ana-dugme`) her konu ve
yerleşimde aynı `data-bolge` adını taşır; birim testi denetler.
Adresler: `#/` (giriş), `#/pusula`, `#/tasarimlar`, `#/kur`, `#/tasarim/selale`, `#/tasarim/spiral`, `#/tasarim/cevik`, `#/sonuclar`, `#/projeler`.
