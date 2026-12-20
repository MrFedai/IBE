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
3. **Yöntemi sen uygula:** takımlar aynı siteyi Şelale, Spiral ya da Çevik kuralıyla kurar; test eden gizli bir ihtiyacı (bulanık görme, renk
   körlüğü, dar ekran, acele) ekran filtresiyle yaşar. Sonda takımlar karşılaştırılır. Teslim testinde izin verilirse bakış da ölçülür.
   İsteğe bağlı **canlı yansıtma**: 2–3 takım kendi cihazında oynar, projektördeki izleyici ekranı (`#/izle`) hepsini yan yana gösterir.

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
2. Önerilen sıradaki tasarımda (düğmesi dolu) **Görevi başlat**.
3. Sipariş bitince 1–5 puan verilir, akademik açıklama açılır, **Sıradaki** ile devam edilir.
4. Üçü bitince **Sonuçları göster**; üstteki proje boyutu sorusu yanıtlanır (görüştür, puanlanmaz). Başka öğrenci için sonuç ekranında **Yeni katılımcı**.

- Aynı anda tek görevin saati işler. Başka tasarıma geçmek, **Duraklat**, **Kavramlar** ve **Sonuçlar** saati durdurur.
- Görevi bırakmak için: **Duraklat** → **Görevi bırak**.
- Önerilen sıra katılımcıya göre döner (3×3 Latin kare); öğrenme etkisi tek tasarıma yığılmaz.

### Etkinlik 3: Yöntemi sen uygula

Aynı malzeme, farklı süreç → farklı sonuç. Tasarım: `~/fai_notes/ibe/ETKINLIK3_YONTEM.md`. Derste 10–15 dk.

1. **Başla:** öğretmen konuyu seçer (bütün takımlarda aynı), takım yöntemini seçer. İlk takım başlarken kurayla bir **gizli ihtiyaç**
   seçilir; "Yeni ders"e dek bütün takımlarda aynıdır. Takım görmez, yalnız test eden ekran filtresiyle yaşar:

   | Gizli ihtiyaç | Test edende | Karşılayan seçim |
   |---|---|---|
   | Gözlüğünü unutmuş | site hafif bulanık (`blur`, sabit) | Yazı boyu Büyük ve yazılı düğme |
   | Renk körü (kırmızı-yeşil) | SVG `feColorMatrix` döteranopi | Durum gösterimi: Renk + yazı |
   | Telefonda tek el | site 390 piksel çerçevede; Solda, Izgara ve Liste masaüstü dizilişini korur, sıkışır | Menü Üstte / Simgeli ve Düzen Tek sütun |
   | Acelesi var | 30 sn sınır, kalan süre görünür; dolunca "Süre doldu" | Arama Var, Kampanya Yok, Tanıtım İnce / Yok |

   Her konunun öğelerinin durumu vardır (Stokta / Tükendi, Randevu var / Dolu …); görev durumu da ister. En ucuz görünen öğe uygun değildir.
2. **Kur ve test et** (yöntemin kuralı; başlangıç sitesi dört ihtiyacın hiçbirini karşılamaz):
   - **Şelale:** bütün seçimler baştan, "Onayla" ile kilit; ara test yok, doğrudan teslim testi. Teslimden sonra **Değişiklik iste** →
     "Bu tasarım başlangıçta onaylanmıştır…" yanıtı; istek kaydedilir, test edilmez.
   - **Spiral:** 2 tur. Tur başında risk (Okunabilirlik → yazı tipi, yazı boyu, düğme · Renk → tema rengi, durum · Ekran boyu → menü, düzen,
     ürün kartı · Dikkat → arama, kampanya, tanıtım); turda yalnız o riskin parçaları değişir. Prototip testi, sonra **Git** ya da **Gitme** (teslim).
   - **Çevik:** 2 sprint, sprintte en çok 2 parça değişir. Sprint sonu test, test eden 5 geri bildirimden birini seçer; takım sonraki sprintte görür.
   - Her test ekranı "bir öncekinden başka biri yapsın" diye hatırlatır, zorlamaz.
3. **Teslim testi:** siteyi hiç görmemiş biri, aynı gizli ihtiyaçla görevi yapar. Yalnız burada isteğe bağlı göz takibi:
   - **İsterse** göz takibine ve ekran paylaşımına ayrı ayrı izin verir (kutular işaretsiz gelir), takma ad yazar. Yüzünü ortalar,
     9 noktaya bakıp tıklar, 3 noktayla sapma ölçülür. Sapma büyükse yeniden ayar önerilir. Görev saati bundan sonra işler.
   - İzin vermezse siteyi yine dener; bakış "Ölçülmedi" yazar. Test sürerken **Ölçümden vazgeç** kamerayı ve paylaşımı kapatır, veriyi atar.
4. **Karşılaştır:** bu cihazda teslim eden takımlar (takımın adı yöntemidir). Gizli ihtiyaç ve çözümü açıklanır; teslim testi, süre, yanlış
   tıklama, test sayısı, değişiklik sayısı, ihtiyacın karşılandığı tur (teslim edilen site karşılamıyorsa "Karşılanmadı"), takım başına ısı haritası ya da site.

   | Modül | Seçenekler |
   |---|---|
   | Yazı boyu | Normal · Büyük |
   | Durum gösterimi | Yalnız renk (bilinçli kusur) · Renk + yazı |
   | Menü | Üstte · Solda · Simgeli (yalnız simge) |
   | Tanıtım alanı | Büyük (çizimli) · İnce · Yok |
   | Arama kutusu | Var · Yok (bütün öğelerde öğe ve bölüm adına göre arar) |
   | Kampanya bandı | Var · Yok (görevle ilgisizdir, tıklaması yanlış tıklama sayılır) |
   | Düzen | Izgara · Liste · Tek sütun |
   | Ürün kartı | Büyük görsel · Küçük görsel · Yalnız yazı |
   | Düğme | Dolu · Çerçeveli · Yalnız simge |

- Test sürerken sayfadan çıkılır ya da sayfa yenilenirse deneme sayılmaz, yeniden başlatılır.
- Telefonda (900 pikselden dar) site denenir ama ölçülmez, izin de istenmez.
- **Sonuçlar** sayfasının altında Etkinlik 3 bölümü: herkesin bölgeye göre ortalaması, kişi seçince o kişinin haritası, **Sil** düğmeleri.
- İyi sapma için: ışık yüze gelsin, gözlük parlamasın, baş sabit kalsın, pencere boyutu ayardan sonra değişmesin.

### Canlı yansıtma (projektör)

Takımlar kendi cihazında oynar; projektörde izleyici ekranı hepsini yan yana, canlı gösterir. Supabase anahtarı tanımlı değilse
canlı düğmeleri görünmez, Etkinlik 3 tek cihazda tam çalışır (yedek: tek bilgisayar + projektör).

1. Projektördeki bilgisayarda **`#/izle`** açılır (ya da Etkinlik 3 → **Projektöre bağlan** → **İzleyici ekranını aç**). Ekran 10 karakterlik
   rastgele **oda kodu** üretir ve büyük yazar; konu buradan seçilir, gizli ihtiyaç burada kurayla çıkar ya da **Gizli ihtiyaç** düğmesiyle
   elle seçilir (çubukta değeri yazmaz; seçerken yansıtmayı kapat) ve bütün takımlara aynı gider.
2. Her takım Etkinlik 3'te **Projektöre bağlan** → kodu yazar. Cihazda "Projektöre yansıtılıyor" ve **Ayrıl** görünür (ayrılınca gönderim hemen durur).
   Telefonda site önizlemesinin sağ üstündeki simge siteyi tam ekran açar (Esc / simge kapatır).
   Her test ekranı kaplayan görev kartıyla başlar; "Görevi anladım" işaretlenince açılan "Okudum, başla" ile süre ve bakış ölçümü işler, test sırasında görev ekranda yazmaz.
   Üst çubuktaki tam ekran simgesi tarayıcının adres çubuğunu gizler (iPhone Safari desteklemez, orada çıkmaz).
3. İzleyicide her takımın kutusu: site seçimlerden yeniden çizilir ve kutuyu doldurur (Etkinlik 2 gibi: telefondaki ince uzun site projektörde geniş dizilir); üstünde aşama / tur; testte filtre, gezen bakış
   noktası (göz takibi açıksa), son tıklama ve "<yöntem> takımı test ediliyor". Kutudaki simge bir takımı büyütür.
4. Teslimler izleyicide birikir; **Takımları karşılaştır** 3a'daki tabloyu bütün takımlarla gösterir ve gizli ihtiyacı açıklar.
   Sonuçlar yalnız izleyicinin tarayıcısında durur (`ibe-izle-v1`); **Yeni oda** siler, yeni kod ve yeni ihtiyaç verir.

- Bağlantı koparsa takım tek başına oynamayı sürdürür; izleyici o kutuda "Bağlantı koptu" yazar, dönünce son durumdan sürer
  (takım 5 sn'de bir tam durumu yeniden gönderir; ~11 sn ses gelmezse kopuk sayılır).
- Konu ve ihtiyaç yalnız o cihazda teslim eden yokken, yöntem seçilmeden uygulanır; cihazda önceki dersin sonucu varsa ihtiyaç farklı
  kalabilir, tablo o zaman "Gizli ihtiyaç" satırını da gösterir.

**Supabase kurulumu (bir kez):**
1. https://supabase.com → yeni proje (ücretsiz plan yeter: 3 takım + 1 izleyici sınırların çok altında). Tablo açılmaz.
2. **Project Settings → Realtime**: Realtime açık; "Private channels only" / yalnız özel kanallar **kapalı** kalsın (genel broadcast kanalı kullanılır).
3. **Project Settings → API**: Project URL ve `anon` (publishable) anahtar alınır. Anahtar depoya yazılmaz.
4. Yayının ortam değişkenleri (derlemede pakete girer; değiştirince yeniden derle):
   - `VITE_SUPABASE_URL` = `https://<proje>.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = anon anahtar
   - **Netlify:** Site configuration → Environment variables → Add a variable (Builds kapsamı), sonra Deploys → Trigger deploy.
   - **Cloudflare Workers Builds:** Workers & Pages → `ibe` → Settings → Build → Variables and secrets (derleme değişkeni), sonra yeniden derle.
   - Yerelde: aynı iki değişkeni kabukta verip `npm run dev` (dosyaya yazmak gerekmez).

Gönderilen: seçimler, aşama / tur, yöntem, açık bölüm ve arama, testte filtre (gizli ihtiyaç), kaydırma, tıklama ve bakış noktası (bölgeye
göre yeri), teslim sonuçları. Gitmeyen: görüntü, ekran karesi, kamera, ad, takma ad, bakış kaydı. Sunucuda kayıt yok. Kanalın adı oda
kodundan türer: kodu bilen dinleyebilir (gönderilende ad ve görüntü olmadığı için kabul edildi). Takım cihazı saniyede en çok 4 paket
gönderir; izleyiciye komut veremez, izleyici gelen her paketi şemaya göre doğrular ve yalnız metin olarak çizer.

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
Şelale sitesi 20.12.2026'da yenilendi: yöntemden gelmeyen abartılar (reklam, kaçan ve çalışmayan düğme, gezen menü, çift olumsuz soru) kalktı.
Bundan önceki Şelale ölçümleri yenileriyle karşılaştırılmaz (eski ölçümler silinmez).
Görevler artık tam genişlikte yapılır; eski yan yana ölçümlerle karşılaştırırken bunu hesaba kat (eski ölçümler silinmez).
Etkinlik 3'ün süresi ve yanlış tıklaması ayrı saklanır (`ibe-kur-v2`; eski `ibe-kur-v1` yok sayılır), Etkinlik 2 ortalamalarına girmez.
Göz takibi web kamerasıyla kabaca ölçer: sapmadan yakın bölgeler birbirine karışabilir; bu yüzden sapma her sonucun yanında yazar.

## Güvenlik sınırları

- Yanıp sönme yok; "hareketi azalt" ayarına uyulur.
- Kaçan düğme, kendiliğinden açılan pencere ve reklam yok. Açık pencereyi Esc ve klavye kapatır.
- Şifre kuralları baştan yazar ve birlikte sağlanabilir (ör. `Pilav25!`); üç başarısız denemede öğrenci no biçimi açıklanır.
- Ad, öğrenci numarası ve şifre hiçbir yere yazılmaz; tarayıcının şifre kaydetme sorusu da tetiklenmez. Tek istisna Etkinlik 3'teki
  **takma ad**: gerçek ad istenmez, boş bırakılabilir.
- Göz takibi yalnız onayla açılır. Kamera görüntüsü cihazdan çıkmaz, kaydedilmez, dış adrese istek gitmez. Canlı yansıtmada
  yalnız bakış noktası (bölgeye göre yeri) gider; Supabase'e başka veri gitmez, orada saklanmaz.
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
  başlıkla sağlar; `dist/` başka sunucuya konursa `/projeler/` için aynı başlık gerekir (`arac/projeler.ts`, `YALITIM`); Cloudflare ve
  Netlify için derleme `dist/_headers` dosyasını kendisi yazar.

## Yayın (Cloudflare Workers)

Depo Cloudflare'de **Workers & Pages → `ibe`** projesine bağlı; ayarlar `wrangler.jsonc`'den gelir (yalnız statik `dist/`).
`dev` dalına her push siteyi yeniden kurar; yüklenen projeler de böyle yayına girer.
- Derleme sonucu: GitHub'da commit'in yanındaki "Workers Builds: ibe" denetimi.
- Yedek: Netlify da aynı dala bağlı (`netlify.toml`), her push onu da günceller.
- Yazma izni bütün depoyu kapsar. Çekmeden önce yabancı değişiklik var mı bak: `git fetch && git diff --stat HEAD origin/dev`

## Yapı

```
src/
  veri/      menu.ts (üç sitenin ortak ürünleri) · kavramlar.ts (akademik metinler)
  olcum/     durum.ts (saf indirgeyici, özet, saklama) · baglam.tsx (React bağı, useSite)
  lab/       üst çubuk, paneller, görev kartı, kavram paneli
  siteler/   selale/ · spiral/ · cevik/  (her biri kendi görünümüyle)
  giris/     üç etkinlikli giriş, Tasarım Pusulası sayfası
  kur/       Etkinlik 3: secenekler.ts (konu, yazı, renk, modüller, bölgeler) · oyun.ts (yöntem, gizli ihtiyaç, risk, filtre) ·
             durum.ts (saf indirgeyici, JSON olaylar) · Filtre.tsx · ModulerSite.tsx + site.css · Kroki.tsx (seçenek krokileri) · Kur.tsx · cizim/ (konu başına 12 öğe + 1 tanıtım çizimi)
  goz/       Etkinlik 3 göz takibi: kaynak.ts (kütüphanenin arkasında durduğu arayüz) · webgazer.ts · izin.ts (kamera, yalnız bu sekme) ·
             oturum.ts (akışların tek sahibi) · hesap.ts (pay, ortalama, sapma) · kayit.ts (saklama) · onay, kalibrasyon, ısı haritası ekranları
  canli/     canlı yansıtma: paket.ts (şema, doğrulama, oda kodu) · aktarim.ts (Supabase Realtime broadcast; testte bellek içi) ·
             yayin.ts (takım cihazı: hız sınırı, bakış / tıklama çapası) · Baglan.tsx (bağlan, Ayrıl) · Izle.tsx (izleyici, #/izle)
  projeler/  davetlilerin projelerini gösteren sayfa
  sonuc/     grafikler, karşılaştırma tablosu, proje boyutu sorusu
e2e/         uçtan uca akışlar
```

Siteler laboratuvarı yalnız `useSite()` ile tanır: `adim`, `hata`, `geriBildirim`, `etkin`.
Modüler sitenin bölgeleri (`logo`, `menu`, `arama`, `kampanya`, `tanitim`, `gorsel`, `baslik`, `aciklama`, `fiyat`, `ana-dugme`) her
konuda aynı `data-bolge` adını taşır; hangi sitede hangisinin bulunduğunu `bolgeleri()` söyler, birim testi bütün birleşimlerde denetler.
Modüllerden önce saklanan seçim (üç hazır yerleşim) ve göz kaydı silinmez, karşılığıyla açılır.
Adresler: `#/` (giriş), `#/pusula`, `#/tasarimlar`, `#/kur`, `#/tasarim/selale`, `#/tasarim/spiral`, `#/tasarim/cevik`, `#/sonuclar`, `#/projeler`.
