# İBE Laboratuvarı — tasarım (DESIGN.md)

Ortak temel: `~/PROJECTS/claude-ortak/tasarim/TEMEL.md` (tasarım anlayışı, renk, hiyerarşi, yerleşim, erişilebilirlik,
tasarım kapısı). Web dosyasına dokununca kendiliğinden yüklenir. Burada yalnız bu projenin farkı ve değerleri.
Çelişirse bu belge kazanır; kod ile belge çelişirse kod geçerli, fark not edilir.
Kit: FAI ailesi `kit/tokens/fai.tokens.json`; kodda `src/index.css`.

## Kimlik
- İki katman: **kabuk** (üst bar, paneller, sonuçlar, projeler) TEMEL'e uyar; **üç site** ve Etkinlik 3'te kurulan site kendi görünümünü taşır, TEMEL dışıdır.
- Şelale resmi, tutarlı ve çalışan bir kurum sitesidir. Kusurları yalnız yöntemin sonucudur ve bilinçlidir: kurum dili, onay adımları, belirsiz hata
  iletileri, reddedilen değişiklik talebi. Bunlar düzeltilmez; yöntemden gelmeyen abartı (reklam, kaçan / çalışmayan düğme, dağınık görünüm) eklenmez.
- Spiral ve Çevik kendi değişkenleriyle çalışır (`--sp-*`, `--cv-*`); kabuk tokenları sitelere, siteninkiler kabuğa taşınmaz.
- Kurulan site (`src/kur/site.css`) yalnız `--ms-*` kullanır; renkler `secenekler.ts`'te, karşıtlık ≥ 4.5 birim testinde. Her modül kendi
  `data-*` özniteliğiyle biçimlenir, ötekini bilmez; `data-bolge` adları değişmez, kapatılan modülün bölgesi işaretlemeden çıkar.
- Öğe çizimleri (`src/kur/cizim/`): düz renk, çizgisiz, en az üç doygun renk, 120 birim kare; zemin rengi çizimin kendindedir, temadan renk
  almaz. Yemeğin bir bölümü Etkinlik 2'nin `Tabak` çizimidir. Fotoğraf ve dış kaynak yok.
- Kampanya bandı her temada aynı sarıdır (`BANT`): dikkati görevden bilerek çeker, hareket etmez. Simgeli menü ve düğmede erişilebilir ad hep var.
- Tema koyu + açık, varsayılan koyu, sistem temasını izlemez (seçim `localStorage` `ibe-tema`). Kabuğun teması sitelerinkini değiştirmez;
  Çevik'in kendi tema ve palet ayarı vardır.
- Vurgu (mavi): birincil düğme, süren panelin kenarı, seçili segment, odak.
- Yöntem renkleri `--selale`, `--spiral`, `--cevik`: simge, adım çubuğu, grafik serisi. Anlam ya da etkileşim rengi olarak kullanılmaz.
  `Sembol` yöntem renginde dolu kutu + beyaz simgedir; `.yontem-zemin` + `yontemRengi(id)` hafif renkli zemin verir
  (panel başlığı, giriş kartı satırı, sonuç tablosu başlığı). Yazı yöntem renginde olmaz.
- Yazı boyu `rem`; kök `clamp(15px, 0.42vw + 10px, 21px)`: masaüstünde. Projektör için sunum modu (aşağıda).

## Yerleşim
| Kırılım | Genişlik | Düzen | Kaydırma |
|---|---|---|---|
| Geniş | ≥ 900 | Üst bar + üç panel yan yana; görev metni ≥ 1200'de üst barla aynı satırda | Sayfa kaymaz |
| Telefon | < 900 | Üst bar + üstte yapışkan Şelale / Spiral / Çevik segmenti + tek site | Sayfa kayar |

- Etkinlik 2: görev metni yalnız üst çubukta, sitenin üstündeki kartta tekrarlanmaz. Kart siteyi karartmaz (perde, gradyan yok).
  Dolu düğme ekranda tek: önerilen sitenin **Görevi başlat**'ı ya da duran görevin **Sürdür**'ü. Üst çubukta yalnız **Duraklat / Sürdür**, ilk görevden sonra.
- Kavramlar: ölçüm şeridi (büyük sayı) + kavram kartları; "Arayüzde" satırı yöntem zemininde, Tartışma mavi kartta.
- Siteler pencereye değil panele göre uyarlanır (`@container`). Tam ekranda ≥ 1500'de site 1.35 büyür (normal mod).

### Sunum modu
Üst bardaki projektör simgesi (`aria-pressed`, `localStorage` `ibe-sunum`) `<html data-sunum>` yazar; yalnız ≥ 900'de etkilidir.
- **Ölçü:** slayt puntosu = yazı boyu px × üst öğelerin `zoom`'u / pencere yüksekliği × 540. Ana yazı (başlık, görev metni, düğme, seçenek,
  sonuç değeri) ≥ 18, öteki ≥ 12. `--punto` bir puntonun pikselidir; 4:3'ten dar pencerede genişliğe bağlanır.
- **Kabuk** `rem` ile büyür (kök 14.2 punto). Yeni ana yazı 1.27rem'den küçükse `s18`, ikincil yazı 0.85rem'den küçükse `s12` sınıfını alır;
  `.dgm` kendiliğinden 18'dir. Yalnız bu moda özgü düzen `sunum:` önekiyle yazılır, normal mod değişmez.
- **Siteler** tek `zoom` ile, kendi oranları bozulmadan büyür: Şelale / Spiral / Çevik 1.64 (üçü aynı), kurulan site 1.27. Genel bakıştaki
  ve giriş kartındaki önizlemeler (`data-onizleme`) tabandan muaf; yanlarındaki ad, durum ve düğmeler değil.
- Pusula'nın içeriğine dokunulmaz, çerçevesi `zoom` ile büyür (1 piksel = 1 punto): en küçük yazısı 12, düğmeleri 14 punto.
- Gizlenen ikincil bilgi: alt başlıklar, giriş kartındaki kategori listesi, Etkinlik 2 ekranlarında gezinme düğmelerinin adı (simge ve erişilebilir ad kalır).
- Sığmayan dikey kayar. Kur'da "Solda" ve "Simgeli" menü önizlemede ≥ 24rem'de yanda durur; 4:3 ekranda önizleme bundan dardır, menü üstte görünür.

## Navigasyon
- Ayrı sekme çubuğu yok: ana ekran üç etkinlik kartı; sıradakinin düğmesi dolu. **Etkinlikler**, **Sonuçlar**, **Projeler** üst bar düğmesi.
  Sonuçlar'dan **Tasarımlara dön**. Görev, katılımcı ve Sıfırla yalnız Etkinlik 2 ekranlarında.
- Adresler: `#/`, `#/pusula`, `#/tasarimlar`, `#/kur`, `#/tasarim/<selale|spiral|cevik>`, `#/sonuclar`, `#/projeler`, `#/izle` (canlı izleyici; girişte kartı yok, Bağlan penceresinden açılır). Siteler hep bağlı kalır, yarım sipariş kaybolmaz; Pusula da ilk açılıştan sonra öyle.

## Davranış
- Geniş ekranda (≥ 900) **Görevi başlat**, **Sürdür** ve **Sıradaki** siteyi tam ekranda (`#/tasarim/<id>`) açar; görev tek sitede, tam genişlikte yapılır.
  Üçlü görünüm genel bakıştır: önerilen sıradaki sitenin **Görevi başlat** düğmesi dolu, ötekiler çerçeveli. Telefon (< 900) değişmez.
  Görev sürerken **Yan yana**'ya dönülürse saat durur; devam edince aynı site tam ekranda açılır, yarım sipariş korunur.
- Panel başlığında sığmayan ikincil yazı (İngilizce ad) gizlenir, kesilip "…" ile bırakılmaz.
- Aynı anda tek görevin saati işler; tasarım değiştirmek, Kavramlar, Sonuçlar ve Projeler saati durdurur.
- Göreve götürmeyen öğe `data-yanlis`, tıklanamayan ama geçerli yer `data-gecerli` taşır; arayüz değişince ölçüm bozulmasın.
- Silme geri alınmaz, önce onay penceresi sorar (Sıfırla, bakış kayıtları: `SilDugmesi`).
- Göz takibi izinleri (Etkinlik 3): kutular işaretsiz gelir, reddetmek de düğmeye tek tıktır; ekran izni göz takibi seçilmeden açılmaz.
  Ayar tam ekran pencerededir (Esc = vazgeç), tek hareket öğretilir: bak ve tıkla.
- Etkinlik 3 başlangıcı: konu, sitenin kendi tanıtım görseliyle seçilir (seçilinin adı dolu mavi; kilitliyken ötekiler soluk). Yöntem kartı = yöntem
  zemininde simge + ad + akış cümlesi, altında üç numaralı adım. Metinler `oyun.ts`'te, adım tek satıra sığacak kadar kısa. Üç düğme de doludur: eşit seçenek.
  16:9 sunum modunda kaydırmadan sığar; 4:3'te dikey kayar.
- Etkinlik 3 seçim paneli üç gruptur (Görünüm, Sayfa, Ürünler); grupları çizgi ayırır, adları yalnız ekran okuyucuda (12 parça sığsın).
  Solda ad, sağda seçenek; Yazı boyu ve Durum gösterimi yarım genişlikte, ad üstte. Modüllerde küçük kroki (dolu = modülün kendisi).
  Yöntemin kilitlediği parça `disabled` + kilit simgesi + %45 opaklık.
- Gizli ihtiyaç filtreleri yalnız test edilen sitenin kutusundadır (`data-filtre`); üst bar ve **Görevi bırak** filtresiz. Yanıp sönme, titreme, geçiş yok.
- "Telefonda tek el" testinde Solda, Izgara ve Liste masaüstü dizilişini korur (`--masaustu`, `site.css`): sıkışır ama her düğme tıklanır, site yana taşmaz (e2e).
- Durum renkleri (`DURUM_RENGI`) beyazda ≥ 4.5, döteranopide birbirine karışır (birim testi); "Yalnız renk" bilinçli kusurdur.
  1024 × 768 ve üstünde hepsi kaydırmadan sığar; ana düğme kaydırma alanının dışındadır, daha kısa ekranda da görünür.
- Bölge tablosunda sitede olmayan bölge "Bu sitede yok", ortalamada kimsenin görmediği "Ölçülmedi" yazar; %0 yalnız vardı ama bakılmadı demektir.
- Canlı yansıtma: Kur üst satırında **Projektöre bağlan** (anahtar varsa); bağlıyken yeşil "Projektöre yansıtılıyor" (kopuksa turuncu
  "bağlantı bekleniyor") + **Ayrıl**, testte yalnız yazı. İzleyici: oda kodu kahraman (birincil renk); takımlar en çok 3 sütun yan yana,
  test edilen kutunun kenarı birincil; site kutuyu doldurur, kutu genişliğine göre dizilir (telefon görünümü büyütülmez; `data-onizleme`: punto testinden muaf). Bakış noktası
  birincil halka, son tıklama turuncu halka (1,5 sn, bir kez; yanıp sönmez). "Bağlantı koptu" kutunun altında turuncu şerit, son durum görünür kalır.
- Isı haritası tek renk (turuncudan koyu kırmızıya, seyrekte saydam), lekenin yarıçapı ölçülen sapma kadardır (50–250 piksel); sayılar yanındaki
  bölge tablosunda, sapma hep görünür. Turuncu yalnız haritada, yöntem rengi sayılmaz.

## Tokenlar (`src/index.css`)
Kabuk renkleri = kit v1.2.0 (20.12.2026); yöntem renkleri projenin kendi rengi.
| Token | Koyu | Açık |
|---|---|---|
| bg | #070D1C | #F3F5F9 |
| surface | #0C1528 | #FFFFFF |
| surface2 | #101C33 | #F1F4F9 |
| line | #1A2843 | #E0E5EE |
| line2 | #273958 | #CBD3E1 |
| text | #E7ECF6 | #0E1626 |
| muted | #93A0B8 | #566178 |
| primary | #2F6FE4 | #2563D6 |
| primary-ink | #5D93FF | #1F55BE |
| primary-soft | %16 | %12 |
| pos | #07D693 | #027F53 |
| neg | #F0565E | #CF3039 |
| warn | #FFAA06 | #A25F02 |
| selale | #E0601C | #C94F0C |
| spiral | #8F60E6 | #7748D6 |
| cevik | #01A584 | #028F73 |
| yontem-oran | %16 | %12 |

- Çevik'in chroma'sı TEMEL eşiğinin altında (koyu 0.125, açık 0.112): turkuazda sRGB sınırı bu, ton değişmesin diye kalır.
- Yazı tipi: Geist (`@fontsource-variable/geist`), sayı `tabular-nums`. Spiral ve Çevik siteleri ile kurulan sitenin "Düz" / "Daktilo"
  seçeneği IBM Plex'te kalır (`font-mono` yalnız sitelerde). Geist'te ₺ yok; kabukta geçmez.
- Yazı tipi dosyası ağırlık adıyla alınır (`400.css`), alt küme adıyla değil: alt küme dosyası `unicode-range` taşımaz, "a" ile "b" karışır.

- Köşe: kart 10, kontrol 8, modal 14 (TEMEL ölçeği).
- Kabuk düğmesi `.dgm` (birincil `.dgm-ana`, ikon `.dgm-ikon`), kart `.kart`. En az yükseklik 2.25rem, dokunmatikte 44 px.

## Doğrulama
- E2e'nin baktığı boyutlar: 1920×1080, 1366×768, 1280×720, 390×844 (yatay taşma + sipariş verilebilirliği).
- Sunum modu (`e2e/sunum.spec.ts`): 1920×1080, 1366×768, 1280×800, 1024×768'de her ekranın puntosu, yatay taşması, ana düğmelerine ulaşılması.
  Ekran başına en küçük punto: `PUNTO=1 npm run e2e -- sunum`.
- Çekim: `EKRAN=<klasör> npm run e2e`.

## TEMEL'den fark ve geçmiş kararlar
- 20.12.2026 (kullanıcı): kabuk Geist + kit v1.2.0 renkleri; 16.12.2026'daki "IBM Plex kalır" kararı kalktı. Siteler etkilenmez.
- Kodda böyle, ayrıca karara bağlanmadı: telefonda alt menü yerine üstte segment (üç tasarım arasında geçiş, ana bölüm değil).
