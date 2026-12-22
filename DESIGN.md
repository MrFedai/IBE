# İBE Laboratuvarı — tasarım (DESIGN.md)

Ortak temel: `~/PROJECTS/claude-ortak/tasarim/TEMEL.md` (tasarım anlayışı, renk, hiyerarşi, yerleşim, erişilebilirlik,
tasarım kapısı). Web dosyasına dokununca kendiliğinden yüklenir. Burada yalnız bu projenin farkı ve değerleri.
Çelişirse bu belge kazanır; kod ile belge çelişirse kod geçerli, fark not edilir.
Tokenlar `src/index.css`; renkler FAI kitinden değil, sunumdan.

## Ortak çizgi: sunum (21.12.2026, kullanıcı)
Kabuk, Hafta 12 sunumunun (`public/projeler/IBE-Hafta12-Sunum/site/index.html`) dilini konuşur: temiz, düzenli, minimalist; sunum çerçevesiyle
kabuk aynı sayfa gibi durur.
- **Zemin ve mürekkep:** krem kâğıt + koyu mürekkep; koyu temada gece yeşili + krem yazı. Kabukta mavi yok.
- **Vurgu lime, eylem mürekkep:** dolu düğme açıkta mürekkep (yazı beyaz), koyuda lime (yazı mürekkep). Lime açık temada yalnız dolgudur
  (seçili segment, ilerleme, kapak / kahraman alan); yazı ya da ince çizgi rengi olmaz (kâğıtta karşıtlığı yok). Odak halkası turuncu, 3 px, 3 px boşluk.
- **Üç yazı sesi:** büyük başlık serif (`.sayfa-baslik`: sunumla aynı yığın, normal ağırlık, sıkı harf aralığı), gövde Geist, küçük etiket (`.etiket`) mono + BÜYÜK HARF + aralıklı
  (üst bar markası, bölüm üst yazısı, sayaç `01 / 17`). Ekranda tek serif başlık; kart ve panel başlıkları Geist kalır.
- **Düğme hap:** `.dgm` 999 köşe, 1 px çizgi, saydam zemin; dolu olan ekranda tektir. Girdi 8, modal 14. İki satırlı seçim kutusu (Etkinlik 2 parçaları,
  memnuniyet puanı) kontrol köşesi 8 alır; sitenin üstünde yüzen düğme `bg-surface` taşır.
- **Kutu kalır (kullanıcı):** `.kart` (yüzey + 1 px çizgi + 10 köşe) ve örnek sitelerle Etkinlik 2'nin kutuları (yöntem zeminli başlık, numaralı adım, üç panel)
  olduğu gibi durur; yalnız renkleri yeni tokenlardan gelir. Yöntem renkleri değişmez. Kart kenarı `line2`'dir: `line` krem zeminde kutuyu seçtirmiyordu.
- **Önizleme paspartuda:** giriş kartlarının üstündeki görüntü kartın kenarına dayanmaz; `surface2` zemin + 12 iç boşluk + 8 köşeli `line2` çerçeve.
  Üç ayrı görünüşlü önizleme (slayt, ekran görüntüsü, site) aynı çerçevede durur. Üç kart ≥ 900'de üç sütun, altında tek sütun. Lime / mürekkep kenar yalnız sıradaki kartta.
- **Az öğe:** ayrım boşluk ve kıl çizgiyle; üst bar ayrı yüzey değil, zeminde + alt çizgi. Sol üstte yaprak işareti (`50% 0 50% 0`) + mono marka.
  Aynı işi gören iki kontrol aynı ekranda durmaz (ör. sunum sayfasında kabuğun ve sunumun **Tam ekran**'ı).
- **Bir kez sorulur:** ad soyad, oda kodu ve kalibrasyon kişi başına bir kez alınır (kamera ve ekran izni her testte sorulur: deneyen değişir); bilinen şey yeniden sorulmaz, yalnız
  değiştirilebilir. Yeniden sormak ancak kişi değiştiyse (başkası deniyor) ya da ölçüm bozulduysa (pencere boyutu, kamera kesildi).
- Siteler (Şelale, Spiral, Çevik, kurulan site) bu çizginin dışındadır; bilinçli kusurları ve kendi tokenları aynen kalır.

## Kimlik
- İki katman: **kabuk** (üst bar, paneller, sonuçlar, projeler) TEMEL'e uyar; **üç örnek site** ve Etkinlik 2'de kurulan site kendi görünümünü taşır, TEMEL dışıdır.
- Şelale resmi, tutarlı ve çalışan bir kurum sitesidir. Kusurları yalnız yöntemin sonucudur ve bilinçlidir: kurum dili, onay adımları, belirsiz hata
  iletileri, reddedilen değişiklik talebi. Bunlar düzeltilmez; yöntemden gelmeyen abartı (reklam, kaçan / çalışmayan düğme, dağınık görünüm) eklenmez.
- Spiral ve Çevik kendi değişkenleriyle çalışır (`--sp-*`, `--cv-*`); kabuk tokenları sitelere, siteninkiler kabuğa taşınmaz.
- Kurulan site (`src/kur/site.css`) yalnız `--ms-*` kullanır; renkler `secenekler.ts`'te, karşıtlık ≥ 4.5 birim testinde. Her modül kendi
  `data-*` özniteliğiyle biçimlenir, ötekini bilmez; `data-bolge` adları değişmez, kapatılan modülün bölgesi işaretlemeden çıkar.
- Öğe çizimleri (`src/kur/cizim/`): düz renk, çizgisiz, en az üç doygun renk, 120 birim kare; zemin rengi çizimin kendindedir, temadan renk
  almaz. Yemeğin bir bölümü örnek sitelerin `Tabak` çizimidir. Fotoğraf ve dış kaynak yok.
- Kampanya bandı her temada aynı sarıdır (`BANT`): dikkati görevden bilerek çeker, hareket etmez. Simgeli menü ve düğmede erişilebilir ad hep var.
- Kurulan sitede ölçü `--dokun`, `--aralik`, `--yan`, `--simge` ile Dokunma alanından gelir. Altta: çubuk `sticky`, liste arkasından kayar. Hamburger: ☰ logonun solunda
  (telefonda sağ üst köşe tam ekran düğmesinindir), liste aynı `data-bolge="menu"` kutusunda aşağı açılır, altındakini oynatmaz; seçince ve Esc ile kapanır.
- Tema koyu + açık, sistem temasını izlemez (seçim `localStorage` `ibe-tema-v2`, yalnız düğmeyle yazılır). Varsayılan koyu (gece yeşili;
  kullanıcı, 22.12.2026), açık tema durur. Kabuğun teması sitelerinkini değiştirmez; Çevik'in kendi tema ve palet ayarı vardır.
- Birincil (mürekkep / lime): birincil düğme, süren panelin kenarı. Seçili segment ve kutu lime soft (`primary-soft`); odak ayrı renk (turuncu).
- Yöntem renkleri `--selale`, `--spiral`, `--cevik`: simge, adım çubuğu, grafik serisi. Anlam ya da etkileşim rengi olarak kullanılmaz.
  `Sembol` yöntem renginde dolu kutu + beyaz simgedir; `.yontem-zemin` + `yontemRengi(id)` hafif renkli zemin verir
  (panel başlığı, giriş kartı satırı, sonuç tablosu başlığı). Yazı yöntem renginde olmaz.
- Yazı boyu `rem`; kök `clamp(15px, 0.42vw + 10px, 21px)`: masaüstünde. Uzaktan okunsun diye projektör modu (aşağıda).

## Yerleşim
| Kırılım | Genişlik | Düzen | Kaydırma |
|---|---|---|---|
| Geniş | ≥ 900 | Üst bar + üç panel yan yana; görev metni ≥ 1200'de üst barla aynı satırda | Sayfa kaymaz |
| Telefon | < 900 | Üst bar + üstte yapışkan Şelale / Spiral / Çevik segmenti + tek site | Sayfa kayar |

- Telefonda üst bar iki satır: marka + sağda ad (uzun ad kısalır), altında simge düğmeleri tek satır (360 px'te de). Ad, düğme grubunun dışındadır.
  Örnek site ekranlarında da öyle: Duraklat / Sürdür ve Tasarımlara dön yalnız simge (ad ekran okuyucuda), durum yazısı ("Çevik sürüyor") markanın
  altında, Görev metni düğmelerin altında; yedi düğme sığsın diye aralık dar telefonda daralır (dokunma alanı 44 kalır).

- Örnek siteler: görev metni yalnız üst çubukta, sitenin üstündeki kartta tekrarlanmaz. Kart siteyi karartmaz (perde, gradyan yok).
  Dolu düğme ekranda tek: önerilen sitenin **Görevi başlat**'ı ya da duran görevin **Sürdür**'ü. Üst çubukta yalnız **Duraklat / Sürdür**, ilk görevden sonra.
- Kavramlar: ölçüm şeridi (büyük sayı) + kavram kartları; "Arayüzde" satırı yöntem zemininde, Tartışma vurgu (soft) kartta.
- Siteler pencereye değil panele göre uyarlanır (`@container`). Tam ekranda ≥ 1500'de site 1.35 büyür (normal mod).

### Projektör modu
Kodda eski adıyla durur (`data-sunum`, `sunum:`, `ibe-sunum`); "Sunum" yalnız Hafta 12 slaytlarıdır.
Üst bardaki projektör simgesi (`aria-pressed`, `localStorage` `ibe-sunum`) `<html data-sunum>` yazar; yalnız ≥ 900'de etkilidir.
- **Ölçü:** slayt puntosu = yazı boyu px × üst öğelerin `zoom`'u / pencere yüksekliği × 540. Ana yazı (başlık, görev metni, düğme, seçenek,
  sonuç değeri) ≥ 18, öteki ≥ 12. `--punto` bir puntonun pikselidir; 4:3'ten dar pencerede genişliğe bağlanır.
- **Kabuk** `rem` ile büyür (kök 14.2 punto). Yeni ana yazı 1.27rem'den küçükse `s18`, ikincil yazı 0.85rem'den küçükse `s12` sınıfını alır;
  `.dgm` kendiliğinden 18'dir. Yalnız bu moda özgü düzen `sunum:` önekiyle yazılır, normal mod değişmez.
- **Siteler** tek `zoom` ile, kendi oranları bozulmadan büyür: Şelale / Spiral / Çevik 1.64 (üçü aynı), kurulan site 1.27. Genel bakıştaki
  ve giriş kartındaki önizlemeler (`data-onizleme`) tabandan muaf; yanlarındaki ad, durum ve düğmeler değil.
- Pusula'nın çerçevesi `zoom` ile büyür (1 piksel = 1 punto): en küçük yazısı 12, düğmeleri 14 punto. Yerleşimi (`style.css`, 22.12.2026):
  ≥ 700 px'te sayfa tam genişlik, soru kutuları ikişer ikişer, tek kalan beşinci iki sütuna yayılır; kutu daralınca önce A / B / C alt alta geçer.
  Yazı kök `font-size` ile ekranla büyür (açıklama 1280'de 16, 1920'de 20 piksel); 700 altı telefon görünümü değişmedi. İçeriği 21.12.2026'da kullanıcının
  isteğiyle sadeleşti (5 soru × 16, ikonlar; `CLAUDE.md`); başka değişiklik yine istenmeden yapılmaz.
- Gizlenen ikincil bilgi: alt başlıklar, giriş kartındaki kategori listesi, örnek site ekranlarında gezinme düğmelerinin adı (simge ve erişilebilir ad kalır).
- Sığmayan dikey kayar. Kur'da "Solda" ve "Simgeli" menü önizlemede ≥ 24rem'de yanda durur; 4:3 ekranda önizleme bundan dardır, menü üstte görünür.

## Navigasyon
- Ayrı sekme çubuğu yok: ana ekran üç kart (Sunum + iki etkinlik); sıradakinin düğmesi dolu. **Etkinlikler**, **Sonuçlar**, **Projeler** üst bar düğmesi.
  Sonuçlar'dan **Tasarımlara dön**. Görev ve Sıfırla yalnız örnek site ekranlarında. Girişsiz açılan her sayfa (izleyici hariç) önce `#/katil`'e gider.
- Sıra: katılım → Sunum → Etkinlik 1 Tasarım Pusulası → Etkinlik 2 Yöntemi sen uygula.
- Örnek siteler (**Örnek: aynı sipariş, üç yöntem**, `ORNEK_ADI`) akışta değil: girişte kartı yok, **Projeler**'deki **Örnek siteleri aç** ile açılır;
  ölçümleri Sonuçlar'da kalır.
- Adresler: `#/katil` (`?oda=KOD`), `#/`, `#/sunum`, `#/tasarimlar`, `#/tasarim/<selale|spiral|cevik>`, `#/pusula`, `#/kur`, `#/sonuclar`, `#/projeler`, `#/izle` (canlı izleyici; girişte kartı yok, Bağlan penceresinden açılır). Siteler hep bağlı kalır, yarım sipariş kaybolmaz; Sunum ve Pusula da ilk açılıştan sonra öyle.

## Davranış
- Geniş ekranda (≥ 900) **Görevi başlat**, **Sürdür** ve **Sıradaki** siteyi tam ekranda (`#/tasarim/<id>`) açar; görev tek sitede, tam genişlikte yapılır.
  Üçlü görünüm genel bakıştır: önerilen sıradaki sitenin **Görevi başlat** düğmesi dolu, ötekiler çerçeveli. Telefon (< 900) değişmez.
  Görev sürerken **Yan yana**'ya dönülürse saat durur; devam edince aynı site tam ekranda açılır, yarım sipariş korunur.
- Panel başlığında sığmayan ikincil yazı (İngilizce ad) gizlenir, kesilip "…" ile bırakılmaz.
- Aynı anda tek görevin saati işler; tasarım değiştirmek, Kavramlar, Sonuçlar ve Projeler saati durdurur.
- Göreve götürmeyen öğe `data-yanlis`, tıklanamayan ama geçerli yer `data-gecerli` taşır; arayüz değişince ölçüm bozulmasın.
- Silme geri alınmaz, önce onay penceresi sorar (Sıfırla, bakış kayıtları: `SilDugmesi`).
- Üst bar: ad düğmesi (Çıkış yap) her ekranda, ad ekranda bir kez yazar. Sonuçlar'daki **Yeni katılımcı** da çıkıştır, örnek sitelere döner.
- Girişte sıradaki kart (`src/giris/sira.ts`): sunum bir kez açıldıysa Etkinlik 1; Pusula'da kategori bitti ya da Etkinlik 2 başladıysa 2.
- Bir kez sorulur: katılımdaki oda koduyla Etkinlik 2 kendiliğinden bağlanır (Ayrıl'a basılan sekme hariç). Teslim testinde ad sorulmaz;
  girişteki kişinin göz ayarı bu sayfa oturumunda duruyorsa 9 + 3 yerine 3 nokta (**Kontrole başla**).
  Büyük sapma ya da değişen pencere boyutu tam ayara döner.
- Teslim testi izinleri (Etkinlik 2): önce ekran paylaşımı, sonra göz takibi; bağımsızdır, her testte işaretsiz gelir, reddetmek de düğmeye tek tıktır.
  Düğmenin yazısı ve simgesi seçime göre değişir. Yalnız ekran seçilirse ayar ekranı açılmaz.
  Ayar tam ekran pencerededir (Esc = vazgeç), tek hareket öğretilir: bak ve tıkla.
- Etkinlik 2 başlangıcı: konu, sitenin kendi tanıtım görseliyle seçilir (seçilinin adı lime soft zeminde; kilitliyken ötekiler soluk). Projektöre bağlıyken kilitli değildir:
  öğretmenin önerdiği konu seçili gelir, altındaki küçük yazı öneriyi adıyla söyler; kilit yalnız o cihazda teslimden sonra. Yöntem kartı = yöntem
  zemininde simge + ad + akış cümlesi, altında üç numaralı adım. Metinler `oyun.ts`'te, adım tek satıra sığacak kadar kısa. Üç düğme de doludur: eşit seçenek.
  16:9 projektör modunda kaydırmadan sığar; 4:3'te dikey kayar.
- Etkinlik 2 seçim paneli dört risk başlığıdır (Okunabilirlik, Renk, Ekran boyu, Dikkat); kaynağı `RISKLER` (`oyun.ts`), Spiral'in risk ekranıyla aynı liste.
  Başlık ayırıcı çizginin üstünde durur, satır yemez; kural notu başlığın satırındadır. 13 parça 9 satır: Yazı boyu + Düğme ve Düzen + Dokunma alanı
  bir satırı paylaşır (ad üstte), Arama + Kampanya da (ad solda). Menü beş hücre tek satır. Seçenek hep görünür düğmedir, açılan liste yok.
  Modüllerde küçük kroki (dolu = modülün kendisi); Durum gösterimi ve Tanıtım alanında adın solunda, ötekilerde üstünde (yükseklik için).
  Üç yöntemde 1920x1080 ve 1366x768'de kaymaz; 1280x720'de 3 piksel, geri bildirimli Çevik sprintinde 24 piksel kayar (onay düğmesi hep görünür).
  Yöntemin kilitlediği parça `disabled` + kilit simgesi + %45 opaklık.
- Gizli ihtiyaç filtreleri testte yalnız test edilen sitenin kutusundadır (`data-filtre`); üst bar ve **Görevi bırak** filtresiz. Yanıp sönme, titreme, geçiş yok.
- Karşılaştırmada **Siteleri filtreyle gör** (`FiltreSec`): dört hap, seçilisi lime soft zeminde. Geniş ekranda başlık satırının sağında (önizlemelerin boyu
  azalmaz), telefonda önizlemelerin hemen üstünde. Başka hiçbir ekranda yok: gizli ihtiyacı önceden ele verir. Filtre ekran karesine değil sitenin
  kendisine uygulanır, bu yüzden ısı / tıklama haritasının yerine site gelir. Açılıştaki ilk iki öğe biri uygun biri değildir: renk körlüğü örneği önizlemede görülür.
- Proje boyutu sorusu (`BoyutSorusu soru`): yalnız takım cihazında, izleyicide yok. ≥ 1280'de (sunum modu dışında; `yanyana:`) tablonun sağındaki yarıda, her boyut tek satır
  (ad · yöntemler · neden); böylece ekran 1366x768'de de kaymaz, önizleme en az 10rem kalır. Daha darda önizlemelerden sonra, düğmelerden önce (sayfa kayar).
  Sonuçlar'da aynı kutu yalnız gösterir (başlığı "Etkinlik 2: …"), **Yanıtı değiştir** yalnız karşılaştırmada.
- Sonuçlar: girişli kişi seçili açılır; hiç kaydı yoksa ve başkasının varsa "Bütün katılımcılar". Pusula'nın altında **Etkinlik 2: Yöntemi sen uygula**
  teslim tablosu (yeniden eskiye, "Bütün katılımcılar"da Kişi sütunu da var; bitmeyen testin süresi altında "Süre doldu" / "Görev bırakıldı"). Gizli ihtiyacın adı
  yazmaz: takım onu karşılaştırmada öğrenir. Telefonda tablo kendi kutusunda yana kayar. Özetteki Etkinlik 2 kutusu teslim sayısını, altında bakış kaydını yazar.
- "Telefonda tek el" testinde Solda, Izgara ve Liste masaüstü dizilişini korur (`--masaustu`, `site.css`): sıkışır ama her düğme tıklanır, site yana taşmaz (e2e).
- Durum renkleri (`DURUM_RENGI`) beyazda ≥ 4.5, döteranopide birbirine karışır (birim testi); "Yalnız renk" bilinçli kusurdur.
  1024 × 768 ve üstünde hepsi kaydırmadan sığar; ana düğme kaydırma alanının dışındadır, daha kısa ekranda da görünür.
- Bölge tablosunda sitede olmayan bölge "Bu sitede yok", ortalamada kimsenin görmediği "Ölçülmedi" yazar; %0 yalnız vardı ama bakılmadı demektir.
- Canlı yansıtma: Kur üst satırında **Projektöre bağlan** (anahtar var, kod yok ya da ayrılmışsa); bağlıyken yeşil "Projektöre yansıtılıyor" (kopuksa turuncu
  "bağlantı bekleniyor") + **Ayrıl**, testte yalnız yazı. İzleyici: oda kodu kahraman (birincil renk); takımlar en çok 3 sütun yan yana,
  her kutunun aşama satırının başında konusu (simge + ad, `text` renginde; ayrı sütun değil, dar kutuda başlığı sıkıştırır; takımlar ayrı konu kurabilir), karşılaştırmada konular farklıysa tabloda **Konu** satırı,
  test edilen kutunun kenarı birincil; masaüstü takımının sitesi kutuyu doldurur, telefon takımınınki (penceresi < 900) telefonun genişliğinde, ortada, ince çerçeveli (`data-onizleme`: punto testinden muaf).
  Büyütülen takım ekranın tamamını kaplar (telefon boya göre, en çok 1:2 orana dek büyür); ad, aşama ve küçült düğmesi sol altta yüzer. Bakış noktası
  birincil halka (dışında zemin renginde ince ikinci halka: beyaz sitede iki temada da seçilir), son tıklama turuncu halka (1,5 sn, bir kez; yanıp sönmez). "Bağlantı koptu" kutunun altında turuncu şerit, son durum görünür kalır.
- Tıklama haritası (**Nereye tıkladı?**): doğru mavi, yanlış kırmızı + beyaz çarpı; beyaz halka ve koyu dış çizgi her tema renginin üstünde seçtirir.
  Renkler yalnız haritada ve göstergesinde. Isı haritasıyla aynı yerlerde durur, ikisi birlikte çizilmez.
- Isı haritası tek renk (turuncudan koyu kırmızıya, seyrekte saydam), lekenin yarıçapı ölçülen sapma kadardır (50–250 piksel); sayılar yanındaki
  bölge tablosunda, sapma hep görünür. Turuncu yalnız haritada, yöntem rengi sayılmaz.

## Tokenlar (`src/index.css`)
Sunumun `--paper`, `--ink`, `--night`, `--lime`, `--orange` değerlerinden. Yöntem renkleri projenin kendi rengidir.
Metin renkleri üç yüzeyde de ≥ 4.5 (`src/karsitlik.test.ts`). Seçili (lime soft) zeminde koyu temada `muted` yetmez: açıklama `text` olur.
| Token | Koyu | Açık |
|---|---|---|
| bg | #14282D | #F5F2E6 |
| surface | #1A3238 | #FCFAF3 |
| surface2 | #213C42 | #ECE8D9 |
| line | #2B4449 | #D9DACD |
| line2 | #47625F | #B9C1B6 |
| text | #F5F2E6 | #192529 |
| muted | #A9B8B2 | #495B5E |
| primary (dolgu) | #D8FA61 | #192529 |
| primary-ust (primary üstü yazı) | #192529 | #FFFFFF |
| primary-ink | #D8FA61 | #192529 |
| primary-soft | vurgu %16 | vurgu %55 (≈ #E5F69D) |
| vurgu | #D8FA61 | #D8FA61 |
| odak | #FF936D | #DC5F30 |
| pos | #07D693 | #02754D |
| neg | #F47D83 | #C62B34 |
| warn | #FFAA06 | #935602 |
| selale | #E0601C | #C94F0C |
| spiral | #8F60E6 | #7748D6 |
| cevik | #01A584 | #028F73 |
| yontem-oran | %16 | %12 |

- Çevik'in chroma'sı TEMEL eşiğinin altında (koyu 0.125, açık 0.112): turkuazda sRGB sınırı bu, ton değişmesin diye kalır.
- Yazı tipi: Geist (`@fontsource-variable/geist`), sayı `tabular-nums`. Spiral ve Çevik siteleri ile kurulan sitenin "Düz" / "Daktilo"
  seçeneği IBM Plex'te kalır. Geist'te ₺ yok; kabukta geçmez. Serif başlık `Georgia, "Times New Roman", serif` (sistem yazı tipi, dosya yüklenmez; harf aralığı −0.04em, satır 1.05) ve
  mono etiket `--font-mono` (IBM Plex Mono; 600, BÜYÜK HARF, aralık 0.09em, en az 12 piksel / projektörde 12 punto). `lang="tr"` i → İ çevirir.
- Yazı tipi dosyası ağırlık adıyla alınır (`400.css`), alt küme adıyla değil: alt küme dosyası `unicode-range` taşımaz, "a" ile "b" karışır.

- Köşe: kart 10, kontrol 8, modal 14, düğme hap 999 (TEMEL ölçeği).
- Kabuk düğmesi `.dgm` (birincil `.dgm-ana`, ikon `.dgm-ikon`), kart `.kart`. En az yükseklik 2.25rem, dokunmatikte 44 px.

## Doğrulama
- E2e'nin baktığı boyutlar: 1920×1080, 1366×768, 1280×720, 390×844 (yatay taşma + sipariş verilebilirliği).
- Projektör modu (`e2e/sunum.spec.ts`): 1920×1080, 1366×768, 1280×800, 1024×768'de her ekranın puntosu, yatay taşması, ana düğmelerine ulaşılması.
  Ekran başına en küçük punto: `PUNTO=1 npm run e2e -- sunum`.
- Çekim: `EKRAN=<klasör> npm run e2e`.

## TEMEL'den fark ve geçmiş kararlar
- 21.12.2026 (kullanıcı): kabuk sunumun çizgisine çekildi ("Ortak çizgi"); kutu tasarımı kalır. TEMEL'den farklar: vurgu mavi değil
  (eylem mürekkep, vurgu lime), açık temada birincil dolgu nötr (canlılık lime dolgu + yöntem renklerinden gelir, §7.9 yine geçerli),
  kabukta serif başlık ve mono etiket var, düğme hap. Varsayılan tema 22.12.2026'dan beri koyu (gece yeşili). 20.12.2026'nın kit renkleri kalktı; Geist kaldı.
  Koyu `neg` ilk hesapta #F47C82 idi; `surface2`'de 4.499 kaldığı için #F47D83 oldu.
- 20.12.2026 (kullanıcı): kabuk Geist + kit v1.2.0 renkleri (renkler 21.12.2026'da değişti); 16.12.2026'daki "IBM Plex kalır" kararı kalktı. Siteler etkilenmez.
- Kodda böyle, ayrıca karara bağlanmadı: telefonda alt menü yerine üstte segment (üç tasarım arasında geçiş, ana bölüm değil).
