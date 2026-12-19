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
3. **Kendi siteni kur:** konu, yazı tipi, renk ve sitenin yedi parçası (menüden düğmeye) ayrı ayrı seçilir; siteyi başkası dener, kuran bir kez düzeltir. Deneyen izin
   verirse nereye baktığı da ölçülür (kamerayla göz takibi, ısı haritası).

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
| `npm test` | Birim testleri (ölçüm, risk, şifre kuralları, geri bildirim, modüler site, göz takibi hesapları) |
| `npm run e2e` | Uçtan uca testler; sistemdeki Google Chrome'u kullanır. `EKRAN=<klasör>` verilirse ekran görüntüsü de alır |

`dist/` göz takibinin model dosyalarıyla ~17 MB büyür; bunlar yalnız izin verilince yüklenir. Kamera ve ekran paylaşımı https ya da
localhost ister. Isı haritası Chrome ya da Edge ister: "yalnız bu sekme" denetimi yalnız onlarda var.

Sunucu ve hesap gerekmez; internet yalnız paket kurulumunda ve Tasarım Pusulası'nda gerekir. Öteki yazı tipleri ve çizimler pakette.

## Derste kullanım

Projektörde aç; üst çubuktaki projektör simgesi **sunum modunu** açar ve kapatır: yazılar arka sıradan okunacak kadar büyür, tarayıcı tam
ekran olur (sayfa yenilenince yazı büyük kalır, tam ekran için F11). Sunum modunda ve normal modda yapılan ölçümler birbiriyle karşılaştırılmaz:
ekranda daha az şey görünür, daha çok kaydırılır. Girişe **Etkinlikler** ile dönülür.

### Etkinlik 2: Şelale, Spiral, Çevik

1. Girişten Etkinlik 2'yi aç.
2. **Etkinliği başlat**, sonra önerilen sıradaki tasarımda **Görevi başlat**.
3. Sipariş bitince 1–5 puan verilir, akademik açıklama açılır, **Sıradaki** ile devam edilir.
4. Üçü bitince **Sonuçları göster**; üstteki proje boyutu sorusu yanıtlanır (görüştür, puanlanmaz). Başka öğrenci için sonuç ekranında **Yeni katılımcı**.

- Aynı anda tek görevin saati işler. Başka tasarıma geçmek, **Duraklat**, **Kavramlar** ve **Sonuçlar** saati durdurur.
- Görevi bırakmak için: **Duraklat** → **Görevi bırak**.
- Önerilen sıra katılımcıya göre döner (3×3 Latin kare); öğrenme etkisi tek tasarıma yığılmaz.

### Etkinlik 3: Kendi siteni kur

1. **Kur:** 5 konu, 4 yazı tipi, 5 renk ve yedi modül; önizleme anında değişir.

   | Modül | Seçenekler |
   |---|---|
   | Menü | Üstte · Solda · Simgeli (yalnız simge) |
   | Tanıtım alanı | Büyük (çizimli) · İnce · Yok |
   | Arama kutusu | Var · Yok (bütün öğelerde ada göre arar) |
   | Kampanya bandı | Var · Yok (görevle ilgisizdir, tıklaması yanlış tıklama sayılır) |
   | Düzen | Izgara · Liste · Tek sütun |
   | Ürün kartı | Büyük görsel · Küçük görsel · Yalnız yazı |
   | Düğme | Dolu · Çerçeveli · Yalnız simge |

2. **Sırayı başkasına ver:** siteyi kuran değil, başka biri aynı bilgisayarda konuya uygun kısa görevi yapar. Tasarımcı kendi
   test deneği olursa sorunları göremez.
   - **İsterse** göz takibine ve ekran paylaşımına ayrı ayrı izin verir (kutular işaretsiz gelir), takma ad yazar. Yüzünü ortalar,
     9 noktaya bakıp tıklar, 3 noktayla sapma ölçülür. Sapma büyükse yeniden ayar önerilir. Görev saati bundan sonra işler.
   - İzin vermezse siteyi yine dener; bakış "Ölçülmedi" yazar. Test sürerken **Ölçümden vazgeç** kamerayı ve paylaşımı kapatır, veriyi atar.
3. **Düzelt:** kuran, süreyi, yanlış tıklamayı, varsa ısı haritasını ve bölge paylarını görür; yazı tipini, rengi ve modülleri bir kez değiştirir (konu sabit).
4. **Önce / sonra:** iki tasarım yan yana, altında değişen bütün seçimler. **Yeni site** yeni kuran için baştan başlatır.

- Test sürerken sayfadan çıkılır ya da sayfa yenilenirse deneme sayılmaz, yeniden başlatılır.
- Telefonda (900 pikselden dar) site denenir ama ölçülmez, izin de istenmez.
- **Sonuçlar** sayfasının altında Etkinlik 3 bölümü: herkesin bölgeye göre ortalaması, kişi seçince o kişinin haritası, **Sil** düğmeleri.
- İyi sapma için: ışık yüze gelsin, gözlük parlamasın, baş sabit kalsın, pencere boyutu ayardan sonra değişmesin.

## Ölçümler

| Ölçüt | Tanım |
|---|---|
| Görev süresi | Başlatmadan siparişin tamamlanmasına; duraklatmalar hariç. Bırakılan görev ortalamaya girmez |
| Yanlış tıklama | Tıklanamayan yere ya da göreve götürmeyen öğeye (`data-yanlis`) tıklama. Etkinlik 3 dahil bütün sitelerde aynı kural |
| Hata | Kullanıcıya gösterilen her hata iletisi, nedeniyle |
| Görev tamamlama | Tamamlayan / deneyen |
| Memnuniyet | Görev sonunda 1–5 |
| Bakış payı (Etkinlik 3) | Bakışın her `data-bolge`de geçen süresi / bütün bakış süresi. Hiçbirine düşmeyen "Bölge dışı". Ortalamada her kişi eşit ağırlıkta; kapatılan modülün bölgesi o sitede yoktur, bölgenin ortalamasına yalnız onu gören kişiler girer ve sayıları yazar |
| Sapma (Etkinlik 3) | 3 doğrulama noktasında hesaplanan bakışın noktaya ortalama uzaklığı, piksel. Pencere genişliğinin %12'sini aşarsa "büyük" |
| Geri bildirim | Şelale'de talep ve bildirim, Spiral'de prototip görüşü, Çevik'te geri bildirim |

Ölçülmeyen değer **Ölçülmedi** yazar; örnek veri üretilmez. Spiral'deki bütçe, hafta ve risk sayıları kurgudur ve
ekranda "simülasyon değeri" diye belirtilir. Ölçümler yalnız bu tarayıcıda (`localStorage`) durur.
Görevler artık tam genişlikte yapılır; eski yan yana ölçümlerle karşılaştırırken bunu hesaba kat (eski ölçümler silinmez).
Etkinlik 3'ün süresi ve yanlış tıklaması ayrı saklanır (`ibe-kur-v1`), Etkinlik 2 ortalamalarına girmez.
Göz takibi web kamerasıyla kabaca ölçer: sapmadan yakın bölgeler birbirine karışabilir; bu yüzden sapma her sonucun yanında yazar.

## Güvenlik sınırları

- Yanıp sönme yok; "hareketi azalt" ayarına uyulur.
- Kaçan kapatma düğmesi en çok üç kez kaçar. Esc ve klavye her zaman kapatır.
- Şifre kuralları sonlu ve birlikte sağlanabilir (ör. `Pilav25!`); üç başarısız denemede gizli kural açıklanır.
- Ad, öğrenci numarası ve şifre hiçbir yere yazılmaz; tarayıcının şifre kaydetme sorusu da tetiklenmez. Tek istisna Etkinlik 3'teki
  **takma ad**: gerçek ad istenmez, boş bırakılabilir.
- Göz takibi yalnız onayla açılır. Kamera görüntüsü cihazdan çıkmaz, kaydedilmez, dış adrese istek gitmez.
- Ekran paylaşımında yalnız bu sekme kabul edilir. Video kaydı yok: bölüm değişince ya da kaydırınca tek kare alınır. Kareler ve bakış
  noktaları bellekte durur, sayfa yenilenince silinir. `localStorage`'da (`ibe-goz-v1`) yalnız takma ad, konu, tarih, bölge payları ve sapma kalır.
- Test bitince, vazgeçilince ya da sayfadan çıkılınca kamera ve ekran akışı kapanır.

## Üçüncü taraf lisansı

Göz takibi [WebGazer](https://github.com/brownhci/WebGazer) 3.5.3 kullanır: GPL-3.0-or-later (dosya başlığına göre değeri 1 milyon
doların altındaki şirketler LGPLv3 ile de kullanabilir). Bakımı artık garanti değil. Uygulamayı (`dist/`) başkasına dağıtan ya da
yayımlayan, paketin tamamı için GPLv3 koşullarını (kaynak kodu erişilebilir tutmak, lisansı eklemek) gözetmelidir; lisans dosyası henüz eklenmedi.

## Sunum ve proje ekleme

Davet edilen kişi `public/projeler/<adı>/` klasörünü GitHub'a yükler; adımlar: [public/projeler/OKU.md](public/projeler/OKU.md).
Eklenenler uygulamanın **Projeler** sayfasında açılır. Bu bilgisayara almak için `git pull`.

- Davet ve izin kaldırma: https://github.com/MrFedai/IBE/settings/access
- Eklenen proje yalıtık çalışır: yeni sekme açabilir, ölçümleri okuyamaz. Yeni sekmedeki yalıtımı `npm run dev` / `preview` sunucusu
  başlıkla sağlar; `dist/` başka sunucuya konursa `/projeler/` için aynı başlık gerekir (`arac/projeler.ts`, `YALITIM`); Netlify için derleme
  `dist/_headers` dosyasını kendisi yazar.

## Yayın (Netlify)

Netlify'da **Add new project → Import an existing project → GitHub → MrFedai/IBE**. Ayarlar `netlify.toml`'dan gelir
(`npm run build`, `dist`, Node 22). Seçilen dala her push siteyi yeniden kurar; yüklenen projeler de böyle yayına girer.
- Yazma izni bütün depoyu kapsar. Çekmeden önce yabancı değişiklik var mı bak: `git fetch && git diff --stat HEAD origin/dev`

## Yapı

```
src/
  veri/      menu.ts (üç sitenin ortak ürünleri) · kavramlar.ts (akademik metinler)
  olcum/     durum.ts (saf indirgeyici, özet, saklama) · baglam.tsx (React bağı, useSite)
  lab/       üst çubuk, paneller, görev kartı, kavram paneli
  siteler/   selale/ · spiral/ · cevik/  (her biri kendi görünümüyle)
  giris/     üç etkinlikli giriş, Tasarım Pusulası sayfası
  kur/       Etkinlik 3: secenekler.ts (konu, yazı, renk, modüller, bölgeler) · durum.ts (saf indirgeyici) ·
             ModulerSite.tsx + site.css · Kroki.tsx (seçenek krokileri) · Kur.tsx · cizim/ (konu başına 12 öğe + 1 tanıtım çizimi)
  goz/       Etkinlik 3 göz takibi: kaynak.ts (kütüphanenin arkasında durduğu arayüz) · webgazer.ts · izin.ts (kamera, yalnız bu sekme) ·
             oturum.ts (akışların tek sahibi) · hesap.ts (pay, ortalama, sapma) · kayit.ts (saklama) · onay, kalibrasyon, ısı haritası ekranları
  projeler/  davetlilerin projelerini gösteren sayfa
  sonuc/     grafikler, karşılaştırma tablosu, proje boyutu sorusu
e2e/         uçtan uca akışlar
```

Siteler laboratuvarı yalnız `useSite()` ile tanır: `adim`, `hata`, `geriBildirim`, `etkin`.
Modüler sitenin bölgeleri (`logo`, `menu`, `arama`, `kampanya`, `tanitim`, `gorsel`, `baslik`, `aciklama`, `fiyat`, `ana-dugme`) her
konuda aynı `data-bolge` adını taşır; hangi sitede hangisinin bulunduğunu `bolgeleri()` söyler, birim testi bütün birleşimlerde denetler.
Modüllerden önce saklanan seçim (üç hazır yerleşim) ve göz kaydı silinmez, karşılığıyla açılır.
Adresler: `#/` (giriş), `#/pusula`, `#/tasarimlar`, `#/kur`, `#/tasarim/selale`, `#/tasarim/spiral`, `#/tasarim/cevik`, `#/sonuclar`, `#/projeler`.
