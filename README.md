# İBE Laboratuvarı: tasarım süreci, sunum ve iki etkinlik

İnsan-Bilgisayar Etkileşimi dersinin 12. haftası (Tasarım Süreci, KOST) için etkileşimli uygulama. Katılımcı bir kez ad ve soyadını
yazar (QR ya da katılım koduyla, şifresiz); girişte sunum ve iki etkinlik sırayla durur, her birine doğrudan da girilebilir.

0. **Sunum:** Hafta 12 sunumu, yayındaki adresinden (https://algiyi-tasarlamak-ibe-atolyesi.netlify.app/) açılır: canlı sunum
   (ekip geçince katılımcının slaytı da geçer), kamera ile bakış takibi, sunucu notları ve sınıf raporları orada çalışır.
   Rol adresle gider (`?rol=ekip` / `?rol=ogrenci`), sunumun rol penceresi atlanır. Yerel kopya `public/projeler/IBE-Hafta12-Sunum/`
   Projeler'de durur.
1. **Tasarım Pusulası:** gerçek sitelerin tasarım kararları, 16 kategoride 5'er soruyla (80 soru, her soruda ikon).
   `public/projeler/tasarım-pusulası/` yalıtılmış açılır; yanıtlar iletiyle laboratuvara gelir ve katılımcının kimliğiyle saklanır
   (`ibe-pusula-v1`). Biçimi ve yazı tipi internetten gelir.
2. **Yöntemi sen uygula:** takımlar aynı siteyi Şelale, Spiral ya da Çevik kuralıyla kurar; test eden gizli bir ihtiyacı (bulanık görme, renk
   körlüğü, dar ekran, acele) ekran filtresiyle yaşar. Sonda takımlar karşılaştırılır ve "Küçük, orta ve büyük projede hangi yöntem daha
   uygun?" sorulur (sunumun bölüm sonu etkinliği). Teslim testinde izin verilirse tıklanan yerler ya da bakış da ölçülür.
   İsteğe bağlı **canlı yansıtma**: 2–3 takım kendi cihazında oynar, projektördeki izleyici ekranı (`#/izle`) hepsini yan yana gösterir.

**Örnek: aynı sipariş, üç yöntem** (önceden ilk etkinlikti; artık akışta ve girişte yok): aynı site (Üniversite Yemekhane Sipariş Sistemi) ve
aynı görev üç geliştirme yöntemiyle. **Projeler** sayfasındaki **Örnek siteleri aç** (ya da `#/tasarimlar`) açar.
Yan yana görünüm genel bakış ve karşılaştırma içindir; geniş ekranda görev tek sitede, tam genişlikte yapılır
(**Görevi başlat** siteyi tam ekran açar, **Sıradaki** bir sonrakini yine tam ekran açar).
Sipariş üçünde de verilir; süre, yanlış tıklama, hata, geri bildirim ve memnuniyet ölçülüp Sonuçlar'da karşılaştırılır.

Örnek sitelerin kusurları bilinçlidir (siparişteki ad / numara / şifre alanları da ölçülen görevin parçasıdır). Her birinin hangi kavramı anlattığı panel başlığındaki **Kavramlar** düğmesinde yazar.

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

Projektörde aç; üst çubuktaki projektör simgesi **projektör modunu** açar ve kapatır: yazılar arka sıradan okunacak kadar büyür, tarayıcı tam
ekran olur (sayfa yenilenince yazı büyük kalır, tam ekran için F11). Projektör modunda ve normal modda yapılan ölçümler birbiriyle karşılaştırılmaz:
ekranda daha az şey görünür, daha çok kaydırılır. Girişe **Etkinlikler** ile dönülür.

### Katılım (bir kez)

1. Projektörde **`#/izle`** açılır: katılım kodu ve yanında QR büyük yazar. **Yeni oda** kodu da QR'yi de yeniler.
2. Katılımcı QR'yi telefonla okutur (`#/katil?oda=KOD`; kod kendiliğinden dolar) ya da siteyi açıp kodu elle yazar. Ad ve soyad bir kez
   sorulur, şifre yoktur; sonra sunum açılır. Aynı QR'yi yeniden okutmak ya da sayfayı yenilemek adı yeniden sormaz;
   girişli kişi QR'yi yeniden okutunca etkinliklere döner. Kod da bir kez verilir: Etkinlik 2 o odaya kendiliğinden bağlanır.
3. Bu cihazda aynı ad ve soyad aynı kişidir (büyük / küçük harf ve fazla boşluk fark etmez): çıkış yapıp aynı adla giren, başka oturumun
   koduyla da gelse, sonuçlarına döner. Aynı adlı iki ayrı kişiden biri adına bir harf ekler. Üst çubuktaki ada (her ekranda durur) basınca **Çıkış yap**.
4. Pusula yanıtları, Etkinlik 2'nin teslimleri, boyut yanıtı ve bakış kayıtları, örnek sitelerin ölçümleri bu kimlikle saklanır; **Sonuçlar**'da kişi seçilince hepsi birlikte,
   "Bütün katılımcılar" seçilince toplu görünür. **Bu kişiyi sil** kişinin adını ve bütün sonuçlarını bu cihazdan siler.
   Hiç kaydı olmayan kişi, başkalarının kaydı varsa, sayfayı "Bütün katılımcılar" seçili açar.

Sonuçlar katılımcının kendi cihazında durur; sınıfın sonuçları tek ekranda toplanmaz (sunucuda tablo yok).

**Sunum ekibi:** giriş ekranındaki **Sunum ekibi** sekmesi ad, soyad ve ekip parolasını ister. Parola depoda yazmaz: `src/katilim/ekip.ts`
yalnız paroladan türetilen anahtarla şifrelenmiş sabit bir değeri tutar (PBKDF2-SHA256 310 000 tur + AES-GCM); doğru parola onu açar.
Parola değişirse bu değer yeniden üretilir. Ekip rolü cihazda tutulur; çıkışta düşer. Testte parola `EKIP_PAROLASI` ortam değişkeniyle verilir.

### Örnek: aynı sipariş, üç yöntem

1. **Projeler** → **Örnek siteleri aç** (ya da `#/tasarimlar`).
2. Önerilen sıradaki tasarımda (düğmesi dolu) **Görevi başlat**.
3. Sipariş bitince 1–5 puan verilir, akademik açıklama açılır, **Sıradaki** ile devam edilir.
4. Üçü bitince **Sonuçları göster**. Aynı cihazda başka öğrenci için sonuç ekranında **Yeni katılımcı** (giriş ekranı açılır; öncekinin ölçümleri kendi adıyla kalır).

- Aynı anda tek görevin saati işler. Başka tasarıma geçmek, **Duraklat**, **Kavramlar** ve **Sonuçlar** saati durdurur.
- Görevi bırakmak için: **Duraklat** → **Görevi bırak**.
- Önerilen sıra katılımcıya göre döner (3×3 Latin kare); öğrenme etkisi tek tasarıma yığılmaz.

### Etkinlik 2: Yöntemi sen uygula

Aynı malzeme, farklı süreç → farklı sonuç. Tasarım: `~/fai_notes/ibe/ETKINLIK3_YONTEM.md`. Derste 10–15 dk.

1. **Başla:** konu ve yöntem seçilir. Tek cihazda konuyu öğretmen seçer (ilk teslimden sonra "Yeni ders"e dek sabit); projektöre bağlı takımda
   öğretmenin önerdiği konu seçili gelir, takım başka konu seçebilir. İlk takım başlarken kurayla bir **gizli ihtiyaç**
   seçilir; "Yeni ders"e dek bütün takımlarda aynıdır. Takım görmez, yalnız test eden ekran filtresiyle yaşar:

   | Gizli ihtiyaç | Test edende | Karşılayan seçim |
   |---|---|---|
   | Gözlüğünü unutmuş | site hafif bulanık (`blur`, sabit) | Yazı boyu Büyük ve yazılı düğme |
   | Renk körü (kırmızı-yeşil) | SVG `feColorMatrix` döteranopi | Durum gösterimi: Renk + yazı |
   | Telefonda tek el | site 390 piksel çerçevede; Solda, Izgara ve Liste masaüstü dizilişini korur, sıkışır | Menü Solda değil, Düzen Tek sütun ve Dokunma alanı Geniş |
   | Acelesi var | 30 sn sınır, kalan süre görünür; dolunca "Süre doldu" | Arama Var, Kampanya Yok, Tanıtım İnce / Yok |

   Her konunun öğelerinin durumu vardır (Stokta / Tükendi, Randevu var / Dolu …); görev durumu da ister.
   **Her testin görevi ayrıdır** (ikinci testte ezberlenmesin): konu başına eş kalıplı üç görev, her biri başka bölümde. 1. ara test → 1. görev,
   2. ara test → 2. görev, teslim testi → 3. görev. Sıra her takımda aynıdır; teslim süresi ve yanlış tıklama bütün takımlarda aynı görevle
   ölçülür (Şelale yalnız 3. görevi yapar). Görevdeki bölümün en ucuzu (haber, eğitim ve sağlıkta ücretsizlerden biri) uygun değildir;
   hiçbir hedef açılışta görünmez (`src/kur/secenekler.ts` `gorevler`, `kur.test.ts`).
2. **Kur ve test et** (yöntemin kuralı; başlangıç sitesi dört ihtiyacın hiçbirini karşılamaz):
   - **Şelale:** bütün seçimler baştan, "Onayla" ile kilit; ara test yok, doğrudan teslim testi. Teslimden sonra **Değişiklik iste** →
     "Bu tasarım başlangıçta onaylanmıştır…" yanıtı; istek kaydedilir, test edilmez.
   - **Spiral:** 2 tur. Tur başında risk (Okunabilirlik → yazı tipi, yazı boyu, düğme · Renk → tema rengi, durum · Ekran boyu → menü, düzen,
     dokunma alanı, ürün kartı · Dikkat → arama, kampanya, tanıtım); turda yalnız o riskin parçaları değişir. Şartname paneli üç yöntemde de bu dört başlıkla dizilir. Prototip testi, sonra **Git** ya da **Gitme** (teslim).
   - **Çevik:** 2 sprint, sprintte en çok 2 parça değişir. Sprint sonu test, test eden 5 geri bildirimden birini seçer; takım sonraki sprintte görür.
   - Her test ekranı "bir öncekinden başka biri yapsın" diye hatırlatır, zorlamaz.
3. **Teslim testi:** siteyi hiç görmemiş biri, aynı gizli ihtiyaçla görevi yapar. Yalnız burada isteğe bağlı ekran paylaşımı ve göz takibi:
   - Ad sorulmaz: kayıt, bu cihazda girişli kişinin adıyla ve kimliğiyle tutulur. Önce ekran paylaşımı, sonra göz takibi sorulur; ikisi birbirinden
     bağımsızdır, her testte işaretsiz gelir (deneyen başka biri olabilir).
   - **Yalnız ekran paylaşımı:** kamera ve ayar yok. Sitenin ekran karesi üstünde tıklanan yerler görünür (**Nereye tıkladı?**: doğru mavi, yanlış
     kırmızı + çarpı); bakış "Ölçülmedi" yazar.
   - **Göz takibi:** yüzünü ortalar, 9 noktaya bakıp tıklar, 3 noktayla sapma ölçülür. Sapma büyükse yeniden ayar önerilir. Görev saati bundan sonra
     işler. Ekran da paylaşılırsa ısı haritası çizilir, paylaşılmazsa yalnız bölge tablosu çıkar.
   - **Göz ayarı girişteki kişide durur:** sonraki testte 9 nokta yerine yalnız 3 noktalı kontrol yapılır; deneyen başkasıysa sapma büyük çıkar, tam ayar
     önerilir. Pencere boyutu değiştiyse, sayfa yenilenince, **Ölçümden vazgeç** denince ya da bakış / tıklama kaydı silinince ayar baştan yapılır.
   - İzin vermezse siteyi yine dener; bakış "Ölçülmedi" yazar. Test sürerken **Ölçümden vazgeç** kamerayı ve paylaşımı kapatır, veriyi atar.
4. **Karşılaştır:** bu cihazda teslim eden takımlar (takımın adı yöntemidir). Gizli ihtiyaç ve çözümü açıklanır; teslim testi, süre, yanlış
   tıklama, test sayısı, değişiklik sayısı, ihtiyacın karşılandığı tur (teslim edilen site karşılamıyorsa "Karşılanmadı"), takım başına ısı haritası, tıklama haritası ya da site.
   **Siteleri filtreyle gör:** Filtresiz · Bulanık görme · Renk körlüğü · Telefonda tek el; seçilen filtre bütün sitelere birden uygulanır (takım
   cihazında ve `#/izle`'de). Yalnız bu ekrandadır, Filtresiz açılır. Filtre seçilince haritanın yerinde site görünür, Filtresiz haritayı geri getirir.
   Tablonun yanında (dar ekranda altta) **proje boyutu sorusu** (küçük / orta / büyük proje için yöntem ve isteğe bağlı neden; görüştür, puanlanmaz): takım cihazında,
   girişteki kişinin adıyla saklanır ve Sonuçlar'da görünür. Projektördeki karşılaştırmada sorulmaz; izleyen sözlü yanıtlar.

   | Modül | Seçenekler |
   |---|---|
   | Yazı boyu | Normal · Büyük |
   | Durum gösterimi | Yalnız renk (bilinçli kusur) · Renk + yazı |
   | Menü | Üstte · Solda · Simgeli (yalnız simge) · Altta (sabit çubuk, simge + ad) · Hamburger (☰ açar; bölüme bir tık fazla, bilinçli bedel) |
   | Tanıtım alanı | Büyük (çizimli) · İnce · Yok |
   | Arama kutusu | Var · Yok (bütün öğelerde öğe ve bölüm adına göre arar) |
   | Kampanya bandı | Var · Yok (görevle ilgisizdir, tıklaması yanlış tıklama sayılır) |
   | Düzen | Izgara · Liste · Tek sütun |
   | Dokunma alanı | Sıkı (başlangıç; düğme ve menü öğesi ~28 piksel) · Geniş (en az 44 piksel, aralıklar da geniş: ekrana daha az öğe sığar) |
   | Ürün kartı | Büyük görsel · Küçük görsel · Yalnız yazı |
   | Düğme | Dolu · Çerçeveli · Yalnız simge |

- Test sürerken sayfadan çıkılır ya da sayfa yenilenirse deneme sayılmaz, yeniden başlatılır.
- Telefonda (900 pikselden dar) site denenir ama ölçülmez, izin de istenmez.
- **Sonuçlar** sayfasının altında Etkinlik 2 bölümleri: teslim geçmişi (satır = bir teslim; kamerasız test de yazılır, **Yeni ders** silmez;
  satır teslim sırasında bu cihazda girişli kişiye bağlanır, deneyenin adı yazmaz), proje boyutu yanıtı, sonra bakış: herkesin bölgeye göre ortalaması, kişi seçince o kişinin testleri (bölge dağılımı en
  çoktan aza, sapma, izlenen ve toplam test süresi, sayfa yenilenmediyse ısı haritası ya da tıklama haritası), **Sil** düğmeleri. Eski kayıtlarda süre "ölçülmedi" yazar.
- İyi sapma için: ışık yüze gelsin, gözlük parlamasın, baş sabit kalsın, pencere boyutu ayardan sonra değişmesin.

### Canlı yansıtma (projektör)

Takımlar kendi cihazında oynar; projektörde izleyici ekranı hepsini yan yana, canlı gösterir. Supabase anahtarı tanımlı değilse
canlı düğmeleri görünmez, Etkinlik 2 tek cihazda tam çalışır (yedek: tek bilgisayar + projektör).

1. Projektördeki bilgisayarda **`#/izle`** açılır (ya da Etkinlik 2 → **Projektöre bağlan** → **İzleyici ekranını aç**). Ekran 10 karakterlik
   rastgele **oda kodu** üretir ve büyük yazar; önerilen konu buradan seçilir (**Öneri**; takımda seçili gelir, takım değiştirebilir), gizli ihtiyaç burada
   kurayla çıkar ya da **Gizli ihtiyaç** düğmesiyle elle seçilir (çubukta değeri yazmaz; seçerken yansıtmayı kapat) ve bütün takımlara aynı gider.
2. Kodla katılan cihaz bu odaya Etkinlik 2'de kendiliğinden bağlanır, kodu yeniden sormaz; ya da takım Etkinlik 2'de **Projektöre bağlan** deyip kodu bir kez yazar
   (sonraki sekmelerde de geçerli). Cihazda "Projektöre yansıtılıyor" ve **Ayrıl** görünür (ayrılınca gönderim hemen durur, o sekme kendiliğinden
   yeniden bağlanmaz). Başka odaya geçmek için: **Ayrıl** → **Projektöre bağlan** → yeni kod.
   Telefonda site önizlemesinin sağ üstündeki simge siteyi tam ekran açar (Esc / simge kapatır).
   Her test ekranı kaplayan görev kartıyla başlar; "Görevi anladım" işaretlenince açılan "Okudum, başla" ile süre ve bakış ölçümü işler, test sırasında görev ekranda yazmaz.
   Üst çubuktaki tam ekran simgesi tarayıcının adres çubuğunu gizler (iPhone Safari desteklemez, orada çıkmaz).
3. İzleyicide her takımın kutusu: site seçimlerden yeniden çizilir; masaüstü takımınınki kutuyu doldurur, telefon takımınınki telefon genişliğinde durur ve öğrencinin kaydırdığı bölümü gösterir; üstünde aşama / tur; testte filtre, gezen bakış
   noktası (göz takibi açıksa), son tıklama ve "<yöntem> takımı test ediliyor". Başlıkta takımın konusu yazar. Kutudaki simge o takımı tam ekran yapar (Esc / simge kapatır).
4. Teslimler izleyicide birikir; **Takımları karşılaştır** 3a'daki tabloyu bütün takımlarla gösterir ve gizli ihtiyacı açıklar.
   Takımlar ayrı konu kurduysa tablo "Konu: …" başlığı yerine takım başına **Konu** satırı gösterir. Konu farklıysa görev de farklıdır:
   teslim süresi ve yanlış tıklama birebir karşılaştırılamaz (yöntemin etkisi konunun etkisinden ayrılamaz); ihtiyacın karşılandığı tur karşılaştırılır.
   Sonuçlar yalnız izleyicinin tarayıcısında durur (`ibe-izle-v1`); **Yeni oda** siler, yeni kod ve yeni ihtiyaç verir.

Yayından sonra açık kalmış projektör sekmesini **yenile**: eski sekme yeni seçenekleri (Menü Altta / Hamburger, Dokunma alanı) tanımaz, o takımın kutusu
güncellenmez. Tersi sorun değil: yeni sekme eski takım sayfasını Dokunma alanı Sıkı sayarak gösterir.

- Bağlantı koparsa takım tek başına oynamayı sürdürür; izleyici o kutuda "Bağlantı koptu" yazar, dönünce son durumdan sürer
  (takım 5 sn'de bir tam durumu yeniden gönderir; ~11 sn ses gelmezse kopuk sayılır).
- İhtiyaç ve önerilen konu yalnız o cihazda teslim eden yokken, yöntem seçilmeden uygulanır; cihazda önceki dersin sonucu varsa ihtiyaç farklı
  kalabilir, tablo o zaman "Gizli ihtiyaç" satırını da gösterir.
- Önerilen konu, takım konuyu kendisi seçene dek uygulanır: seçtikten sonra oda duyurusu (5 sn'de bir, öneri değişse de) onu ezmez; işaret cihazda
  "Yeni ders"e dek durur. Teslimden sonra konu o cihazda sabittir. Öneri, bir takım yöntem seçince izleyicide kilitlenir.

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
göre yeri), teslim sonuçları. Gitmeyen: görüntü, ekran karesi, kamera, ad, soyad, bakış kaydı. Sunucuda kayıt yok. Kanalın adı oda
kodundan türer: kodu bilen dinleyebilir (gönderilende ad ve görüntü olmadığı için kabul edildi). Takım cihazı saniyede en çok 4 paket
gönderir; izleyiciye komut veremez, izleyici gelen her paketi şemaya göre doğrular ve yalnız metin olarak çizer.

## Ölçümler

| Ölçüt | Tanım |
|---|---|
| Görev süresi | Başlatmadan siparişin tamamlanmasına; duraklatmalar hariç. Bırakılan görev ortalamaya girmez |
| Yanlış tıklama | Tıklanamayan yere ya da göreve götürmeyen öğeye (`data-yanlis`) tıklama. Etkinlik 2 dahil bütün sitelerde aynı kural |
| Hata | Kullanıcıya gösterilen her hata iletisi, nedeniyle |
| Görev tamamlama | Tamamlayan / deneyen |
| Memnuniyet | Görev sonunda 1–5 |
| Bakış payı (Etkinlik 2) | Bakışın her `data-bolge`de geçen süresi / bütün bakış süresi. Hiçbirine düşmeyen "Bölge dışı". Ortalamada her kişi eşit ağırlıkta; kapatılan modülün bölgesi o sitede yoktur, bölgenin ortalamasına yalnız onu gören kişiler girer ve sayıları yazar |
| Tıklama haritası (Etkinlik 2) | Yalnız ekran paylaşılan testte site alanındaki her tıklamanın yeri, o anki bölüm ve kaydırmanın ekran karesi üstünde. Doğru / yanlış ayrımı yanlış tıklama kuralıyla aynı; klavyeyle basış öğenin ortasına yazılır. Karesi alınamayan tıklamanın sayısı altında yazar |
| Sapma (Etkinlik 2) | 3 doğrulama noktasında hesaplanan bakışın noktaya ortalama uzaklığı, piksel. Pencere genişliğinin %12'sini aşarsa "büyük" |
| Geri bildirim | Şelale'de talep ve bildirim, Spiral'de prototip görüşü, Çevik'te geri bildirim |

Ölçülmeyen değer **Ölçülmedi** yazar; örnek veri üretilmez. Spiral'deki bütçe, hafta ve risk sayıları kurgudur ve
ekranda "simülasyon değeri" diye belirtilir. Ölçümler yalnız bu tarayıcıda (`localStorage`) durur.
Şelale sitesi 20.12.2026'da yenilendi: yöntemden gelmeyen abartılar (reklam, kaçan ve çalışmayan düğme, gezen menü, çift olumsuz soru) kalktı.
Bundan önceki Şelale ölçümleri yenileriyle karşılaştırılmaz (eski ölçümler silinmez).
Görevler artık tam genişlikte yapılır; eski yan yana ölçümlerle karşılaştırırken bunu hesaba kat (eski ölçümler silinmez).
Etkinlik 2'nin süresi ve yanlış tıklaması ayrı saklanır (`ibe-kur-v2`; eski `ibe-kur-v1` yok sayılır), örnek sitelerin ortalamalarına girmez.
Her teslim ayrıca kalıcı geçmişe yazılır (`ibe-kur-gecmis-v1`). Bu geçmişten önceki teslimler bir kez taşınır: tarihi "Bilinmiyor", kişisi "Adsız" yazar.
Göz takibi web kamerasıyla kabaca ölçer: sapmadan yakın bölgeler birbirine karışabilir; bu yüzden sapma her sonucun yanında yazar.

## Güvenlik sınırları

- Yanıp sönme yok; "hareketi azalt" ayarına uyulur.
- Kaçan düğme, kendiliğinden açılan pencere ve reklam yok. Açık pencereyi Esc ve klavye kapatır.
- Şifre kuralları baştan yazar ve birlikte sağlanabilir (ör. `Pilav25!`); üç başarısız denemede öğrenci no biçimi açıklanır.
- Sitelerdeki siparişte yazılan ad, öğrenci numarası ve şifre hiçbir yere yazılmaz; tarayıcının şifre kaydetme sorusu da tetiklenmez.
- Katılımdaki **ad ve soyad** bu cihazda (`ibe-katilimci-v1`, `ibe-katilimcilar-v1`) durur; canlı yansıtmaya ve Supabase'e gitmez.
  Tek istisna Hafta 12 sunumu: sunum isteyince ad yalnız onun adresine iletilir (sunum adı ayrıca sormaz) ve yalnız kamerayla bakış
  takibine katılan kişinin şifreli raporuna girer. Katılımcı şifresi yok; öğretmen ve takım tarafındaki koruma (izleyici ekranının kodu) olduğu gibi.
- Yöntemi sen uygula teslim geçmişi (`ibe-kur-gecmis-v1`: zaman, konu, yöntem, gizli ihtiyaç, test sonuçları, girişli kişinin adı ve kimliği)
  yalnız bu cihazda durur; canlı yansıtmaya, Supabase'e ya da başka yere gönderilmez. **Bu kişiyi sil** ve **Bütün katılımcıları sil** onu da siler.
- Göz takibi yalnız onayla açılır. Kamera görüntüsü cihazdan çıkmaz, kaydedilmez, dış adrese istek gitmez. Canlı yansıtmada
  yalnız bakış noktası (bölgeye göre yeri) gider; Supabase'e başka veri gitmez, orada saklanmaz.
- Ekran paylaşımında yalnız bu sekme kabul edilir. Video kaydı yok: bölüm değişince ya da kaydırınca tek kare alınır. Kareler, bakış ve
  tıklama noktaları yalnız bellekte durur, cihazdan çıkmaz, sayfa yenilenince silinir; tıklama haritası depoya hiç yazılmaz. `localStorage`'da
  (`ibe-goz-v1`) yalnız göz takibinin kaydı kalır: girişli kişinin adı ve kimliği, konu, tarih, bölge payları, sapma ve süreler kalır.
- Göz takibi ve ekran izni saklanmaz, her testte sorulur. Göz ayarı girişteki adla bellekte tutulur; depoya yazılmaz, sayfa yenilenince silinir.
  Ayarda kamera karesi yoktur: öğretilen noktalar ve her birinin 10 × 6'ya küçültülmüş gri göz örneği durur. Kamera yine her testte açılıp kapanır.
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
- Denetim: GitHub Actions (`.github/workflows/denetim.yml`) her push'ta birim testleri, derlemeyi ve uçtan uca testleri çalıştırır;
  yayın yapmaz, gizli anahtar istemez.
- Geri alma: bozuk sürümü `git revert <commit>` ile geri al ve `dev`'e it (yeniden yayınlanır). Acil durumda Cloudflare'de
  Workers & Pages → `ibe` → Deployments → önceki sürüm → **Rollback**; Netlify'da Deploys → önceki yayın → **Publish deploy**.
- Yazma izni bütün depoyu kapsar. Çekmeden önce yabancı değişiklik var mı bak: `git fetch && git diff --stat HEAD origin/dev`

## Yapı

```
src/
  veri/      menu.ts (üç sitenin ortak ürünleri) · kavramlar.ts (akademik metinler)
  olcum/     durum.ts (saf indirgeyici, özet, saklama) · baglam.tsx (React bağı, useSite)
  lab/       üst çubuk, paneller, görev kartı, kavram paneli
  siteler/   selale/ · spiral/ · cevik/  (her biri kendi görünümüyle)
  giris/     giriş (sunum + iki etkinlik), Tasarım Pusulası sayfası
  kur/       Etkinlik 2: secenekler.ts (konu, yazı, renk, modüller, bölgeler) · oyun.ts (yöntem, gizli ihtiyaç, risk, filtre) ·
             durum.ts (saf indirgeyici, JSON olaylar) · Filtre.tsx · ModulerSite.tsx + site.css · Kroki.tsx (seçenek krokileri) · Kur.tsx · cizim/ (konu başına 12 öğe + 1 tanıtım çizimi)
  goz/       Etkinlik 2 göz takibi: kaynak.ts (kütüphanenin arkasında durduğu arayüz) · webgazer.ts · izin.ts (kamera, yalnız bu sekme) ·
             oturum.ts (akışların tek sahibi) · kisi.ts (göz ayarı, bellekte) · hesap.ts (pay, ortalama, sapma) · kayit.ts (saklama) · onay, kalibrasyon, ısı ve tıklama haritası ekranları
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
Adresler: `#/katil` (tek seferlik giriş, `?oda=KOD`), `#/` (giriş), `#/sunum`, `#/pusula`, `#/tasarimlar`, `#/kur`, `#/tasarim/selale`, `#/tasarim/spiral`, `#/tasarim/cevik`, `#/sonuclar`, `#/projeler`, `#/izle` (projektör, girişsiz).
