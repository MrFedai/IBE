const CATEGORIES = [
      {
        id: 'ecommerce',
        name: 'E-Ticaret',
        shortName: 'E-Ticaret',
        icon: '🛒',
        description: 'Çevrimiçi alışveriş deneyimi için arayüz kararlarını seç.',
        questions: [
          {
            prompt: 'Ürün görselleri listeleme ekranında nasıl görünmeli?',
            options: [
              { key: 'A', title: 'Küçük görsel, bol teknik bilgi', desc: 'Aynı ekranda çok sayıda ürün, fiyat ve özellik yan yana.' },
              { key: 'B', title: 'Orta boy görsel ve puan dengesi', desc: 'Görsel, yıldız puanı ve kargo bilgisi dengeli dağılsın.' },
              { key: 'C', title: 'Büyük, dikkat çekici vitrin kartları', desc: 'Görsel ön planda olsun, kullanıcı kaydırırken keşfetsin.' }
            ]
          },
          {
            prompt: 'Arayüzde animasyon, kampanya sayaçları ve rozetler olsun mu?',
            options: [
              { key: 'A', title: 'Sade ve dikkat dağıtmayan düzen', desc: 'Gereksiz hareket yok; kullanıcı sadece aradığına odaklansın.' },
              { key: 'B', title: 'Sadece kritik indirimlerde küçük etiket', desc: 'Kararı kolaylaştıran sınırlı vurgular yeterli.' },
              { key: 'C', title: 'Evet, hareketli banner ve rozetler bol olsun', desc: 'Flaş indirim, çok satanlar ve canlı kampanyalar öne çıksın.' }
            ]
          },
          {
            prompt: 'Satın alma süreci nasıl ilerlemeli?',
            options: [
              { key: 'A', title: 'Tek tıkla doğrudan hızlı satın alma', desc: 'Ayrı adımlarla vakit kaybetmeden siparişi bitir.' },
              { key: 'B', title: 'Standart sepet ve özet adımları', desc: 'Sepeti kontrol et, kargo ve adresi adım adım onayla.' },
              { key: 'C', title: 'Önerili ve çok adımlı keşif süreci', desc: 'Sepette tamamlayıcı ürünler ve kupon fırsatları sunulsun.' }
            ]
          },
          {
            prompt: 'Ana sayfa kullanıcıyı nasıl karşılamalı?',
            options: [
              { key: 'A', title: 'Doğrudan arama çubuğu ve net kategoriler', desc: 'Ne alacağını bilen kullanıcı hemen arasın.' },
              { key: 'B', title: 'Hem arama hem öne çıkan listeler', desc: 'Hem hedef odaklı hem vitrin gezintisine uygun olsun.' },
              { key: 'C', title: 'Kişiselleştirilmiş kampanya akışı', desc: 'İlgi alanına göre sürekli güncellenen dinamik bir akış.' }
            ]
          },
          {
            prompt: 'Filtreleme paneli ekranda nerede ve nasıl durmalı?',
            options: [
              { key: 'A', title: 'Sol tarafta teknik özellik ağırlıklı sabit liste', desc: 'Marka, teknik özellik ve satıcı filtreleri hep açık.' },
              { key: 'B', title: 'Üstte hızlı etiketler, solda standart filtreler', desc: 'En çok kullanılan filtreler tek tıkla erişilebilir olsun.' },
              { key: 'C', title: 'Görsel hikayeler ve "Sana Özel" hızlı seçiciler', desc: 'Klasik filtre yerine trend ve popüler etiketler öne çıksın.' }
            ]
          },
          {
            prompt: 'Ürün detay sayfasında kullanıcı yorumları nasıl sunulmalı?',
            options: [
              { key: 'A', title: 'Puan dağılımı ve filtrelenebilir metin yorumlar', desc: 'Doğrudan doğrulanmış alıcı yorumlarına ve soru-cevaba odaklan.' },
              { key: 'B', title: 'Özet puan kartı ve fotoğraflı yorum sekmesi', desc: 'Hem özet hem görsel kanıt dengeli verilsin.' },
              { key: 'C', title: 'Büyük fotoğraflı kullanıcı galerisi ve kalp/beğeni', desc: 'Ürünü gerçek kişilerin üzerinde görmek karar verdirsin.' }
            ]
          }
          ,
          {
            prompt: 'Kargo ve teslimat vaadi nasıl sunulmalı?',
            options: [
              { key: 'A', title: 'Net teslimat tarihi ve ücretsiz kargo eşiği', desc: 'Sürpriz olmayan kesin lojistik bilgisi.' },
              { key: 'B', title: '"Bugün kargoda" rozeti ve tahmini aralık', desc: 'Hız ile güveni dengeleyen standart bilgi.' },
              { key: 'C', title: '"Şu kadar sürede alırsan yarın kapında" geri sayımı', desc: 'Aciliyet hissi uyandıran dinamik sayaç.' }
            ]
          },
          {
            prompt: 'Üye girişi / hesap oluşturma ne zaman istenmeli?',
            options: [
              { key: 'A', title: 'Satın alma anında hızlı tek ekran doğrulama', desc: 'Gezinirken kullanıcıyı hiç durdurma.' },
              { key: 'B', title: 'Misafir alışverişi veya üyelik seçeneği sunarak', desc: 'Kullanıcıya tercih hakkı tanı.' },
              { key: 'C', title: 'İlk girişte kupon/puan vaadiyle hemen üye yap', desc: 'Kişiselleştirme ve bildirim izni için erken kayıt.' }
            ]
          },
          {
            prompt: 'Arama çubuğu yazarken nasıl davranmalı?',
            options: [
              { key: 'A', title: 'Sadece sade metin önerileri ve kategori eşleşmesi', desc: 'Hızlı ve dikkat dağıtmayan otomatik tamamlama.' },
              { key: 'B', title: 'Popüler aramalar ve geçmiş aramalar listesi', desc: 'Kullanıcının sık baktığı terimlere hızlı dönüş.' },
              { key: 'C', title: 'Küçük ürün görselli, fiyatlı ve kampanyalı canlı sonuçlar', desc: 'Daha Enter’a basmadan vitrin gösterimi.' }
            ]
          },
          {
            prompt: 'Sepetten vazgeçme veya ürün karşılaştırma nasıl yönetilmeli?',
            options: [
              { key: 'A', title: '"Daha sonra al" listesi ve teknik özellik tablosu', desc: 'Rasyonel karar vermeyi kolaylaştıran araçlar.' },
              { key: 'B', title: 'Sepette fiyat düşüşü bildirimi ve benzer ürün önerisi', desc: 'Kararsız kullanıcıya nazik hatırlatma.' },
              { key: 'C', title: '"Son 3 ürün!" uyarısı ve sepette ekstra indirim', desc: 'Sepeti terk etmeyi önleyen güçlü teşvik.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'Amazon',
            url: 'https://www.amazon.com.tr',
            examples: [{ name: 'Newegg', url: 'https://www.newegg.com' }, { name: 'Alibaba', url: 'https://www.alibaba.com' }],
            badge: 'Görev & Hız Odaklı Tasarım',
            color: 'bg-slate-900 text-white',
            summary: 'Verdiğin cevaplar sade, bilgi yoğun ve doğrudan satın alma görevine odaklanan bir arayüzü işaret ediyor. Kullanıcıyı oyalamadan aradığı ürüne ulaştırmak temel önceliğin.',
            hciNote: 'KOST açısından bakıldığında bu yaklaşım, ne alacağını bilen ve zaman kaybetmek istemeyen kullanıcı profili (Slayt 30) için optimize edilmiştir.'
          },
          B: {
            site: 'Hepsiburada',
            url: 'https://www.hepsiburada.com',
            examples: [{ name: 'n11', url: 'https://www.n11.com' }, { name: 'Pazarama', url: 'https://www.pazarama.com' }],
            badge: 'Dengeli & Karşılaştırma Odaklı',
            color: 'bg-orange-600 text-white',
            summary: 'Hem filtreleme ve teknik karşılaştırma yapabilen hem de kampanyaları görebilen dengeli bir yapı seçtin. Ne tamamen katı ne de aşırı gösterişli bir arayüz.',
            hciNote: 'Görev analizi (Slayt 31) açısından hem araştırma yapan hem de fırsat kollayan geniş bir kitleyi destekler.'
          },
          C: {
            site: 'Trendyol',
            url: 'https://www.trendyol.com',
            examples: [{ name: 'Temu', url: 'https://www.temu.com' }, { name: 'Shein', url: 'https://www.shein.com' }],
            badge: 'Görsel Keşif & Dinamik Tasarım',
            color: 'bg-amber-600 text-white',
            summary: 'Büyük görseller, rozetler, canlı kampanyalar ve keşfe dayalı bir alışveriş deneyimi seçtin. Kullanıcının sitede vakit geçirip yeni ürünler keşfetmesini hedefliyorsun.',
            hciNote: 'Bu modelde etkileşim sadece işlevsel değil, aynı zamanda duygusal ve keşif odaklıdır; ancak aşırı yükleme riskine karşı sürekli test (Slayt 28) gerektirir.'
          }
        }
      },
      {
        id: 'dictionary',
        name: 'Sözlük & Öğrenme',
        shortName: 'Sözlük',
        icon: '📖',
        description: 'Slayttaki Dağarcık örneğinden ilhamla kelime/dil arayüzünü tasarla.',
        questions: [
          {
            prompt: 'Genel görsel dil nasıl olmalı?',
            options: [
              { key: 'A', title: 'Resmi, ciddi ve tamamen metin odaklı', desc: 'Akademik referans kaynağı gibi sade ve net.' },
              { key: 'B', title: 'Düzenli, okunaklı ve sade eğitim arayüzü', desc: 'Temiz tipografi, net bölümler ve sakin renkler.' },
              { key: 'C', title: 'Renkli, maskotlu ve oyunlaştırılmış', desc: 'Özellikle çocukları ve yeni başlayanları çeken sıcak tasarım.' }
            ]
          },
          {
            prompt: 'Kullanıcı kelimeyle nasıl etkileşim kurmalı?',
            options: [
              { key: 'A', title: 'Sadece tanımı okuyup geçsin', desc: 'Hızlı bakış ve doğru yazım kontrolü yeterli.' },
              { key: 'B', title: 'Sesli telaffuz ve örnek cümle görsün', desc: 'Kelimenin kullanım bağlamını da dinleyip öğrensin.' },
              { key: 'C', title: 'Mini oyun, puan ve seviye ile öğrensin', desc: 'Etkileşimli alıştırmalarla aktif katılım sağlasın.' }
            ]
          },
          {
            prompt: 'Sonuç ekranında bilgi nasıl sunulmalı?',
            options: [
              { key: 'A', title: 'Temel anlam ve imla kılavuzu tek listede', desc: 'Klasik sözlük düzeni, ekstra katman yok.' },
              { key: 'B', title: 'Sekmelere ayrılmış anlam ve eş anlamlılar', desc: 'İhtiyaca göre açılan düzenli bilgi blokları.' },
              { key: 'C', title: 'Görsellerle desteklenmiş kısa kartlar', desc: 'Uzun metinler yerine akılda kalıcı görsel kartlar.' }
            ]
          },
          {
            prompt: 'Kullanıcı kelimeyi yanlış yazdığında ne olmalı?',
            options: [
              { key: 'A', title: '"Sözlükte bulunamadı" uyarısı verilsin', desc: 'Net ve kesin bir sistem geri bildirimi.' },
              { key: 'B', title: 'Benzer yazılışlı kelimeler listelensin', desc: 'Kullanıcının doğru kelimeyi bulmasına yardım etsin.' },
              { key: 'C', title: 'Motive edici ipucu ve yönlendirme çıksın', desc: 'Hata hissiyatını azaltan dostane bir rehberlik.' }
            ]
          },
          {
            prompt: 'Farklı yaş veya deneyim grupları için arayüz nasıl uyarlanmalı?',
            options: [
              { key: 'A', title: 'Herkes için tek, standart ve değişmeyen arayüz', desc: 'Kurum kimliği ve tutarlılık ön planda.' },
              { key: 'B', title: 'Başlangıç/İleri seviye etiketleriyle ayrılmış içerik', desc: 'Kullanıcı kendi seviyesine göre açıklamayı seçsin.' },
              { key: 'C', title: 'Yaşa göre sadeleşen özel mod ve sesli okuma', desc: 'Çocuklar veya yeni öğrenenler için görsel destek.' }
            ]
          },
          {
            prompt: 'Kullanıcının tekrar geri gelmesi için ne eklenmeli?',
            options: [
              { key: 'A', title: 'Hiçbir şey, sadece ihtiyaç duyduğunda gelsin', desc: 'Saf başvuru kaynağı yaklaşımı.' },
              { key: 'B', title: 'Günün kelimesi ve kişisel kelime defteri', desc: 'Öğrenilen kelimeleri kaydetme imkanı.' },
              { key: 'C', title: 'Günlük seri (streak), rozet ve liderlik tablosu', desc: 'Alışkanlık kazandıran oyunlaştırma döngüsü.' }
            ]
          }
          ,
          {
            prompt: 'Görsel ve işitsel erişilebilirlik nasıl desteklenmeli?',
            options: [
              { key: 'A', title: 'Yüksek kontrastlı metin ve ekran okuyucu uyumu', desc: 'Saf metin erişilebilirliği ön planda.' },
              { key: 'B', title: 'Yavaş ve normal hızda iki farklı sesli okuma', desc: 'Telaffuzu net duymak isteyen öğrenciler için.' },
              { key: 'C', title: 'Kelimeyi anlatan illüstrasyonlar ve animasyonlu ipuçları', desc: 'Görsel hafızayı tetikleyen çoklu ortam.' }
            ]
          },
          {
            prompt: 'Eş anlamlılar ve kelime ilişkileri nasıl gösterilmeli?',
            options: [
              { key: 'A', title: 'Tanım içinde sade tıklanabilir bağlantılarla', desc: 'Metin akışını bozmayan klasik sözlük linkleri.' },
              { key: 'B', title: 'Ayrı bir "Eş / Zıt Anlamlılar" sekmesi veya kutusuyla', desc: 'Yapılandırılmış ve kolay taranan ek bilgi.' },
              { key: 'C', title: 'Etkileşimli kelime haritası veya eşleştirme kartlarıyla', desc: 'Kelime dağarcığını oyunlaştırarak genişletme.' }
            ]
          },
          {
            prompt: 'Arama geçmişi ve favoriler nasıl sunulmalı?',
            options: [
              { key: 'A', title: 'Basit son aramalar listesi yeterli', desc: 'Hesap açmaya gerek kalmadan hızlı erişim.' },
              { key: 'B', title: 'Kategorilere ayrılmış kişisel kelime listeleri', desc: 'Sınava veya konuya göre çalışma desteleri.' },
              { key: 'C', title: 'Unutma eğrisine göre otomatik tekrar hatırlatması', desc: 'Aralıklı tekrar (spaced repetition) bildirimleri.' }
            ]
          },
          {
            prompt: 'Mobil cihazda tek elle kullanım nasıl kolaylaştırılmalı?',
            options: [
              { key: 'A', title: 'Üstte sabit arama kutusu ve sade kaydırma', desc: 'Standart web belge düzeni.' },
              { key: 'B', title: 'Hızlı harf fihristi ve sesli arama butonu', desc: 'Yazmadan kelimeye ulaşma kolaylığı.' },
              { key: 'C', title: 'Büyük dokunma hedefleri ve kaydırmalı kartlar', desc: 'Telefon ekranında oyun rahatlığında gezinme.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'TDK Güncel Türkçe Sözlük',
            url: 'https://sozluk.gov.tr',
            examples: [{ name: 'Kubbealtı Lugatı', url: 'https://lugatim.com' }, { name: 'Merriam-Webster', url: 'https://www.merriam-webster.com' }],
            badge: 'Resmi & Referans Odaklı',
            color: 'bg-rose-700 text-white',
            summary: 'Sade, dikkat dağıtmayan ve doğrudan doğru yazım/anlam bilgisine ulaştıran klasik referans yaklaşımını seçtin.',
            hciNote: 'Kullanıcı profili (Slayt 30) halihazırda ne aradığını bilen, hızlı doğrulama yapmak isteyen kişilerden oluşur.'
          },
          B: {
            site: 'Cambridge Dictionary',
            url: 'https://dictionary.cambridge.org',
            examples: [{ name: 'Oxford Learner’s', url: 'https://www.oxfordlearnersdictionaries.com' }, { name: 'Tureng', url: 'https://tureng.com' }],
            badge: 'Yapılandırılmış Öğrenme Aracı',
            color: 'bg-blue-700 text-white',
            summary: 'Sesli telaffuz, örnek cümleler ve sekmeli bilgi düzeniyle hem referans hem öğrenme dengesini kuran bir yapı seçtin.',
            hciNote: 'Görev analizi (Slayt 31), kullanıcının sadece anlam değil kullanım bağlamı aradığını varsayar.'
          },
          C: {
            site: 'Duolingo / Dağarcık',
            url: 'https://www.duolingo.com',
            examples: [{ name: 'Memrise', url: 'https://www.memrise.com' }, { name: 'Busuu', url: 'https://www.busuu.com' }],
            badge: 'Katılımcı & Oyunlaştırılmış Deneyim',
            color: 'bg-emerald-600 text-white',
            summary: 'Slayt 40–48’deki Dağarcık projesinde olduğu gibi, kullanıcıyı (özellikle gençleri/çocukları) görseller ve oyunlarla sürece katan bir tasarım seçtin.',
            hciNote: 'Katılımcı tasarım (Slayt 41) ile hedef kitlenin motivasyonu ve bilişsel seviyesi doğrudan arayüze yansıtılır.'
          }
        }
      },
      {
        id: 'health',
        name: 'Sağlık & Kamu',
        shortName: 'Sağlık/Kamu',
        icon: '🏥',
        description: 'Farklı yaş ve teknoloji deneyimine sahip kullanıcılar için randevu sistemi kurgula.',
        questions: [
          {
            prompt: 'Seçim adımları kullanıcıya nasıl sunulmalı?',
            options: [
              { key: 'A', title: 'Tek bir arama kutusuyla doğrudan hizmet bulma', desc: 'Menülerde kaybolmadan ne istediğini yazıp bul.' },
              { key: 'B', title: 'Adım adım ilerleyen kontrollü sihirbaz', desc: 'İl → Hastane → Klinik → Doktor sırasıyla hata payını azalt.' },
              { key: 'C', title: 'Doktor fotoğrafı ve uygun saat kartları', desc: 'Tek ekranda doktorları ve boş saatleri görsel olarak seç.' }
            ]
          },
          {
            prompt: 'Arayüzün genel tonu nasıl hissettirmeli?',
            options: [
              { key: 'A', title: 'Sade, hızlı ve görev odaklı kamu portalı', desc: 'Minimalist ve doğrudan iş bitirici.' },
              { key: 'B', title: 'Resmi, güvenli ve kural koyucu', desc: 'Kuralları ve onayları açıkça belirten ciddi yapı.' },
              { key: 'C', title: 'Sıcak, erişilebilir ve hizmet odaklı', desc: 'Kullanıcıyı rahatlatan modern kart tasarımı.' }
            ]
          },
          {
            prompt: 'Tarih ve saat seçimi nasıl yapılmalı?',
            options: [
              { key: 'A', title: 'Sade liste üzerinden tarih seçimi', desc: 'Ekstra görsel karmaşa olmadan net liste.' },
              { key: 'B', title: 'Klasik takvim ve zorunlu onay pencereleri', desc: 'Yanlış randevuyu önleyen ek doğrulama adımları.' },
              { key: 'C', title: '"En Yakın Uygun Saat" tek tık kısayolu', desc: 'Kullanıcıyı takvim taramaktan kurtaran akıllı kısayol.' }
            ]
          },
          {
            prompt: 'Aranan kriterde boş randevu yoksa sistem ne yapmalı?',
            options: [
              { key: 'A', title: 'Net biçimde "Sonuç bulunamadı" yazsın', desc: 'Sade ve kesin durum bildirimi.' },
              { key: 'B', title: 'Kuralları hatırlatıp yeni filtre seçtirsin', desc: 'Kullanıcıyı mevcut kurallar içinde yönlendirsin.' },
              { key: 'C', title: 'Otomatik olarak en yakın alternatifi önersin', desc: 'Boş dönmek yerine çözüm alternatifi sunsun.' }
            ]
          },
          {
            prompt: 'Yaşlı veya teknoloji deneyimi az kullanıcılar nasıl desteklenmeli?',
            options: [
              { key: 'A', title: 'Az metinli, yüksek kontrastlı sade butonlar', desc: 'Ekranda tek seferde sadece bir ana eylem.' },
              { key: 'B', title: 'Her adımda açıklayıcı uyarı kutuları', desc: 'Kullanıcının yanlış seçim yapmasını engelleyen rehber metin.' },
              { key: 'C', title: 'Canlı destek balonu ve telefonla yardım seçeneği', desc: 'Takıldığı anda insan desteğine bağlanabilme.' }
            ]
          },
          {
            prompt: 'İşlem tamamlandıktan sonra kullanıcıya ne gösterilmeli?',
            options: [
              { key: 'A', title: 'Sade özet ve PDF/belge indirme butonu', desc: 'Resmi kayıt ve arşivleme odaklı.' },
              { key: 'B', title: 'Onay kodu, kurallar ve iptal uyarısı', desc: 'Randevuya gelinmezse uygulanacak kuralların hatırlatılması.' },
              { key: 'C', title: 'Takvime ekle, yol tarifi al ve SMS hatırlatma', desc: 'Randevu gününe kadar süreci kolaylaştıran araçlar.' }
            ]
          }
          ,
          {
            prompt: 'Randevu iptali veya değişikliği nasıl yapılmalı?',
            options: [
              { key: 'A', title: 'Tek tıkla "İptal Et" ve net onay mesajı', desc: 'Bürokrasi olmadan hızlı işlem.' },
              { key: 'B', title: 'İptal gerekçesi ve kısıtlama uyarısı göstererek', desc: 'Sistem suistimalini önleyen kuralcı akış.' },
              { key: 'C', title: '"Başka Saate Taşı" butonuyla tek adımda güncelleme', desc: 'İptal edip baştan aramak yerine kolay erteleme.' }
            ]
          },
          {
            prompt: 'Kullanıcı geçmiş sağlık veya işlem kayıtlarına nasıl ulaşmalı?',
            options: [
              { key: 'A', title: 'Tarih sıralı sade tablo ve arama filtresi', desc: 'Arşiv ve belge doğrulama kolaylığı.' },
              { key: 'B', title: 'Kurum ve branş bazlı resmi kayıt listesi', desc: 'Detaylı resmi döküm ve barkodlu çıktı.' },
              { key: 'C', title: 'Zaman çizelgesi üzerinde görsel doktor ziyaret kartları', desc: 'Anlaşılır, hasta dostu sağlık geçmişi.' }
            ]
          },
          {
            prompt: 'Formlarda hata yapıldığında sistem nasıl tepki vermeli?',
            options: [
              { key: 'A', title: 'Hatalı alanın altında kısa kırmızı açıklama', desc: 'Klasik ve doğrudan form doğrulaması.' },
              { key: 'B', title: 'Ekranın üstünde resmi uyarı kutusu ve kural kodu', desc: 'Tüm eksikleri tek yerde toplayan ciddi uyarı.' },
              { key: 'C', title: 'Anlık yeşil/kırmızı ikonlarla yazarken rehberlik', desc: 'Kullanıcı gönder butonuna basmadan hatayı önleme.' }
            ]
          },
          {
            prompt: 'Yoğunluk veya bekleme anlarında arayüz nasıl davranmalı?',
            options: [
              { key: 'A', title: 'Sade yükleniyor çubuğu ve zaman aşımı uyarısı', desc: 'Hafif ve hızlı sayfa yüklemesi.' },
              { key: 'B', title: 'Güvenlik oturum sayacı ve sıra bilgisi', desc: 'Yüksek güvenlikli resmi oturum yönetimi.' },
              { key: 'C', title: 'İskelet ekran (skeleton) ve alternatif saat önerisi', desc: 'Bekleme hissini azaltan akıcı geçiş.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'e-Devlet Kapısı',
            url: 'https://www.turkiye.gov.tr',
            examples: [{ name: 'GOV.UK', url: 'https://www.gov.uk' }, { name: 'GİB İnteraktif', url: 'https://ivd.gib.gov.tr' }],
            badge: 'Doğrudan Arama & Görev Odaklı',
            color: 'bg-red-700 text-white',
            summary: 'Binlerce hizmet arasından tek arama çubuğuyla doğrudan hedefe ulaştıran, sade ve yüksek erişilebilirlikli bir yapı seçtin.',
            hciNote: 'Sosyo-teknik sistemlerde (Slayt 38) farklı eğitim ve bilgisayar deneyimine sahip milyonlarca kullanıcı için en düşük bilişsel yük hedeflenir.'
          },
          B: {
            site: 'MHRS (Merkezi Hekim Randevu)',
            url: 'https://www.mhrs.gov.tr',
            examples: [{ name: 'e-Nabız', url: 'https://enabiz.gov.tr' }, { name: 'Nüfus Randevu', url: 'https://randevu.nvi.gov.tr' }],
            badge: 'Kontrollü Adımlar & Kural Odaklı',
            color: 'bg-teal-700 text-white',
            summary: 'Adım adım ilerleyen, hata yapmayı önleyen onay pencereleri ve resmi kurallarla çerçevelenmiş bir randevu akışı seçtin.',
            hciNote: 'Kritik kamu hizmetlerinde yanlış işlem maliyetini düşürmek için kısıtlayıcı ama güvenli akışlar tercih edilir.'
          },
          C: {
            site: 'DoktorTakvimi',
            url: 'https://www.doktortakvimi.com',
            examples: [{ name: 'Doctolib', url: 'https://www.doctolib.fr' }, { name: 'Zocdoc', url: 'https://www.zocdoc.com' }],
            badge: 'Kart Yapısı & Hızlı Slot Seçimi',
            color: 'bg-emerald-700 text-white',
            summary: 'Doktor profilleri, hasta yorumları ve tek tıkla boş saat seçimi sunan, modern ve sıcak bir arayüz yaklaşımı seçtin.',
            hciNote: 'Kullanılabilirlik ölçütlerinden (Slayt 32) "memnuniyet" ve "verimlilik" boyutlarını öne çıkaran ticari/özel servis modelidir.'
          }
        }
      },
      {
        id: 'food',
        name: 'Yemek Siparişi',
        shortName: 'Yemek',
        icon: '🍔',
        description: 'Acıkmış ve hızlı karar vermek isteyen kullanıcı için sipariş deneyimi tasarla.',
        questions: [
          {
            prompt: 'Ana ekranda ilk olarak ne öne çıkmalı?',
            options: [
              { key: 'A', title: 'Büyük yemek fotoğrafları ve hızlı sepet', desc: 'Görünce iştah açan görseller ve anında sipariş.' },
              { key: 'B', title: 'Restoran puanı, yorumlar ve teslimat süresi', desc: 'Karar vermeden önce tüm restoranları kıyaslayabilme.' },
              { key: 'C', title: 'Kendi menünü adım adım oluşturma alanı', desc: 'Hamur, sos ve malzemeyi tek tek seçebilme.' }
            ]
          },
          {
            prompt: 'Ürün özelleştirme (sos, içecek seçimi) nasıl olmalı?',
            options: [
              { key: 'A', title: 'Tek tıkla varsayılanı ekle, uğraştırma', desc: 'Hızlı sipariş için minimum tıklama.' },
              { key: 'B', title: 'Tıklayınca açılan pencerede seçenek listesi', desc: 'Menü temiz kalsın, detaylar modalda açılsın.' },
              { key: 'C', title: 'Görsel adımlarla malzeme seçimi ve canlı fiyat', desc: 'Her eklemede toplam tutar anlık güncellensin.' }
            ]
          },
          {
            prompt: 'Menüde gezinme yapısı nasıl kurgulanmalı?',
            options: [
              { key: 'A', title: 'Büyük görselli kısa kategoriler', desc: 'Az seçenekle hızlı karar.' },
              { key: 'B', title: 'Üst sekmelerle bölünmüş uzun restoran menüsü', desc: 'Menüler, içecekler, tatlılar arasında hızlı geçiş.' },
              { key: 'C', title: 'Sipariş aşamalarını gösteren adım çubuğu', desc: 'Kullanıcı hangi adımda olduğunu her an bilsin.' }
            ]
          },
          {
            prompt: 'Tasarımın temel amacı ne olmalı?',
            options: [
              { key: 'A', title: '30 saniyede dürtüsel ve hızlı sipariş', desc: 'En az adımda ödeme ekranına ulaşmak.' },
              { key: 'B', title: 'Seçenekleri karşılaştırıp en iyi restoranı bulmak', desc: 'Puan, minimum tutar ve indirim kıyaslaması.' },
              { key: 'C', title: 'Ürünü kişiselleştirip kuryeyi canlı takip etmek', desc: 'Hazırlanma ve teslimat sürecini şeffaf izlemek.' }
            ]
          },
          {
            prompt: 'Sepet tutarı ve teslimat ücreti nerede görünmeli?',
            options: [
              { key: 'A', title: 'Ekranın altında sabit duran canlı sepet çubuğu', desc: 'Her eklemede tutar ve dakika bilgisi anında güncellensin.' },
              { key: 'B', title: 'Sepet ikonuna tıklayınca açılan detaylı özet', desc: 'İndirim kuponu ve teslimat notuyla birlikte net döküm.' },
              { key: 'C', title: 'Adım adım ilerleyen ödeme sihirbazının sağında', desc: 'Özelleştirmeyle eş zamanlı değişen fatura kartı.' }
            ]
          },
          {
            prompt: 'Önceki siparişini tekrarlamak isteyen kullanıcıya ne sunulmalı?',
            options: [
              { key: 'A', title: 'Ana ekranda "Tek Tıkla Tekrarla" butonu', desc: 'Hiç menü gezmeden aynı siparişi sepete at.' },
              { key: 'B', title: '"Favori Restoranlarım" listesi', desc: 'Sevilen yerlerin güncel menüsüne hızlı erişim.' },
              { key: 'C', title: 'Kayıtlı özel tariflerim / favori menülerim', desc: 'Kişiselleştirilmiş ürün kombinasyonunu saklama.' }
            ]
          }
          ,
          {
            prompt: 'İndirim kuponları ve promosyonlar nasıl uygulanmalı?',
            options: [
              { key: 'A', title: 'Sepette uygun kuponu otomatik uygula', desc: 'Kullanıcıya kod ezberletmeden anında indirim.' },
              { key: 'B', title: 'Ödeme adımında "Kupon Seç" listesi aç', desc: 'Birden fazla kampanya arasından seçim hakkı.' },
              { key: 'C', title: 'Menü içinde "2 Al 1 Öde" gibi görsel fırsat kutuları', desc: 'Sipariş verirken ekstra ürün eklemeye teşvik.' }
            ]
          },
          {
            prompt: 'Adres seçimi ve konum doğrulama nasıl olmalı?',
            options: [
              { key: 'A', title: 'GPS ile otomatik algıla ve tek tıkla onayla', desc: 'Kapı numarası yazmayı bile en aza indir.' },
              { key: 'B', title: 'Kayıtlı adresler (Ev/İş) ve detaylı kurye notu', desc: 'Farklı lokasyonlar arasında net ayrım.' },
              { key: 'C', title: 'Harita üzerinde pin sürükleme ve şube eşleştirme', desc: 'En yakın şubenin teslimat sınırını görsel görme.' }
            ]
          },
          {
            prompt: 'Restoran veya ürün puanlaması sipariş sonrası nasıl istenmeli?',
            options: [
              { key: 'A', title: 'Sadece 1–5 yıldız veya beğen/beğenme', desc: 'Kullanıcıyı yormayan 2 saniyelik geri bildirim.' },
              { key: 'B', title: 'Hız, servis ve lezzet için 3 ayrı puan + yorum', desc: 'Diğer kullanıcılara detaylı rehberlik.' },
              { key: 'C', title: 'Sipariş takip ekranının sonunda teşekkür kartıyla', desc: 'Sıcak marka kapanışı ve puan toplama.' }
            ]
          },
          {
            prompt: 'Alerjen, kalori veya içindekiler bilgisi nerede durmalı?',
            options: [
              { key: 'A', title: 'Sadece çok sorulan temel etiketler (Acılı / Vegan)', desc: 'Kartları metinle boğmadan hızlı bilgi.' },
              { key: 'B', title: 'Ürün detayında açılır "İçindekiler" satırı', desc: 'İhtiyaç duyanların kolayca açabileceği detay.' },
              { key: 'C', title: 'Her malzemenin yanında görsel ikon ve kalori sayacı', desc: 'Özelleştirme yaparken şeffaf besin takibi.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'GetirYemek',
            url: 'https://getir.com/yemek',
            examples: [{ name: 'Banabi / Getir', url: 'https://getir.com' }, { name: 'Gorillas', url: 'https://www.uber.com/tr/tr/eats' }],
            badge: 'Hız & Anlık Karar Odaklı',
            color: 'bg-violet-700 text-white',
            summary: 'Büyük görseller, az adım ve kullanıcının acelesini merkeze alan ultra hızlı bir sipariş deneyimi tasarladın.',
            hciNote: 'Görev tamamlama süresini (efficiency) en aza indirmeyi hedefleyen mobil öncelikli tasarım yaklaşımıdır.'
          },
          B: {
            site: 'Yemeksepeti',
            url: 'https://www.yemeksepeti.com',
            examples: [{ name: 'Trendyol Yemek', url: 'https://www.trendyol.com' }, { name: 'Migros Yemek', url: 'https://www.migros.com.tr' }],
            badge: 'Karşılaştırma & Filtre Odaklı',
            color: 'bg-pink-600 text-white',
            summary: 'Restoran puanları, kullanıcı yorumları ve detaylı menü sekmeleriyle karar destek odaklı bir pazar yeri tasarladın.',
            hciNote: 'Çok sayıda alternatif arasından seçim yaparken kullanıcının bilişsel yükünü filtrelerle yönetir.'
          },
          C: {
            site: 'Domino’s Türkiye',
            url: 'https://www.dominos.com.tr',
            examples: [{ name: 'Little Caesars', url: 'https://www.littlecaesars.com.tr' }, { name: 'Starbucks Mobil', url: 'https://www.starbucks.com.tr' }],
            badge: 'Kişiselleştirme & Canlı Takip',
            color: 'bg-sky-700 text-white',
            summary: 'Ürünü adım adım özelleştirmeye ve sipariş sonrası hazırlık aşamalarını şeffaf biçimde izlemeye dayalı marka deneyimi seçtin.',
            hciNote: 'Gould’un yinelemeli ve bütünleşik tasarım ilkeleriyle (Slayt 28) uyumlu, tek marka içi uçtan uca deneyim sunar.'
          }
        }
      },
      {
        id: 'education',
        name: 'Çevrimiçi Eğitim',
        shortName: 'Eğitim',
        icon: '🎓',
        description: 'Öğrencilerin yeni bir beceri öğreneceği çevrimiçi kurs arayüzünü şekillendir.',
        questions: [
          {
            prompt: 'Ders izleme ekranı nasıl görünmeli?',
            options: [
              { key: 'A', title: 'Sadece video ve temiz ders notu', desc: 'Sıfır dikkat dağıtıcı, tamamen öğrenme odaklı.' },
              { key: 'B', title: 'Video yanında haftalık plan ve ödev takvimi', desc: 'Akademik disiplin ve sertifika ilerlemesi görünsün.' },
              { key: 'C', title: 'Eğitmen profili, yorumlar ve puanlama vitrini', desc: 'Kursu seçmeden önce sosyal kanıt öne çıksın.' }
            ]
          },
          {
            prompt: 'Öğrencinin ilerleme hızı nasıl kurgulanmalı?',
            options: [
              { key: 'A', title: 'Tamamen serbest, istediği konuya atlasın', desc: 'Kendi hızında ve ihtiyacına göre ilerlesin.' },
              { key: 'B', title: 'Haftalık modüller ve teslim tarihleriyle', desc: 'Belirli bir müfredat düzeni içinde ilerlesin.' },
              { key: 'C', title: 'Modül listesi ve tamamlanma yüzdesiyle', desc: 'Ne kadarının bittiğini görerek motive olsun.' }
            ]
          },
          {
            prompt: 'Platformda motivasyon unsuru ne olmalı?',
            options: [
              { key: 'A', title: 'Sadece öğrenme ihtiyacı, ekstra vitrin yok', desc: 'Ücretsiz ve sade bilgi erişimi.' },
              { key: 'B', title: 'Üniversite onaylı sertifika ve akran değerlendirmesi', desc: 'Resmi akademik çıktı ve kariyer değeri.' },
              { key: 'C', title: 'Popüler kurs rozetleri ve pratik proje çıktıları', desc: 'Hızlı beceri kazanımı ve sektör odaklılık.' }
            ]
          },
          {
            prompt: 'Genel arayüz hissi nasıl olmalı?',
            options: [
              { key: 'A', title: 'Sade ve sakin dijital sınıf', desc: 'Göz yormayan, odaklanmayı kolaylaştıran tasarım.' },
              { key: 'B', title: 'Üniversite / akademi portalı', desc: 'Müfredat ve ölçme-değerlendirme merkezli yapı.' },
              { key: 'C', title: 'Kurs marketi ve keşif platformu', desc: 'Binlerce kurs arasından en iyisini seçtiren vitrin.' }
            ]
          },
          {
            prompt: 'Quiz veya alıştırma sırasında hata yapıldığında ne olmalı?',
            options: [
              { key: 'A', title: 'Adım adım çözüm ipucu açılsın', desc: 'Öğrenci cevabı ezberlemek yerine mantığını kavrasın.' },
              { key: 'B', title: 'Haftalık not ortalamasına etki edip yeniden deneme sınırı koyulsun', desc: 'Akademik ölçme ciddiyeti korunsun.' },
              { key: 'C', title: 'Doğru cevabı hemen gösterip ilgili video dakikasına yönlendirsin', desc: 'Hızlı pratik ve akıcı ilerleme sağlansın.' }
            ]
          },
          {
            prompt: 'Soru-cevap ve topluluk alanı nasıl çalışmalı?',
            options: [
              { key: 'A', title: 'Video altında sade yorum/soru alanı', desc: 'Konu bazlı hızlı soru sorma.' },
              { key: 'B', title: 'Haftalara göre ayrılmış resmi tartışma forumu', desc: 'Akran değerlendirmesi ve sınıf arkadaşlarıyla tartışma.' },
              { key: 'C', title: 'Eğitmen yanıtlı, en çok oylanan Q&A sekmesi', desc: 'Benzer soruyu soranların cevabı hemen bulması.' }
            ]
          }
          ,
          {
            prompt: 'Ders notları ve kaynak dosyalar nasıl sunulmalı?',
            options: [
              { key: 'A', title: 'Video altında sade metin özeti ve ek alıştırma', desc: 'Doğrudan konuyu pekiştirmeye yönelik.' },
              { key: 'B', title: 'Haftalık okuma listesi ve indirilebilir PDF/slaytlar', desc: 'Üniversite ders izlencesi düzeni.' },
              { key: 'C', title: 'Kaynaklar sekmesinde tek tıkla indirilen proje dosyaları', desc: 'Uygulamalı eğitim için pratik dosya erişimi.' }
            ]
          },
          {
            prompt: 'Video oynatıcıda hangi kontroller öncelikli olmalı?',
            options: [
              { key: 'A', title: 'Hız ayarı, altyazı ve transkript takibi', desc: 'Öğrenme hızına göre esnek okuma/dinleme.' },
              { key: 'B', title: 'Video içi duraklatmalı ara sorular ve not alma', desc: 'Dikkat dağılmasını önleyen aktif kontrol.' },
              { key: 'C', title: 'Bölüm işaretçileri ve zaman damgalı yer imi ekleme', desc: 'Önemli dakikalara sonradan hızlı dönüş.' }
            ]
          },
          {
            prompt: 'Mobil uygulamada çevrimdışı öğrenme nasıl olmalı?',
            options: [
              { key: 'A', title: 'Konu paketlerini tek tıkla indir, internetsiz çalış', desc: 'Eşit erişim ve düşük veri tüketimi.' },
              { key: 'B', title: 'Tüm haftayı indir ve ilerlemeyi sonra eşitle', desc: 'Yolculukta bile müfredattan kopmama.' },
              { key: 'C', title: 'Sadece seçili ders videolarını önbelleğe al', desc: 'Depolama alanını koruyan pratik çözüm.' }
            ]
          },
          {
            prompt: 'Kurs tamamlandığında öğrenciye ne sunulmalı?',
            options: [
              { key: 'A', title: 'Ustalık puanı ve sıradaki önerilen konu', desc: 'Sürekli öğrenme zinciri.' },
              { key: 'B', title: 'Doğrulanabilir dijital sertifika ve LinkedIn paylaşımı', desc: 'Kariyer ve CV odaklı resmi çıktı.' },
              { key: 'C', title: 'Bitirme sertifikası + ilgili ileri seviye kurs indirimi', desc: 'Yeni beceriye geçişi teşvik eden vitrin.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'Khan Academy',
            url: 'https://tr.khanacademy.org',
            examples: [{ name: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu' }, { name: 'EBA', url: 'https://www.eba.gov.tr' }],
            badge: 'Saf Öğrenme & Dikkat Dostu',
            color: 'bg-indigo-700 text-white',
            summary: 'Ticari vitrinlerden uzak, öğrencinin sadece konuyu anlamasına ve kendi hızında pratik yapmasına odaklanan sade bir arayüz seçtin.',
            hciNote: 'Kullanıcı gereksinimi (Slayt 26) doğrudan "öğrenme" olarak tanımlandığında, arayüzdeki tüm ikincil öğeler temizlenir.'
          },
          B: {
            site: 'Coursera',
            url: 'https://www.coursera.org',
            examples: [{ name: 'edX', url: 'https://www.edx.org' }, { name: 'BTK Akademi', url: 'https://www.btkakademi.gov.tr' }],
            badge: 'Akademik Plan & Müfredat Odaklı',
            color: 'bg-blue-800 text-white',
            summary: 'Haftalık ders planı, ödev takvimi ve sertifika ilerlemesini merkeze alan yapılandırılmış bir eğitim portalı seçtin.',
            hciNote: 'Süreç-yönlü yaklaşım (Slayt 7) gereği öğrencinin öğrenme yolculuğunu haftalara bölerek yönetir.'
          },
          C: {
            site: 'Udemy',
            url: 'https://www.udemy.com',
            examples: [{ name: 'Skillshare', url: 'https://www.skillshare.com' }, { name: 'Domestika', url: 'https://www.domestika.org' }],
            badge: 'Kurs Vitrini & Beceri Pazarı',
            color: 'bg-purple-700 text-white',
            summary: 'Yıldızlı puanlar, öğrenci yorumları ve modül yüzdeleriyle hem seçim hem hızlı beceri kazanımı sunan bir platform seçtin.',
            hciNote: 'İki farklı görevi (kurs seçme ve kurs izleme) aynı arayüzde dengelemeye çalışan hibrit bir İBE örneğidir.'
          }
        }
      },
      {
        id: 'travel',
        name: 'Seyahat & Konaklama',
        shortName: 'Seyahat',
        icon: '✈️',
        description: 'Uçuş veya konaklama arayan kullanıcı için güven ve keşif dengesini kur.',
        questions: [
          {
            prompt: 'Ana sayfa kullanıcıyı nasıl karşılamalı?',
            options: [
              { key: 'A', title: 'Sadece nereden-nereye ve tarih kutusu', desc: 'Sıfır reklam, sıfır görsel karmaşa; anında fiyat ara.' },
              { key: 'B', title: 'Arama çubuğu altında popüler şehirler ve fırsatlar', desc: 'Hem net arama hem fiyat/puan karşılaştırması.' },
              { key: 'C', title: 'Kategori ikonları (Dağ Evi, Deniz, Tasarım) ve büyük fotoğraflar', desc: 'Nereye gideceğini bilmeyen kullanıcıya ilham ver.' }
            ]
          },
          {
            prompt: 'Fiyat ve uygunluk bilgisi nasıl gösterilmeli?',
            options: [
              { key: 'A', title: 'Takvim üzerinde günlük fiyat grafiği', desc: 'En ucuz günü tek bakışta yakalamayı sağla.' },
              { key: 'B', title: 'Kırmızı "Son 2 oda kaldı!" ve indirim rozetleri', desc: 'Hızlı karar vermeye yönlendiren aciliyet vurguları.' },
              { key: 'C', title: 'Vergiler dahil net toplam fiyat ve ev sahibi notu', desc: 'Sürpriz masraf olmadan şeffaf maliyet.' }
            ]
          },
          {
            prompt: 'Arama sonuçlarında harita ve liste ilişkisi nasıl olmalı?',
            options: [
              { key: 'A', title: 'Sade karşılaştırma tablosu ve sıralama', desc: 'Fiyat, süre ve aktarma odaklı net liste.' },
              { key: 'B', title: 'Solda yoğun filtreler, ortada detaylı bilgi kartları', desc: 'Ücretsiz iptal, kahvaltı dahil gibi kriterlerle daraltma.' },
              { key: 'C', title: 'Sağda canlı fiyat pinli harita, solda büyük fotoğraf kartları', desc: 'Konum ve mekan atmosferini aynı anda deneyimleme.' }
            ]
          },
          {
            prompt: 'Güven unsuru (yorumlar ve puanlar) nasıl sunulmalı?',
            options: [
              { key: 'A', title: 'Sadece temel özellik ve fiyat/performans etiketi', desc: 'Nesnel verilerle hızlı eleme.' },
              { key: 'B', title: '10 üzerinden sayısal puan ("Harika 8.9") ve kategori alt puanları', desc: 'Temizlik, konum ve fiyat puanlarını ayrı ayrı kıyasla.' },
              { key: 'C', title: 'Süper Ev Sahibi rozeti ve hikaye anlatımlı yorumlar', desc: 'Kurumsal otel yerine kişisel güven ve deneyim hissi.' }
            ]
          },
          {
            prompt: 'Filtre seçenekleri ne kadar detaylı olmalı?',
            options: [
              { key: 'A', title: 'Sadece en temel 3–4 filtre (fiyat, aktarma, saat)', desc: 'Kullanıcıyı onlarca kutucukla yorma.' },
              { key: 'B', title: 'Her detayı kapsayan kapsamlı onay kutuları', desc: 'Özel banyo, balkon, evcil hayvan gibi tüm detaylar.' },
              { key: 'C', title: 'Deneyim ve yaşam tarzı temalı görsel filtreler', desc: 'Havuzlu, manzaralı, doğa içinde gibi temalar.' }
            ]
          },
          {
            prompt: 'Rezervasyon öncesi son adım nasıl hissettirmeli?',
            options: [
              { key: 'A', title: 'Hızlı yönlendirme ve net fiyat uyarısı', desc: 'Fiyatın normalden ucuz/pahalı olduğunu söyleyip işlemi bitir.' },
              { key: 'B', title: 'Ücretsiz iptal garantisi ve adım adım güvence özeti', desc: 'Risk algısını azaltan net kurallar.' },
              { key: 'C', title: 'Ev sahibine mesaj atma ve seyahat planı oluşturma', desc: 'Kişisel iletişimle başlayan sıcak konaklama süreci.' }
            ]
          }
          ,
          {
            prompt: 'Esnek tarih arayan kullanıcıya nasıl kolaylık sağlanmalı?',
            options: [
              { key: 'A', title: '"+/- 3 gün" ve "En Ucuz Ay" matrisi', desc: 'Fiyat optimizasyonu yapan gezginler için.' },
              { key: 'B', title: 'Tarih kutusunda esnek gün seçme onay kutusu', desc: 'Standart arama akışını bozmayan ek seçenek.' },
              { key: 'C', title: '"Hafta Sonu Kaçamağı" veya "Herhangi Bir Zaman" modu', desc: 'Planı kesin olmayanlara ilham veren keşif.' }
            ]
          },
          {
            prompt: 'Konaklama veya uçuş detay sayfasında ilk ne görülmeli?',
            options: [
              { key: 'A', title: 'Net bagaj/aktarma kuralları ve fiyat geçmişi', desc: 'Sürpriz ek ücretleri önleyen şeffaf özet.' },
              { key: 'B', title: 'Oda tipleri, kahvaltı seçenekleri ve iptal tablosu', desc: 'Aynı tesisin farklı paketlerini kıyaslama.' },
              { key: 'C', title: '5 fotoğraflı büyük kolaj ve evin öne çıkan özellikleri', desc: 'Mekanın ruhunu ve atmosferini hissettirme.' }
            ]
          },
          {
            prompt: 'Dil ve para birimi değişimi nerede olmalı?',
            options: [
              { key: 'A', title: 'Sayfa altında veya üstte sade tek satır seçici', desc: 'Minimalist ve görünmez ama erişilebilir.' },
              { key: 'B', title: 'Üst barda bayrak ikonu ve anlık kur çevirici', desc: 'Uluslararası seyahatlerde hızlı kontrol.' },
              { key: 'C', title: 'Konuma göre otomatik ayarla, isterse profilden değiştirsin', desc: 'Arayüzü butonlarla kalabalıklaştırmama.' }
            ]
          },
          {
            prompt: 'Favoriye ekleme / kaydetme nasıl çalışmalı?',
            options: [
              { key: 'A', title: 'Fiyat düştüğünde e-posta atan "Fiyat Takibi" anahtarı', desc: 'Doğru anı bekleyen kullanıcıya otomasyon.' },
              { key: 'B', title: 'Kalp ikonuyla "Seyahat Listem" klasörüne ekle', desc: 'Aday otelleri sonradan arkadaşlarla kıyaslama.' },
              { key: 'C', title: 'Arkadaşlarla ortak oylanabilen "İstek Listeleri"', desc: 'Grup tatillerinde katılımcı karar alma.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'Google Flights / Seyahat',
            url: 'https://www.google.com/travel/flights',
            examples: [{ name: 'Skyscanner', url: 'https://www.skyscanner.com.tr' }, { name: 'Kayak', url: 'https://www.kayak.com' }],
            badge: 'Veri & Hız Odaklı Minimalizm',
            color: 'bg-sky-700 text-white',
            summary: 'Sade arama, fiyat grafikleri ve sıfır görsel gürültü ile en hızlı ve nesnel kararı vermeyi sağlayan bir arayüz seçtin.',
            hciNote: 'Kullanıcının birincil görevi (en uygun bileti/oteli bulmak) dışındaki tüm ikna ve pazarlama öğeleri elenmiştir.'
          },
          B: {
            site: 'Booking.com',
            url: 'https://www.booking.com',
            examples: [{ name: 'Hotels.com', url: 'https://tr.hotels.com' }, { name: 'Otelz', url: 'https://www.otelz.com' }],
            badge: 'Kapsamlı Filtre & Karar Desteği',
            color: 'bg-blue-900 text-white',
            summary: 'Detaylı filtreler, sayısal puanlar ve "son oda" gibi karar hızlandırıcı etiketlerle dolu yoğun bir karşılaştırma platformu seçtin.',
            hciNote: 'Yüksek bilgi yoğunluğu sunarken, ücretsiz iptal gibi güven sinyalleriyle kullanıcının karar kaygısını azaltır.'
          },
          C: {
            site: 'Airbnb',
            url: 'https://www.airbnb.com.tr',
            examples: [{ name: 'Vrbo', url: 'https://www.vrbo.com' }, { name: 'Couchsurfing', url: 'https://www.couchsurfing.com' }],
            badge: 'Görsel Keşif & Deneyim Tasarımı',
            color: 'bg-rose-600 text-white',
            summary: 'Büyük yaşam tarzı fotoğrafları, harita entegrasyonu ve tema kategorileriyle kullanıcıya ilham veren bir keşif arayüzü seçtin.',
            hciNote: 'İnsan-odaklı tasarımda (Slayt 25) sadece barınma değil, "deneyim ve güven" duygusu arayüzün merkezine konur.'
          }
        }
      },
      {
        id: 'media',
        name: 'Müzik & Video Akışı',
        shortName: 'Medya',
        icon: '🎧',
        description: 'Kullanıcıların içerik keşfedip dinleyeceği veya izleyeceği medya platformunu kurgula.',
        questions: [
          {
            prompt: 'Ana sayfa düzeni nasıl olmalı?',
            options: [
              { key: 'A', title: 'Koyu tema, hızlı çalma kartları ve "Sana Özel" miksler', desc: 'Tek tıkla müziği başlatmaya odaklı sade akış.' },
              { key: 'B', title: 'Büyük video küçük resimleri, başlıklar ve süre etiketleri', desc: 'Görsel merak uyandıran sonsuz keşif ızgarası.' },
              { key: 'C', title: 'Ses dalga formu (waveform) ve topluluk akışı', desc: 'Üreticiyi ve dinleyici yorumlarını öne çıkaran yapı.' }
            ]
          },
          {
            prompt: 'Kullanıcı içerikle nasıl etkileşime girmeli?',
            options: [
              { key: 'A', title: 'Beğen, listeye ekle ve arka planda dinle', desc: 'Minimum arayüz müdahalesi.' },
              { key: 'B', title: 'Abone ol, yorum yap, paylaş ve canlı sohbet et', desc: 'İzleyici topluluğunu merkeze alan aktif katılım.' },
              { key: 'C', title: 'Tam olarak belirli bir saniyeye zaman damgalı yorum bırak', desc: 'İçeriğin spesifik anına doğrudan tepki verme.' }
            ]
          },
          {
            prompt: 'Oynatıcı (Player) kontrolleri nasıl olmalı?',
            options: [
              { key: 'A', title: 'Altta sabit, minimal ve her sayfada kalan çubuk', desc: 'Gezinirken kesintisiz kontrol.' },
              { key: 'B', title: 'Geniş video alanı, mini oynatıcı ve klavye kısayolları', desc: 'İzleme deneyimine göre büyüyüp küçülen esnek yapı.' },
              { key: 'C', title: 'Görsel ses dalgası üzerinde sürüklemeli ilerleme', desc: 'Müziğin yoğunluk grafiğini görerek gezinme.' }
            ]
          },
          {
            prompt: 'Yeni içerik keşfi nasıl sağlanmalı?',
            options: [
              { key: 'A', title: 'Algoritmik günlük karışımlar ve ruh hali listeleri', desc: 'Kullanıcı arama yapmadan ona uygun akış sun.' },
              { key: 'B', title: 'Video yanında "Sıradaki Önerilenler" listesi', desc: 'İzlenen içerikle bağlantılı uzun keşif zinciri.' },
              { key: 'C', title: 'Bağımsız sanatçılar, etiketler ve yeniden paylaşımlar', desc: 'Topluluk kürasyonu ile keşif.' }
            ]
          },
          {
            prompt: 'İçerik üreticisi ile dinleyici/izleyici bağı nasıl kurulmalı?',
            options: [
              { key: 'A', title: 'Sanatçı profili, konser tarihleri ve popüler şarkılar', desc: 'Düzenli katalog görünümü.' },
              { key: 'B', title: 'Kanal sayfası, topluluk sekmesi ve canlı yayınlar', desc: 'Çok formatlı (uzun video, Shorts, gönderi) iletişim.' },
              { key: 'C', title: 'Doğrudan sanatçıya mesaj, takip ve demo paylaşımı', desc: 'Üretici-dinleyici sınırını kaldıran yakınlık.' }
            ]
          },
          {
            prompt: 'Platformun görsel kimliği nasıl hissettirmeli?',
            options: [
              { key: 'A', title: 'Sinematik, koyu ve odaklanmış ortam', desc: 'Albüm kapaklarını öne çıkaran karanlık zemin.' },
              { key: 'B', title: 'Temiz, evrensel ve her cihazda tanıdık düzen', desc: 'Hem TV hem mobil hem masaüstünde aynı alışkanlık.' },
              { key: 'C', title: 'Enerjik, ham ve yaratıcı topluluk alanı', desc: 'Bağımsız kültür ve keşif ruhu.' }
            ]
          }
          ,
          {
            prompt: 'Reklam veya abonelik modeli arayüze nasıl yansımalı?',
            options: [
              { key: 'A', title: 'Sesli ara reklamlar veya sade "Premium’a Geç" butonu', desc: 'Görsel akışı bozmayan geçiş.' },
              { key: 'B', title: 'Video öncesi atlanabilir reklam ve yan sponsorlu kartlar', desc: 'İçerik üreticisine gelir sağlayan görünür model.' },
              { key: 'C', title: 'Ücretsiz dinleme + sanatçıya doğrudan destek/bahşiş linki', desc: 'Topluluk temelli destek ekonomisi.' }
            ]
          },
          {
            prompt: 'Kütüphane ve çalma listesi yönetimi nasıl olmalı?',
            options: [
              { key: 'A', title: 'Sol kenar çubuğunda sabit, hızlı sürükle-bırak listeler', desc: 'Masaüstünde tam müzik arşivi kontrolü.' },
              { key: 'B', title: '"Daha Sonra İzle" ve konu bazlı oynatma listeleri', desc: 'Hem eğitim hem eğlence içeriklerini ayırma.' },
              { key: 'C', title: 'Beğenilenler ve yeniden paylaşılanlar (repost) akışı', desc: 'Kürasyonun profilde kamusal olarak sergilenmesi.' }
            ]
          },
          {
            prompt: 'İçerik kalitesi ve veri tasarrufu ayarları nasıl sunulmalı?',
            options: [
              { key: 'A', title: 'Ayarlarda sade "Veri Tasarrufu / Yüksek Kalite" seçimi', desc: 'Arayüzü temiz tutup ayarı arka plana alma.' },
              { key: 'B', title: 'Oynatıcı dişlisinde çözünürlük (1080p) ve hız menüsü', desc: 'İzleme anında anlık müdahale imkanı.' },
              { key: 'C', title: 'Bağlantı hızına göre otomatik uyarlanan hafif oynatıcı', desc: 'Teknik ayarlarla kullanıcıyı hiç yormama.' }
            ]
          },
          {
            prompt: 'Yılın özeti veya dinleme/izleme istatistikleri olmalı mı?',
            options: [
              { key: 'A', title: 'Evet, yıl sonunda paylaşılabilir renkli özet hikayeleri', desc: 'Kullanıcı bağlılığı ve sosyal medya etkisi.' },
              { key: 'B', title: 'İzleme geçmişi ve haftalık ekran süresi hatırlatıcısı', desc: 'Kontrol ve dijital iyi oluş odaklı.' },
              { key: 'C', title: 'Hangi sanatçıyı ne kadar desteklediğini gösteren istatistik', desc: 'Üretici-dinleyici bağını güçlendiren veri.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'Spotify',
            url: 'https://open.spotify.com',
            examples: [{ name: 'Apple Music', url: 'https://music.apple.com' }, { name: 'Deezer', url: 'https://www.deezer.com' }],
            badge: 'Kişiselleştirilmiş Akış & Arka Plan Deneyimi',
            color: 'bg-emerald-600 text-white',
            summary: 'Koyu tema, hızlı çalma listeleri ve algoritmik kürasyonla kullanıcının "ne dinlesem?" yükünü sıfırlayan bir arayüz seçtin.',
            hciNote: 'Kullanıcı çoğu zaman ikincil bir işle uğraşırken (çalışma, yürüme) kullandığı için arayüz minimum dikkat talep eder.'
          },
          B: {
            site: 'YouTube',
            url: 'https://www.youtube.com',
            examples: [{ name: 'Twitch', url: 'https://www.twitch.tv' }, { name: 'Vimeo', url: 'https://vimeo.com' }],
            badge: 'Çok Formatlı Keşif & Topluluk',
            color: 'bg-red-600 text-white',
            summary: 'Büyük küçük resimler, önerilenler zinciri, yorumlar ve esnek oynatıcıyla hem öğrenme hem eğlenceye uyarlanan bir yapı seçtin.',
            hciNote: 'Farklı kullanıcı niyetlerini (hızlı bilgi arama vs. saatlerce izleme) tek bir esnek bilgi mimarisinde birleştirir.'
          },
          C: {
            site: 'SoundCloud',
            url: 'https://soundcloud.com',
            examples: [{ name: 'Bandcamp', url: 'https://bandcamp.com' }, { name: 'Mixcloud', url: 'https://www.mixcloud.com' }],
            badge: 'Üretici Topluluğu & Etkileşimli Dalga Formu',
            color: 'bg-orange-500 text-white',
            summary: 'Ses dalga formu üzerinde zaman damgalı yorumlar ve bağımsız üreticilerin doğrudan etkileşimi üzerine kurulu bir tasarım seçtin.',
            hciNote: 'Sosyo-teknik yaklaşım (Slayt 38) gereği aracı sadece tüketim değil, sosyal üretim ağına dönüştürür.'
          }
        }
      },
      {
        id: 'maps',
        name: 'Harita & Ulaşım',
        shortName: 'Harita',
        icon: '🗺️',
        description: 'Şehir içinde yolunu bulmaya çalışan kullanıcı için navigasyon deneyimi tasarla.',
        questions: [
          {
            prompt: 'Haritayı açtığında kullanıcı ilk ne görmeli?',
            options: [
              { key: 'A', title: 'Geniş harita, üstte arama ve yakındaki mekanlar', desc: 'Hem yol tarifi hem restoran/eczane keşfi bir arada.' },
              { key: 'B', title: 'En yakın duraklar ve otobüs/metro kalkış dakikaları', desc: 'Toplu taşıma kullanıcısının acil bilgisi ilk ekranda.' },
              { key: 'C', title: 'Sürücülerin işaretlediği anlık trafik ve polis/kaza ikonları', desc: 'Canlı yol durumu ve alternatif rota odağı.' }
            ]
          },
          {
            prompt: 'Yol tarifi sırasında uyarılar nasıl verilmeli?',
            options: [
              { key: 'A', title: 'Net sesli yönlendirme ve şerit/dönüş okları', desc: 'Sakin, güvenilir ve her ulaşım türüne uyumlu.' },
              { key: 'B', title: '"2 durak sonra in" titreşimi ve canlı araç takibi', desc: 'Yürüyüş + aktarma adımlarını kaçırmamaya yönelik.' },
              { key: 'C', title: '"İleride çukur/kaza var" sesli topluluk uyarıları', desc: 'Diğer sürücülerden gelen anlık tehlike bildirimleri.' }
            ]
          },
          {
            prompt: 'Kullanıcı haritaya veri katkısı yapabilmeli mi?',
            options: [
              { key: 'A', title: 'Mekan fotoğrafı, puanı ve çalışma saati ekleme', desc: 'Yerel rehber modeliyle bilgi güncelliği.' },
              { key: 'B', title: 'Otobüs doluluk oranı veya durak iptali bildirme', desc: 'Toplu taşıma yolcularının birbirine yardımı.' },
              { key: 'C', title: 'Tek dokunuşla trafik, kaza, yol çalışması raporlama', desc: 'Sürüş anında bile güvenli, büyük butonlu bildirim.' }
            ]
          },
          {
            prompt: 'Rota seçenekleri nasıl kıyaslanmalı?',
            options: [
              { key: 'A', title: 'Araba, toplu taşıma, yürüyüş ve bisiklet sekmeleri', desc: 'Tüm ulaşım modlarını tek ekranda karşılaştır.' },
              { key: 'B', title: 'En az aktarmalı, en hızlı ve en az yürüyüşlü hatlar', desc: 'Toplu taşıma konforuna göre akıllı sıralama.' },
              { key: 'C', title: 'Trafik yoğunluğuna göre anlık değişen dinamik rota', desc: 'Dakika kazandıran en hızlı araç rotası.' }
            ]
          },
          {
            prompt: 'Arayüzün görsel yoğunluğu nasıl olmalı?',
            options: [
              { key: 'A', title: 'Gerçekçi sokak/uydu görünümü ve mekan ikonları', desc: 'Zengin coğrafi bağlam.' },
              { key: 'B', title: 'Hat renkleri ve durak listesi odaklı sade şema', desc: 'Metro haritası netliğinde okunabilirlik.' },
              { key: 'C', title: 'Büyük butonlu, yüksek kontrastlı ve oyunlaştırılmış', desc: 'Sürüş sırasında gözü yoldan ayırmayan sade simgeler.' }
            ]
          },
          {
            prompt: 'Kullanıcıyı uygulamada tutan temel değer ne olmalı?',
            options: [
              { key: 'A', title: 'Her şeyi tek uygulamada bulabilme (mekan + rota)', desc: 'Evrensel şehir rehberi.' },
              { key: 'B', title: 'Durağa tam vaktinde yetişme ve aktarma güveni', desc: 'Günlük işe/okula gidiş stresini azaltma.' },
              { key: 'C', title: 'Topluluk puanları ve trafikte zaman kazanma', desc: 'Aktif sürücü dayanışması.' }
            ]
          }
          ,
          {
            prompt: 'İnternet bağlantısı zayıfken uygulama nasıl davranmalı?',
            options: [
              { key: 'A', title: 'Önceden indirilen "Çevrimdışı Harita" bölgesiyle tam rota', desc: 'Seyahat ve dağ/kırsal alanlarda kesintisiz güven.' },
              { key: 'B', title: 'Kayıtlı hatların statik durak listesi ve saat çizelgesi', desc: 'Metro veya tünelde bile durak sırasını bilme.' },
              { key: 'C', title: 'Mevcut rotayı önbellekte tutup bağlantı gelince yenileme', desc: 'Sürüş sırasında kesinti yaşatmama.' }
            ]
          },
          {
            prompt: 'Mekan veya durak detay kartında ilk ne görünmeli?',
            options: [
              { key: 'A', title: 'Açık/kapalı durumu, yoğunluk grafiği ve fotoğraflar', desc: 'Oraya gitmeden önce kalabalığı ve ortamı görme.' },
              { key: 'B', title: 'Duraktan geçen tüm hat numaraları ve varış dakikaları', desc: 'Bekleme süresini sıfırlayan canlı hat bilgisi.' },
              { key: 'C', title: 'Park yeri yakınlığı ve tahmini varış saati (ETA)', desc: 'Aracı bırakıp yürünecek son adımı kolaylaştırma.' }
            ]
          },
          {
            prompt: 'Gece veya karanlık mod nasıl çalışmalı?',
            options: [
              { key: 'A', title: 'Sistem ayarına veya gün batımına göre otomatik geçiş', desc: 'Göz yorgunluğunu önleyen akıllı uyum.' },
              { key: 'B', title: 'Yüksek kontrastlı harita hatlarıyla her saat okunabilirlik', desc: 'Güneş altında bile net görünen toplu taşıma şeması.' },
              { key: 'C', title: 'Araç içi sürüşte göz almayan koyu harita ve parlak rota', desc: 'Gece sürüş güvenliğini önceliklendiren tema.' }
            ]
          },
          {
            prompt: 'Varış noktasına yaklaşıldığında kullanıcıya ne sunulmalı?',
            options: [
              { key: 'A', title: 'Sokak görünümü (Street View) ile bina girişi fotoğrafı', desc: 'Kapıyı bulma stresini bitiren görsel doğrulama.' },
              { key: 'B', title: 'İndikten sonraki son 200 metre için yürüyüş pusulası', desc: 'Duraktan hedefe sorunsuz geçiş.' },
              { key: 'C', title: 'Yakındaki otopark önerisi ve "Buraya Park Ettim" iğnesi', desc: 'Dönüşte arabayı bulmayı kolaylaştıran özellik.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'Google Maps',
            url: 'https://www.google.com/maps',
            examples: [{ name: 'Apple Haritalar', url: 'https://maps.apple.com' }, { name: 'Yandex Haritalar', url: 'https://yandex.com.tr/harita' }],
            badge: 'Evrensel Keşif & Çok Modlu Rehber',
            color: 'bg-blue-600 text-white',
            summary: 'Mekan keşfi, kullanıcı yorumları ve tüm ulaşım türlerini tek bir esnek arayüzde birleştiren evrensel yaklaşımı seçtin.',
            hciNote: 'Geniş bir kullanıcı yelpazesine hitap ederken katmanlı bilgi sunumuyla (progressive disclosure) karmaşıklığı gizler.'
          },
          B: {
            site: 'Moovit',
            url: 'https://moovitapp.com',
            examples: [{ name: 'Citymapper', url: 'https://citymapper.com' }, { name: 'Transit', url: 'https://transitapp.com' }],
            badge: 'Toplu Taşıma & Adım Adım Rehberlik',
            color: 'bg-orange-600 text-white',
            summary: 'Durak dakikaları, aktarma uyarıları ve "ne zaman inmeliyim?" kaygısını çözen toplu taşıma odaklı bir tasarım seçtin.',
            hciNote: 'Belirli bir kullanıcı grubunun (toplu taşıma yolcusu) görev analizine (Slayt 31) birebir odaklanan uzmanlaşmış İBE örneğidir.'
          },
          C: {
            site: 'Waze',
            url: 'https://www.waze.com',
            examples: [{ name: 'TomTom AmiGO', url: 'https://www.tomtom.com' }, { name: 'Sygic', url: 'https://www.sygic.com' }],
            badge: 'Canlı Topluluk & Sürücü Odaklı',
            color: 'bg-cyan-600 text-white',
            summary: 'Sürücülerin tek dokunuşla anlık bilgi paylaştığı, büyük butonlu ve oyunlaştırılmış bir navigasyon deneyimi seçtin.',
            hciNote: 'Çevre ve bağlam analizi (Slayt 36) gereği, hareket halindeki sürücünün dikkat sınırlarına göre büyük dokunma hedefleri kullanır.'
          }
        }
      },
      {
        id: 'news',
        name: 'Haber & Medya',
        shortName: 'Haber',
        icon: '📰',
        description: 'Gündemi takip eden okuyucular için güvenilir ve okunaklı haber arayüzü tasarla.',
        questions: [
          {
            prompt: 'Ana sayfa manşet düzeni nasıl olmalı?',
            options: [
              { key: 'A', title: 'Sade hiyerarşi, net başlık ve özet spotlar', desc: 'Abartısız, gazetecilik ciddiyetini koruyan düzenli ızgara.' },
              { key: 'B', title: 'Büyük manşet karuseli ve son dakika şeridi', desc: 'Sıcak gündemi ve canlı yayınları öne çıkaran vitrin.' },
              { key: 'C', title: 'Görsel kartlar, testler ve liste içerik akışı', desc: 'Sosyal medyada paylaşılmaya uygun eğlenceli ve hızlı akış.' }
            ]
          },
          {
            prompt: 'Haber okuma sayfasında dikkat dağıtıcı öğeler ne kadar olmalı?',
            options: [
              { key: 'A', title: 'Sadece metin, fotoğraf ve ilgili 2–3 haber bağlantısı', desc: 'Okuma odaklanmasını bozmayan temiz sütun.' },
              { key: 'B', title: 'Yan sütunda çok okunanlar ve video haber kutusu', desc: 'Okuru sitede tutan ek gündem modülleri.' },
              { key: 'C', title: 'Satır içi emoji tepkileri, GIF ve anketler', desc: 'Okuyucuyu içeriğe anında tepki vermeye çağıran düzen.' }
            ]
          },
          {
            prompt: 'Kişiselleştirme ve bildirimler nasıl çalışmalı?',
            options: [
              { key: 'A', title: 'Sadece editör seçimi ve kategori bazlı bülten', desc: 'Algoritma balonuna sokmadan evrensel gündem sunumu.' },
              { key: 'B', title: 'Şehir/ilgi alanına göre son dakika uyarıları', desc: 'Önemli gelişmeleri anlık bildiren klasik haber portalı.' },
              { key: 'C', title: 'Tamamen ilgi alanına göre derlenen kişisel akış', desc: 'Sadece takip edilen konular ve kaynaklardan oluşan kartlar.' }
            ]
          },
          {
            prompt: 'Görsel ve metin oranı nasıl olmalı?',
            options: [
              { key: 'A', title: 'Metin ve veri gazeteciliği ağırlıklı', desc: 'Bilgiyi hızlı taramayı sağlayan net tipografi.' },
              { key: 'B', title: 'Fotoğraf galerileri ve video destekli dengeli yapı', desc: 'Görsel kanıtlarla zenginleştirilmiş haber aktarımı.' },
              { key: 'C', title: 'Kısa başlık, büyük görsel ve madde işaretli özet', desc: 'Uzun paragraf okumak istemeyen mobil okur için.' }
            ]
          },
          {
            prompt: 'Okuyucu yorumları ve etkileşimi nerede olmalı?',
            options: [
              { key: 'A', title: 'Yorum alanı kapalı veya moderasyonlu özel köşe', desc: 'Bilgi kirliliğini önleyen editoryal kontrol.' },
              { key: 'B', title: 'Haberin altında standart yorum ve paylaşım butonları', desc: 'Klasik okuyucu görüşü alanı.' },
              { key: 'C', title: 'Okuyucunun kendi listesini/içeriğini oluşturabildiği topluluk', desc: 'Kullanıcı katkılı medya deneyimi.' }
            ]
          },
          {
            prompt: 'Güvenilirlik nasıl hissettirilmeli?',
            options: [
              { key: 'A', title: 'Kaynak şeffaflığı, sade renkler ve reklam ayrımı', desc: 'Kurumsal ve tarafsız yayıncılık hissi.' },
              { key: 'B', title: 'Canlı yayın rozeti ve muhabir imzaları', desc: 'Olay yerinden anlık aktarım vurgusu.' },
              { key: 'C', title: 'Okuyucu tepkileri ve paylaşım sayıları', desc: 'Sosyal kanıt ve popülerlik vurgusu.' }
            ]
          }
          ,
          {
            prompt: 'Uzun analiz veya dosya haberlerde gezinme nasıl olmalı?',
            options: [
              { key: 'A', title: 'Okuma süresi etiketi ve alt başlık içindekiler listesi', desc: 'Okurun zamanını yönetmesine yardım etme.' },
              { key: 'B', title: 'Sayfa içinde küçük bilgi kutuları ve kronoloji şeridi', desc: 'Olayın geçmişini hızlıca hatırlatma.' },
              { key: 'C', title: 'Kaydırdıkça değişen görsel kartlar ve kısa özet maddeler', desc: 'Mobil okuma hızına uygun hikaye akışı.' }
            ]
          },
          {
            prompt: 'Video ve sesli haber tüketimi nasıl desteklenmeli?',
            options: [
              { key: 'A', title: 'Haberin yanında isteğe bağlı sesli dinleme butonu', desc: 'Erişilebilirlik ve hareket halinde dinleme.' },
              { key: 'B', title: 'Sayfa kaydırılsa da köşede küçülüp devam eden canlı video', desc: 'TV haberciliği alışkanlığını web’e taşıma.' },
              { key: 'C', title: 'Otomatik oynayan kısa dikey özet videolar', desc: 'Sosyal medya nesli için hızlı görsel özet.' }
            ]
          },
          {
            prompt: 'Arşiv ve konu takibi nasıl çalışmalı?',
            options: [
              { key: 'A', title: 'Tarih ve konu etiketleriyle güçlü arşiv araması', desc: 'Araştırmacılar ve öğrenciler için kaynak erişimi.' },
              { key: 'B', title: 'Haber altında ilgili konu etiketleri (Ekonomi, Spor)', desc: 'Benzer gündem başlıklarına hızlı geçiş.' },
              { key: 'C', title: 'İçerik üreticisini veya yazarı takip et / kaydet', desc: 'Kişisel okuma listesi oluşturma.' }
            ]
          },
          {
            prompt: 'Reklam yerleşimi okuma deneyimini nasıl etkilemeli?',
            options: [
              { key: 'A', title: 'Sadece belirli alanlarda, metni zıplatmayan sabit kutular', desc: 'Okuma akışını ve görsel istikrarı koruma.' },
              { key: 'B', title: 'Manşet çevresinde ticari bannerlar ve sponsorlu içerikler', desc: 'Yüksek trafikli portal gelir modeli.' },
              { key: 'C', title: 'İçerik formatına benzeyen yerel (native) öneri kartları', desc: 'Akışın doğal parçası gibi görünen keşif.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'BBC News',
            url: 'https://www.bbc.com/news',
            examples: [{ name: 'Reuters', url: 'https://www.reuters.com' }, { name: 'AP News', url: 'https://apnews.com' }],
            badge: 'Editoryal Sadelik & Okunabilirlik',
            color: 'bg-red-800 text-white',
            summary: 'Temiz bilgi hiyerarşisi, dikkat dağıtmayan okuma alanı ve güven veren klasik habercilik tasarımını seçtin.',
            hciNote: 'Kullanılabilirlik açısından okuma hızı ve metin tarama kolaylığı (legibility) her şeyin önündedir.'
          },
          B: {
            site: 'NTV Haber',
            url: 'https://www.ntv.com.tr',
            examples: [{ name: 'Euronews Türkçe', url: 'https://tr.euronews.com' }, { name: 'CNN Türk', url: 'https://www.cnnturk.com' }],
            badge: 'Sıcak Gündem & Çoklu Medya',
            color: 'bg-slate-800 text-white',
            summary: 'Son dakika şeritleri, büyük manşetler ve video/galeri entegrasyonuyla anlık haber portalı yaklaşımını seçtin.',
            hciNote: 'Gündemi anlık takip etmek isteyen kullanıcıların hızlı görsel tarama alışkanlıklarına göre kurgulanmıştır.'
          },
          C: {
            site: 'Onedio',
            url: 'https://onedio.com',
            examples: [{ name: 'BuzzFeed', url: 'https://www.buzzfeed.com' }, { name: 'Bundle', url: 'https://www.bundle.app' }],
            badge: 'Sosyal İçerik & Etkileşimli Akış',
            color: 'bg-amber-700 text-white',
            summary: 'Liste formatı, emoji tepkileri, testler ve sosyal paylaşıma uygun kartlarla dinamik bir medya deneyimi seçtin.',
            hciNote: 'Pasif okuma yerine duygusal tepki ve paylaşım döngüsünü tetikleyen katılımcı içerik tasarımıdır.'
          }
        }
      },
      {
        id: 'finance',
        name: 'Bankacılık & Finans',
        shortName: 'Finans',
        icon: '💳',
        description: 'Para transferi ve finans yönetimi için güven ve hız dengesini kur.',
        questions: [
          {
            prompt: 'Giriş sonrası ana ekranda kullanıcı ilk ne görmeli?',
            options: [
              { key: 'A', title: 'Sadece güncel bakiye ve "Para Gönder / Öde" butonları', desc: 'Kredi reklamı olmadan sıfır karmaşa.' },
              { key: 'B', title: 'Hesaplar, kredi kartları, yatırım ve kampanya özeti', desc: 'Tüm finansal ürünleri tek bakışta yönetebilme.' },
              { key: 'C', title: 'Harcama grafiği, nakit iade (cashback) ve bölüşme kartları', desc: 'Günlük harcamaları anlık takip eden modern kart ekranı.' }
            ]
          },
          {
            prompt: 'Para transferi (IBAN / Havale) akışı nasıl olmalı?',
            options: [
              { key: 'A', title: 'Tek ekranda alıcı seç, tutarı gir ve onayla', desc: 'En az adımda masrafsız ve hızlı işlem.' },
              { key: 'B', title: 'Güvenlik doğrulamalı ve açıklama/kategori seçmeli adımlar', desc: 'Hata riskini sıfırlayan detaylı onay ekranları.' },
              { key: 'C', title: 'Rehberdeki arkadaşa sohbet eder gibi anında para gönderme', desc: 'IBAN yerine kullanıcı adı veya telefon numarasıyla.' }
            ]
          },
          {
            prompt: 'Arayüzün görsel dili ve tonu nasıl olmalı?',
            options: [
              { key: 'A', title: 'Ferah, beyaz/açık zeminli ve samimi sade metinler', desc: 'Karmaşık bankacılık jargonu yerine net Türkçe.' },
              { key: 'B', title: 'Kurumsal, koyu/güven veren renkler ve detaylı tablolar', desc: 'Büyük banka güvencesi ve kapsamlı menüler.' },
              { key: 'C', title: 'Genç, cesur tipografi ve akıcı mikro animasyonlar', desc: 'Klasik banka hissiyatından uzak modern fintech.' }
            ]
          },
          {
            prompt: 'Kullanıcı harcamalarını nasıl analiz etmeli?',
            options: [
              { key: 'A', title: 'Basit kronolojik hesap hareketleri listesi', desc: 'Giriş-çıkışları net görmek yeterli.' },
              { key: 'B', title: 'Aylık gelir-gider, kredi takvimi ve döviz/altın grafikleri', desc: 'Kapsamlı varlık ve borç yönetimi.' },
              { key: 'C', title: 'Otomatik kategorilenmiş renkli harcama halkaları', desc: 'Kahve, market ve abonelikleri anlık görme.' }
            ]
          },
          {
            prompt: 'Hata önleme ve güvenlik nasıl hissettirmeli?',
            options: [
              { key: 'A', title: 'Net ve korkutmayan tek cümlelik onay ekranı', desc: 'Kullanıcı neye onay verdiğini hemen anlasın.' },
              { key: 'B', title: 'Çok katmanlı SMS/mobil onay ve limit uyarıları', desc: 'Kurumsal güvenlik prosedürlerinin görünür olması.' },
              { key: 'C', title: 'Biyometrik (FaceID/parmak izi) tek dokunuş onayı', desc: 'Güvenlikten ödün vermeden hızı korumak.' }
            ]
          },
          {
            prompt: 'Müşteri desteği nasıl sunulmalı?',
            options: [
              { key: 'A', title: 'Doğrudan beklemesiz canlı sohbet veya hızlı arama', desc: 'Sorunu en kısa yoldan çözen insan odaklı destek.' },
              { key: 'B', title: 'Sesli asistan, şube randevusu ve SSS menüsü', desc: 'Kapsamlı kanal seçenekleri.' },
              { key: 'C', title: 'Uygulama içi anlık mesajlaşma ve kart dondurma anahtarı', desc: 'Kullanıcıya tam kontrol veren self-servis.' }
            ]
          }
          ,
          {
            prompt: 'Kredi veya yatırım başvurusu nasıl tasarlanmalı?',
            options: [
              { key: 'A', title: 'Tutar ve vadeyi kaydırıcıyla seç, net maliyeti hemen gör', desc: 'Gizli masraf olmadan şeffaf hesaplama.' },
              { key: 'B', title: 'Kapsamlı karşılaştırma tabloları ve yasal bilgilendirme formları', desc: 'Tüm sözleşme detaylarına hakimiyet.' },
              { key: 'C', title: 'Hedef kumbarası (hedef belirle, otomatik biriktir)', desc: 'Gençler için ulaşılabilir mikro finans alışkanlığı.' }
            ]
          },
          {
            prompt: 'Kart yönetimi (limit, şifre, online alışveriş) nerede olmalı?',
            options: [
              { key: 'A', title: 'Tek bir "Kart Ayarları" listesinde basit aç/kapa anahtarları', desc: 'Karmaşasız günlük kontrol.' },
              { key: 'B', title: 'Her kart için ayrı sekme, ekstre ve taksitlendirme menüsü', desc: 'Birden fazla kartı yönetenler için detaylı düzen.' },
              { key: 'C', title: 'Görsel kart önizlemesinin hemen altında sanal kart & tek kullanımlık şifre', desc: 'İnternet alışverişinde anlık güvenlik ve hız.' }
            ]
          },
          {
            prompt: 'Fatura ödeme ve düzenli talimatlar nasıl kolaylaştırılmalı?',
            options: [
              { key: 'A', title: 'Tek sefer öde ve "Otomatik Talimat Ver" kutucuğunu işaretle', desc: 'En az tıklamayla tekrarlayan işten kurtulma.' },
              { key: 'B', title: 'Kurum kategorileri ve geçmiş fatura karşılaştırma grafiği', desc: 'Aylık gider artışlarını takip etme.' },
              { key: 'C', title: 'Fatura gelince anlık bildirim ve tek dokunuşla ödeme', desc: 'Uygulamaya girmeden bildirimden onay.' }
            ]
          },
          {
            prompt: 'Bildirimler ve işlem fişleri kullanıcıya nasıl ulaşmalı?',
            options: [
              { key: 'A', title: 'Net işlem özeti ve tek tıkla dekont paylaşımı', desc: 'Kira/aidat ödemelerinde anında kanıt gönderme.' },
              { key: 'B', title: 'SMS + e-posta + uygulama içi resmi dekont arşivi', desc: 'Kurumsal kayıt güvencesi.' },
              { key: 'C', title: 'Harcama anında anlık bildirim ve kazanılan nakit iade animasyonu', desc: 'Ödeme anını ödüllendirici hale getirme.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'Enpara.com',
            url: 'https://www.enpara.com',
            examples: [{ name: 'N26', url: 'https://n26.com' }, { name: 'Monzo', url: 'https://monzo.com' }],
            badge: 'Şubesiz Sadelik & Net İletişim',
            color: 'bg-purple-800 text-white',
            summary: 'Gereksiz ürün vitrinlerinden arındırılmış, sade dili ve temel bankacılık görevlerini en az adımda çözen bir arayüz seçtin.',
            hciNote: 'KOST’un "teknoloji görevleri destekleyen bir araçtır" ilkesinin (Slayt 26) bankacılıktaki en temiz örneklerinden biridir.'
          },
          B: {
            site: 'Garanti BBVA',
            url: 'https://www.garantibbva.com.tr',
            examples: [{ name: 'İş Bankası (İşCep)', url: 'https://www.isbank.com.tr' }, { name: 'Yapı Kredi', url: 'https://www.yapikredi.com.tr' }],
            badge: 'Kapsamlı Finansal Ekosistem',
            color: 'bg-emerald-700 text-white',
            summary: 'Yatırımdan krediye, sigortadan döviz takibine kadar her ihtiyacı tek çatı altında sunan kurumsal bir yapı seçtin.',
            hciNote: 'Çok sayıda karmaşık görevi yönetmek zorunda olan deneyimli kullanıcılar için zengin ama düzenli bilgi mimarisi sunar.'
          },
          C: {
            site: 'Papara',
            url: 'https://www.papara.com',
            examples: [{ name: 'Revolut', url: 'https://www.revolut.com' }, { name: 'Wise', url: 'https://wise.com' }],
            badge: 'Modern Fintech & Hızlı Etkileşim',
            color: 'bg-zinc-900 text-white',
            summary: 'Biyometrik hız, renkli harcama analizleri ve arkadaşa kolay para gönderme odaklı genç bir finans deneyimi seçtin.',
            hciNote: 'Hedef kullanıcı kitlesinin (dijital yerliler) beklenti ve alışkanlıklarına (Slayt 30) göre sıfırdan kurgulanmış bir arayüzdür.'
          }
        }
      },
      {
        id: 'social',
        name: 'Sosyal Ağ & Topluluk',
        shortName: 'Sosyal',
        icon: '💬',
        description: 'İnsanların fikir paylaşıp etkileşim kuracağı topluluk platformunu tasarla.',
        questions: [
          {
            prompt: 'İçerik akışının merkezinde ne olmalı?',
            options: [
              { key: 'A', title: 'Konu başlıkları, uzun metinler ve topluluk tartışmaları', desc: 'Fikir ve bilgi paylaşımının derinleştiği yapı.' },
              { key: 'B', title: 'Kısa anlık düşünceler, alıntılar ve gündem etiketleri', desc: 'Hızlı haber alma ve anlık tepki akışı.' },
              { key: 'C', title: 'Tam ekran fotoğraflar, kısa videolar ve hikayeler', desc: 'Görsel estetiğin ve anlık paylaşımların ön planda olması.' }
            ]
          },
          {
            prompt: 'Kullanıcılar içerikleri nasıl değerlendirmeli?',
            options: [
              { key: 'A', title: 'Yukarı/aşağı oylama (upvote/downvote) ile kalite filtresi', desc: 'En faydalı yorumun en üste çıkması.' },
              { key: 'B', title: 'Yeniden paylaş (repost), beğen ve alıntıla', desc: 'Fikrin hızlıca ağ içinde yayılması.' },
              { key: 'C', title: 'Kalp beğenisi, kaydetme ve arkadaşa DM ile gönderme', desc: 'Görsel beğeni ve özel sohbet paylaşımı.' }
            ]
          },
          {
            prompt: 'Kullanıcı kimliği nasıl kurgulanmalı?',
            options: [
              { key: 'A', title: 'Takma ad (rumuz) ve ilgi alanı toplulukları', desc: 'Kişi yerine fikrin ve konunun öne çıkması.' },
              { key: 'B', title: 'Onay rozetli açık profil, biyografi ve takipçi sayısı', desc: 'Kamusal tartışma ve kişisel marka kimliği.' },
              { key: 'C', title: 'Görsel profil ızgarası, öne çıkan hikayeler ve estetik', desc: 'Kişisel vitrin ve yaşam tarzı yansıması.' }
            ]
          },
          {
            prompt: 'Keşfet / arama deneyimi nasıl çalışmalı?',
            options: [
              { key: 'A', title: 'Başlık/alt-topluluk arama ve popüler tartışmalar', desc: 'Belirli bir konuyu derinlemesine inceleme.' },
              { key: 'B', title: 'Anlık "Gündemdekiler" listesi ve canlı olay akışı', desc: 'Şu an dünyada ne konuşuluyor sorusuna cevap.' },
              { key: 'C', title: 'Sonsuz görsel/video keşfet ızgarası', desc: 'İlgi alanına göre görsel olarak sürükleyici akış.' }
            ]
          },
          {
            prompt: 'Yorum ve tartışma düzeni nasıl görünmeli?',
            options: [
              { key: 'A', title: 'İçe doğru dallanan (threaded) ağaç yapısı', desc: 'Hangi cevabın kime yazıldığını net görme.' },
              { key: 'B', title: 'Kronolojik veya popülerliğe göre sıralı kısa yanıtlar', desc: 'Hızlı okunan sohbet dizisi.' },
              { key: 'C', title: 'Fotoğraf/video altında kompakt yorum penceresi', desc: 'Görselin önüne geçmeyen ikincil alan.' }
            ]
          },
          {
            prompt: 'Arayüzün temel tasarım önceliği ne olmalı?',
            options: [
              { key: 'A', title: 'Okunabilirlik, bilgi yoğunluğu ve topluluk kuralları', desc: 'Forum kültürünü koruyan işlevsel yapı.' },
              { key: 'B', title: 'Hız, anlık bildirim ve karakter sınırı disiplini', desc: 'Kısa ve vurucu iletişim.' },
              { key: 'C', title: 'Sürükleyici görsellik, filtreler ve yaratıcı araçlar', desc: 'Üretimi kolaylaştıran eğlenceli arayüz.' }
            ]
          }
          ,
          {
            prompt: 'İçerik moderasyonu ve istenmeyen gönderiler nasıl yönetilmeli?',
            options: [
              { key: 'A', title: 'Topluluk moderatörleri ve oylamayla gizleme', desc: 'Kendi kendini düzenleyen topluluk kültürü.' },
              { key: 'B', title: 'Anahtar kelime sessize alma ve "İlgilenmiyorum" seçeneği', desc: 'Kişisel akışını gürültüden temizleme.' },
              { key: 'C', title: 'Kısıtlı/yakın arkadaşlar listesi ve yorum filtreleme', desc: 'Güvenli kişisel alan oluşturma.' }
            ]
          },
          {
            prompt: 'Yeni kullanıcı ilk açılışta (onboarding) ne yaşamalı?',
            options: [
              { key: 'A', title: 'İlgi duyduğu 3–5 topluluğu seçip hemen okumaya başlasın', desc: 'Zorunlu arkadaş eklemeden içerik odaklı giriş.' },
              { key: 'B', title: 'Popüler hesapları takip edip canlı gündeme katılsın', desc: 'Hızlı ağ kurma ve takip önerileri.' },
              { key: 'C', title: 'Kişilerini senkronize edip arkadaşlarının hikayelerini görsün', desc: 'Gerçek hayat sosyal çevresini taşıma.' }
            ]
          },
          {
            prompt: 'Bildirimler kullanıcıyı nasıl bilgilendirmeli?',
            options: [
              { key: 'A', title: 'Sadece doğrudan yanıt ve önemli başlık güncellemeleri', desc: 'Dikkat dağıtmayan saygılı bildirim.' },
              { key: 'B', title: 'Beğeni, alıntı ve son dakika gündem bildirimleri', desc: 'Sürekli nabzı tutan canlı akış.' },
              { key: 'C', title: 'Tek bildirim merkezinde beğeniler, takipçiler ve mesaj rozetleri', desc: 'Sosyal etkileşimi canlı tutan bildirimler.' }
            ]
          },
          {
            prompt: 'İçerik oluşturma (paylaşım) ekranı nasıl olmalı?',
            options: [
              { key: 'A', title: 'Başlık, metin ve kaynak linki eklenen sade editör', desc: 'Düşünerek uzun yazı yazmaya uygun.' },
              { key: 'B', title: 'Her an üstte duran "Neler oluyor?" hızlı kutusu', desc: 'Anlık düşünceyi 10 saniyede paylaşma.' },
              { key: 'C', title: 'Kamera, filtre, müzik ve etiket eklenen tam ekran stüdyo', desc: 'Görsel yaratıcılığı tetikleyen araçlar.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'Reddit / Ekşi Sözlük',
            url: 'https://www.reddit.com',
            examples: [{ name: 'Hacker News', url: 'https://news.ycombinator.com' }, { name: 'Quora', url: 'https://www.quora.com' }],
            badge: 'Konu & Topluluk Odaklı Tartışma',
            color: 'bg-orange-600 text-white',
            summary: 'Kişiler yerine konu başlıklarını, dallanan tartışmaları ve topluluk oylamasını merkeze alan bilgi odaklı bir ağ seçtin.',
            hciNote: 'Bilgi mimarisi (information architecture) açısından derinlemesine tartışma ve kolektif filtreleme sağlar.'
          },
          B: {
            site: 'X (Twitter)',
            url: 'https://x.com',
            examples: [{ name: 'Threads', url: 'https://www.threads.net' }, { name: 'Bluesky', url: 'https://bsky.app' }],
            badge: 'Anlık Gündem & Kısa Akış',
            color: 'bg-slate-900 text-white',
            summary: 'Hız, gündem etiketleri, alıntılama ve kamusal anlık tepkiler üzerine kurulu dinamik bir mikroblog tasarımı seçtin.',
            hciNote: 'Gerçek zamanlı olaylarda en düşük gecikmeyle bilgi yayılımı sağlamak üzere optimize edilmiştir.'
          },
          C: {
            site: 'Instagram',
            url: 'https://www.instagram.com',
            examples: [{ name: 'TikTok', url: 'https://www.tiktok.com' }, { name: 'Pinterest', url: 'https://tr.pinterest.com' }],
            badge: 'Görsel Hikaye & Keşif Ağı',
            color: 'bg-fuchsia-600 text-white',
            summary: 'Tam ekran görseller, hikayeler, DM paylaşımı ve yaratıcı üretim araçlarını merkeze alan görsel bir sosyal ağ seçtin.',
            hciNote: 'Görsel bilişsel işleme hızının metinden yüksek olmasını değerlendiren mobil öncelikli deneyim tasarımıdır.'
          }
        }
      },
      {
        id: 'ai',
        name: 'Yapay Zeka & Verimlilik',
        shortName: 'Yapay Zeka',
        icon: '🤖',
        description: 'Kullanıcıların üretkenliğini artıracak modern bir çalışma/YZ aracı kurgula.',
        questions: [
          {
            prompt: 'Kullanıcı uygulamayı açtığında ilk ne görmeli?',
            options: [
              { key: 'A', title: 'Ortada tek bir mesaj kutusu ve örnek başlangıç kartları', desc: 'Konuşarak veya yazarak anında üretime başla.' },
              { key: 'B', title: 'Sol tarafta sayfa ağacı, ortada boş blok editörü', desc: 'Kendi notlarını, tablolarını ve çalışma alanını kur.' },
              { key: 'C', title: 'Hazır tasarım şablonları vitrini ve "Ne tasarlamak istersin?"', desc: 'Sıfırdan başlamak yerine şablon seçip düzenle.' }
            ]
          },
          {
            prompt: 'Kullanıcının üretim biçimi nasıl olmalı?',
            options: [
              { key: 'A', title: 'Doğal dille istem (prompt) yazıp diyalogla geliştirme', desc: 'Menü aramak yerine ne istediğini yazarak söyle.' },
              { key: 'B', title: 'Slash (/) komutuyla metin, tablo ve görev blokları ekleme', desc: 'Yapılandırılmış bilgi ve ekip dokümantasyonu.' },
              { key: 'C', title: 'Sürükle-bırak görsel bileşenler ve renk/font seçiciler', desc: 'Kod veya komut bilmeden görsel çıktı üretme.' }
            ]
          },
          {
            prompt: 'Yapay zeka desteği arayüze nasıl entegre edilmeli?',
            options: [
              { key: 'A', title: 'Ana deneyimin kendisi sohbet ve anlık üretim olsun', desc: 'Tüm arayüz tek bir akıllı asistan etrafında dönsün.' },
              { key: 'B', title: 'Sayfa içinde istenince çağrılan yardımcı özet/yazım aracı', desc: 'Kontrol kullanıcıda kalsın, YZ gerektiğinde yardım etsin.' },
              { key: 'C', title: 'Tek tıkla arka plan silen, düzenleyen akıllı tasarım butonları', desc: 'Karmaşık teknik adımları tek butona indirgesin.' }
            ]
          },
          {
            prompt: 'Çıktılar nasıl saklanmalı ve organize edilmeli?',
            options: [
              { key: 'A', title: 'Sol kenar çubuğunda kronolojik sohbet geçmişi', desc: 'Eski konuşmalara kolayca dönüp devam etme.' },
              { key: 'B', title: 'İç içe klasörler, veritabanları ve etiketli sayfalar', desc: 'Uzun vadeli kişisel veya kurumsal bilgi bankası.' },
              { key: 'C', title: 'Görsel proje klasörleri ve farklı formatlarda dışa aktarma', desc: 'PNG, PDF veya sunum olarak anında indirme.' }
            ]
          },
          {
            prompt: 'Yeni başlayan bir kullanıcının öğrenme eğrisi nasıl olmalı?',
            options: [
              { key: 'A', title: 'Sıfır eğitim gereksinimi: sadece soru sor', desc: 'Herkesin bildiği mesajlaşma arayüzü alışkanlığı.' },
              { key: 'B', title: 'Başlangıç şablonlarıyla yavaş yavaş derinleşen esneklik', desc: 'Basit notla başla, zamanla veritabanı kur.' },
              { key: 'C', title: 'Binlerce hazır örnek üzerinden düzenleyerek öğrenme', desc: 'Boş sayfa korkusunu tamamen ortadan kaldır.' }
            ]
          },
          {
            prompt: 'Ekip çalışması ve paylaşım nasıl olmalı?',
            options: [
              { key: 'A', title: 'Tek tıkla sohbet bağlantısı veya çıktı kopyalama', desc: 'Hızlı bireysel üretim ve paylaşım.' },
              { key: 'B', title: 'Aynı dokümanda gerçek zamanlı ortak düzenleme ve yorum', desc: 'Ekibin ortak hafızasını oluşturma.' },
              { key: 'C', title: 'Marka kiti ve tasarım linkini yorum/düzenleme yetkisiyle paylaşma', desc: 'Görsel tutarlılık ve hızlı onay süreci.' }
            ]
          }
          ,
          {
            prompt: 'Yapay zeka hata yaptığında veya belirsiz kaldığında ne göstermeli?',
            options: [
              { key: 'A', title: '"Önemli bilgileri kontrol edin" uyarısı ve yeniden üret butonu', desc: 'Şeffaf sınır bildirimi ve hızlı tekrar.' },
              { key: 'B', title: 'Değişiklik geçmişi ve tek tıkla "Geri Al" kontrolü', desc: 'Kullanıcının kendi metnini bozma korkusunu önleme.' },
              { key: 'C', title: 'Birden fazla görsel/tasarım alternatifi sunarak seçtirme', desc: 'Tek sonuca bağlı kalmadan seçenek verme.' }
            ]
          },
          {
            prompt: 'Farklı dosya türleriyle çalışma nasıl olmalı?',
            options: [
              { key: 'A', title: 'Sohbet kutusuna PDF, görsel veya kod sürükleyip soru sor', desc: 'Her formatı aynı sohbet penceresinde çözme.' },
              { key: 'B', title: 'Sayfa içine tablo, kod bloğu, görsel ve dosya gömme', desc: 'Kalıcı ve düzenli bir proje dokümanı oluşturma.' },
              { key: 'C', title: 'Fotoğraf, vektör, video ve ses katmanlarını zaman çizelgesinde birleştirme', desc: 'Çoklu ortam tasarım üretimi.' }
            ]
          },
          {
            prompt: 'Kişiselleştirme ve bellek (hafıza) nasıl yönetilmeli?',
            options: [
              { key: 'A', title: 'Özel talimatlar ve sohbetler arası hatırlanan tercihler', desc: 'Seni tanıyan ve tonuna uyum sağlayan asistan.' },
              { key: 'B', title: 'Kendi özel şablonlarını ve veritabanı görünümlerini kaydetme', desc: 'Tekrarlanan işleri standartlaştırma.' },
              { key: 'C', title: 'Marka renklerini, logonu ve yazı tipini tek tıkla her tasarıma uygulama', desc: 'Kurumsal görsel kimlik tutarlılığı.' }
            ]
          },
          {
            prompt: 'Ücretli ve ücretsiz kullanım sınırı nasıl hissettirmeli?',
            options: [
              { key: 'A', title: 'Temel kullanım ücretsiz, gelişmiş model/hız için sade yükseltme', desc: 'Herkesin deneyebileceği açık giriş.' },
              { key: 'B', title: 'Bireysel kullanım ücretsiz, ekip ve sınırsız bloklar için plan', desc: 'Büyüdükçe genişleyen çalışma alanı.' },
              { key: 'C', title: 'Ücretsiz şablonlar + taç ikonlu özel (Pro) öğeler', desc: 'Ne alacağını görerek karar verme.' }
            ]
          }
        ],
        results: {
          A: {
            site: 'ChatGPT',
            url: 'https://chatgpt.com',
            examples: [{ name: 'Gemini', url: 'https://gemini.google.com' }, { name: 'Claude', url: 'https://claude.ai' }],
            badge: 'Diyalog Odaklı YZ Arayüzü',
            color: 'bg-teal-700 text-white',
            summary: 'Karmaşık menüleri kaldırıp doğal dil sohbetini merkeze alan, öğrenme eğrisi en düşük yapay zeka arayüzünü seçtin.',
            hciNote: 'Niyet tabanlı etkileşim (intent-based UI) sayesinde kullanıcı arayüzü öğrenmek yerine doğrudan amacını ifade eder.'
          },
          B: {
            site: 'Notion',
            url: 'https://www.notion.so',
            examples: [{ name: 'Coda', url: 'https://coda.io' }, { name: 'Obsidian', url: 'https://obsidian.md' }],
            badge: 'Modüler Blok & Bilgi Mimarisi',
            color: 'bg-neutral-900 text-white',
            summary: 'Blok tabanlı esnek sayfalar, veritabanları ve ekip içi ortak çalışma alanıyla yapılandırılmış bir üretkenlik aracı seçtin.',
            hciNote: 'Kullanıcının kendi iş akışını (Slayt 7 süreç-yönlü yaklaşım) aracın içine inşa etmesine izin veren esnek sistem tasarımıdır.'
          },
          C: {
            site: 'Canva',
            url: 'https://www.canva.com',
            examples: [{ name: 'Figma', url: 'https://www.figma.com' }, { name: 'Adobe Express', url: 'https://www.adobe.com/express' }],
            badge: 'Şablon Destekli Görsel Stüdyo',
            color: 'bg-cyan-700 text-white',
            summary: 'Boş sayfa korkusunu şablonlarla aşan, sürükle-bırak ve akıllı YZ araçlarıyla herkesi tasarımcı yapan bir arayüz seçtin.',
            hciNote: 'Uzmanlık gerektiren karmaşık görevleri (grafik tasarım) sezgisel görsel metaforlarla herkes için erişilebilir kılar.'
          }
        }
      },
      {
        id: 'jobs',
        name: 'Kariyer & İş Arama',
        shortName: 'Kariyer',
        icon: '💼',
        description: 'İş arayanlar ve işe alım uzmanları için başvuru deneyimini kurgula.',
        questions: [
          { prompt: 'Ana sayfa kullanıcıyı nasıl karşılamalı?', options: [
            { key: 'A', title: 'Sadece "Ne" ve "Nerede" arama kutuları', desc: 'Sosyal akış olmadan doğrudan ilan ara.' },
            { key: 'B', title: 'Kişisel ağ gönderileri, iş ilanları ve profil özeti', desc: 'Hem profesyonel sosyal ağ hem iş portalı.' },
            { key: 'C', title: 'Genç yetenek/uzmanlık kampları ve görsel şirket kartları', desc: 'Şirket kültürünü öne çıkaran modern vitrin.' }
          ]},
          { prompt: 'Başvuru süreci nasıl ilerlemeli?', options: [
            { key: 'A', title: 'CV yükle ve tek tıkla "Hemen Başvur"', desc: 'Uzun formlarla adayı bıktırmayan hız.' },
            { key: 'B', title: 'Profilindeki özgeçmişi otomatik doldurarak başvur', desc: 'Tekrar tekrar aynı bilgileri yazmayı önleme.' },
            { key: 'C', title: 'Portfolyo, kısa tanıtım videosu veya vaka çalışmasıyla', desc: 'Sadece kağıt CV yerine gerçek beceriyi gösterme.' }
          ]},
          { prompt: 'Şirket hakkında bilgi nasıl sunulmalı?', options: [
            { key: 'A', title: 'Maaş aralığı, çalışma şekli ve çalışan yorumları', desc: 'Adayın karar vermesini sağlayan şeffaf veriler.' },
            { key: 'B', title: 'Şirket sayfası, ortak bağlantılar ve çalışan profilleri', desc: 'İçeriden tanıdık bulma ve ağ kurma.' },
            { key: 'C', title: 'Ofis fotoğrafları, ekip röportajları ve staj programları', desc: 'Kültür uyumunu hissettiren içerikler.' }
          ]},
          { prompt: 'Filtreleme hangi kriterlere odaklanmalı?', options: [
            { key: 'A', title: 'Tarih, maaş, uzaktan/hibrit ve deneyim yılı', desc: 'İşlevsel ve kesin eleme kriterleri.' },
            { key: 'B', title: 'Sektör, unvan, şirket büyüklüğü ve mezun ağı', desc: 'Kariyer basamaklarına göre arama.' },
            { key: 'C', title: 'Beceri rozetleri, tasarım/yazılım alanı ve proje tipi', desc: 'Ünvan yerine yetkinlik temelli eşleşme.' }
          ]},
          { prompt: 'Başvuru sonrası aday nasıl bilgilendirilmeli?', options: [
            { key: 'A', title: 'Basit durum etiketi ("İncelendi / Görüşüldü")', desc: 'Belirsizliği azaltan net geri bildirim.' },
            { key: 'B', title: 'Bildirim merkezi ve İK uzmanıyla doğrudan mesajlaşma', desc: 'Profesyonel iletişim kanalı.' },
            { key: 'C', title: 'Adım adım değerlendirme çubuğu ve etkinlik takvimi', desc: 'Süreci şeffaf bir yarışma/program gibi izleme.' }
          ]},
          { prompt: 'Aday profili nasıl görünmeli?', options: [
            { key: 'A', title: 'Sade, indirilebilir klasik özgeçmiş formatı', desc: 'ATS sistemleriyle uyumlu net yapı.' },
            { key: 'B', title: 'Deneyim, eğitim, onaylı yetenekler ve referanslar', desc: 'Yaşayan dijital kariyer kimliği.' },
            { key: 'C', title: 'Görsel proje vitrini ve tamamlanan sertifika rozetleri', desc: 'Üretilen işlerin ön planda olduğu profil.' }
          ]},
          { prompt: 'Yeni ilan bildirimleri nasıl çalışmalı?', options: [
            { key: 'A', title: 'Arama kriterine uyan günlük sade e-posta özeti', desc: 'Gürültüsüz, doğrudan ilan listesi.' },
            { key: 'B', title: 'Algoritmik "Sana Uygun Roller" ve kim profiline baktı', desc: 'Etkileşimi artıran düzenli bildirimler.' },
            { key: 'C', title: 'Canlı kariyer etkinlikleri ve yeni yetenek programları', desc: 'Topluluk ve gelişim odaklı çağrılar.' }
          ]},
          { prompt: 'Yapay zeka eşleştirme nasıl desteklenmeli?', options: [
            { key: 'A', title: 'İlan ile CV arasındaki eksik anahtar kelimeleri göster', desc: 'Adayın başvurusunu güçlendiren net ipucu.' },
            { key: 'B', title: 'Ağındaki bağlantılara göre "Üst Düzey Aday" uyumu', desc: 'Rekabet gücünü ölçen skor.' },
            { key: 'C', title: 'Beceri testleriyle doğrulanmış otomatik proje eşleşmesi', desc: 'Özgeçmiş yerine kanıtlanmış yetkinlik.' }
          ]},
          { prompt: 'Serbest çalışma / kısa dönemli işler nasıl sunulmalı?', options: [
            { key: 'A', title: 'Sözleşmeli/proje bazlı filtresi altında sade liste', desc: 'Aynı arama düzeni içinde.' },
            { key: 'B', title: 'Hizmet pazarı sekmesiyle teklif isteme', desc: 'Ağ içinden uzman bulma.' },
            { key: 'C', title: 'Sabit fiyatlı paketler veya seçkin yetenek havuzu', desc: 'Hızlı eşleşme ve güvenli ödeme.' }
          ]},
          { prompt: 'Platformun temel vaadi ne olmalı?', options: [
            { key: 'A', title: 'En hızlı şekilde iş bulmak', desc: 'Saf arama motoru verimliliği.' },
            { key: 'B', title: 'Profesyonel ağ kurmak ve görünür olmak', desc: 'Uzun vadeli kariyer ekosistemi.' },
            { key: 'C', title: 'Yeteneklerini sergileyip doğru kültürle buluşmak', desc: 'Yeni nesil kariyer keşfi.' }
          ]}
        ],
        results: {
          A: {
            site: 'Indeed',
            url: 'https://tr.indeed.com',
            badge: 'Saf İş Arama Motoru',
            color: 'bg-blue-700 text-white',
            summary: 'Sosyal medya gürültüsünden uzak, doğrudan iş arama ve tek tıkla başvuru verimliliğine odaklanan bir yapı seçtin.',
            hciNote: 'Görev odaklı kullanıcı (iş arayan) için en kısa yolu sunar.',
            examples: [{ name: 'Kariyer.net', url: 'https://www.kariyer.net' }, { name: 'Glassdoor', url: 'https://www.glassdoor.com' }]
          },
          B: {
            site: 'LinkedIn',
            url: 'https://www.linkedin.com',
            badge: 'Profesyonel Ağ & Kariyer Ekosistemi',
            color: 'bg-sky-800 text-white',
            summary: 'Özgeçmiş, profesyonel bağlantılar, içerik paylaşımı ve iş ilanlarını tek bir çatı altında birleştiren yapıyı seçtin.',
            hciNote: 'Sosyo-teknik ağ yaklaşımıyla sadece iş arama anında değil, sürekli kullanım alışkanlığı yaratır.',
            examples: [{ name: 'Wellfound', url: 'https://wellfound.com' }, { name: 'Xing', url: 'https://www.xing.com' }]
          },
          C: {
            site: 'Youthall / Toptal',
            url: 'https://www.youthall.com',
            badge: 'Yetenek Vitrini & Kültür Odaklı',
            color: 'bg-indigo-700 text-white',
            summary: 'Şirket kültürü, görsel portfolyo ve yetkinlik kamplarını öne çıkaran modern bir kariyer deneyimi seçtin.',
            hciNote: 'Genç yeteneklerin ve yaratıcı rollerin beklentilerine göre tasarlanmış katılımcı bir arayüzdür.',
            examples: [{ name: 'Behance Jobs', url: 'https://www.behance.net/joblist' }, { name: 'Upwork', url: 'https://www.upwork.com' }]
          }
        }
      },
      {
        id: 'gaming',
        name: 'Oyun & E-Spor',
        shortName: 'Oyun',
        icon: '🎮',
        description: 'Oyuncular için dijital oyun mağazası ve kütüphane deneyimi tasarla.',
        questions: [
          { prompt: 'Mağaza ana sayfası nasıl görünmeli?', options: [
            { key: 'A', title: 'Yoğun bilgi, etiketler, inceleme puanları ve listeler', desc: 'PC oyuncularının alıştığı detaylı katalog.' },
            { key: 'B', title: 'Büyük sinematik kapaklar, haftanın ücretsiz oyunu', desc: 'Görsel olarak ferah, modern vitrin.' },
            { key: 'C', title: 'Bağımsız üreticiler, oyun jam’leri ve topluluk etiketleri', desc: 'Deneysel ve yaratıcı keşif alanı.' }
          ]},
          { prompt: 'Kullanıcı yorumları nasıl sunulmalı?', options: [
            { key: 'A', title: '"Son Derece Olumlu", oynama saati ve faydalı oyları', desc: 'Sahte yorumları eleyen veri odaklı güven.' },
            { key: 'B', title: 'Eleştirmen puanları (OpenCritic) ve sade özet', desc: 'Kalabalık metin yerine derlenmiş puan.' },
            { key: 'C', title: 'Üreticiyle doğrudan sohbet ve geliştirici günlüğü', desc: 'Topluluk geri bildirimiyle gelişen oyunlar.' }
          ]},
          { prompt: 'Oyun kütüphanesi nasıl yönetilmeli?', options: [
            { key: 'A', title: 'Klasörler, başarım (achievement) ve atölye modları', desc: 'Tam kontrol ve özelleştirme.' },
            { key: 'B', title: 'Büyük kapak ızgarası ve tek tıkla "Yükle / Başlat"', desc: 'Karmaşasız, hızlı başlatıcı.' },
            { key: 'C', title: 'Tarayıcıdan anında oyna veya hafif paket indir', desc: 'Kurulum bariyerini sıfırlayan erişim.' }
          ]},
          { prompt: 'Arkadaş listesi ve sosyal özellikler nasıl olmalı?', options: [
            { key: 'A', title: 'Ayrı sohbet, sesli kanal, takas ve topluluk rehberleri', desc: 'Kendi başına tam bir sosyal ekosistem.' },
            { key: 'B', title: 'Sağda kompakt arkadaş listesi ve parti daveti', desc: 'Sadece oyuna girmeye yetecek kadar sosyal.' },
            { key: 'C', title: 'Koleksiyon paylaşımı ve takip edilen geliştirici akışı', desc: 'İlgi alanına göre keşif.' }
          ]},
          { prompt: 'İndirim ve fiyat takibi nasıl sunulmalı?', options: [
            { key: 'A', title: 'İstek listesi e-postası, paket fiyatları ve büyük mevsim indirimleri', desc: 'Oyuncunun bütçe planlamasına uygun.' },
            { key: 'B', title: 'Ücretsiz oyun geri sayımı ve kupon kampanyaları', desc: 'Mağazayı her hafta ziyaret ettiren çekim.' },
            { key: 'C', title: '"İstediğin Kadar Öde" (Pay What You Want) ve bağış', desc: 'Esnek ve topluluk dostu fiyatlama.' }
          ]},
          { prompt: 'Oyun detay sayfasında ilk ne göze çarpmalı?', options: [
            { key: 'A', title: 'Video/ekran görüntüsü yanında etiketler ve sistem gereksinimi', desc: 'Teknik uyumu hemen kontrol etme.' },
            { key: 'B', title: 'Tam ekran fragman ve büyük "Satın Al / Al" butonu', desc: 'Görsel etkiyle hızlı karar.' },
            { key: 'C', title: 'Oyunun tasarım hikayesi ve geliştirici notları', desc: 'Ürünün arkasındaki insanı tanıma.' }
          ]},
          { prompt: 'Arama ve keşif algoritması nasıl çalışmalı?', options: [
            { key: 'A', title: 'Çoklu etiket ("Co-op + Hayatta Kalma") ve keşif kuyruğu', desc: 'Derinlemesine tür filtreleme.' },
            { key: 'B', title: 'Editör seçimleri ve "En Çok Oynananlar" listesi', desc: 'Popüler ve kaliteli olana yönlendirme.' },
            { key: 'C', title: 'Rastgele keşif ve mikro tür etiketleri', desc: 'Sürpriz ve niş oyunları bulma.' }
          ]},
          { prompt: 'İçerik üretici (mod/rehber) desteği olmalı mı?', options: [
            { key: 'A', title: 'Tek tıkla mod kurulumu (Workshop) ve topluluk rehberleri', desc: 'Oyunun ömrünü uzatan katılımcı yapı.' },
            { key: 'B', title: 'Sadece resmi DLC ve geliştirici mod araçları', desc: 'Kararlı ve kontrollü deneyim.' },
            { key: 'C', title: 'Açık kaynak varlıklar, müzikler ve deneysel demolar', desc: 'Yaratıcı paylaşım kültürü.' }
          ]},
          { prompt: 'İade ve müşteri desteği nasıl hissettirmeli?', options: [
            { key: 'A', title: 'Net kural ("2 saat altı oynama = otomatik iade")', desc: 'Şeffaf ve güven veren politika.' },
            { key: 'B', title: 'Self-servis iade formu ve hızlı destek', desc: 'Standart mağaza güvencesi.' },
            { key: 'C', title: 'Geliştiriciyle doğrudan iletişim ve topluluk desteği', desc: 'Küçük ölçekli samimi çözüm.' }
          ]},
          { prompt: 'Arayüzün genel temposu nasıl olmalı?', options: [
            { key: 'A', title: 'Bilgi yoğun, özelleştirilebilir güç kullanıcısı aracı', desc: 'Her detaya hakimiyet.' },
            { key: 'B', title: 'Modern, geniş nefes alan görsel vitrin', desc: 'Yüksek kontrastlı sade deneyim.' },
            { key: 'C', title: 'Hafif, hızlı ve yaratıcı atölye hissi', desc: 'Bağımsız ruhu koruyan sadelik.' }
          ]}
        ],
        results: {
          A: {
            site: 'Steam',
            url: 'https://store.steampowered.com',
            badge: 'Kapsamlı Ekosistem & Topluluk Verisi',
            color: 'bg-slate-900 text-white',
            summary: 'Detaylı kullanıcı incelemeleri, atölye modları ve derinlemesine etiketleme ile oyuncuların tam kontrol istediği bir platform seçtin.',
            hciNote: 'Güçlü kullanıcılar (power users) için yüksek bilgi yoğunluğunu başarılı şekilde yönetir.',
            examples: [{ name: 'GOG.com', url: 'https://www.gog.com' }, { name: 'Humble Bundle', url: 'https://www.humblebundle.com' }]
          },
          B: {
            site: 'Epic Games Store',
            url: 'https://store.epicgames.com',
            badge: 'Sade Vitrin & Ücretsiz Keşif',
            color: 'bg-neutral-800 text-white',
            summary: 'Büyük kapak görselleri, sade başlatıcı ve haftalık ücretsiz oyunlarla dikkat dağıtmadan keşif sunan arayüzü seçtin.',
            hciNote: 'Görsel hiyerarşiyi sadeleştirerek karar yorgunluğunu azaltmayı hedefler.',
            examples: [{ name: 'PlayStation Store', url: 'https://store.playstation.com' }, { name: 'Xbox Store', url: 'https://www.xbox.com' }]
          },
          C: {
            site: 'itch.io',
            url: 'https://itch.io',
            badge: 'Bağımsız Üretici & Deneysel Alan',
            color: 'bg-rose-600 text-white',
            summary: 'Bağımsız geliştiricilerin doğrudan paylaşım yaptığı, oyun jam’leri ve esnek fiyatlama içeren yaratıcı topluluğu seçtin.',
            hciNote: 'Katılımcı tasarım kültürüyle üretici ve oyuncuyu aynı düzlemde buluşturur.',
            examples: [{ name: 'Roblox', url: 'https://www.roblox.com' }, { name: 'Game Jolt', url: 'https://gamejolt.com' }]
          }
        }
      },
      {
        id: 'cloud',
        name: 'Bulut & Dosya',
        shortName: 'Bulut',
        icon: '☁️',
        description: 'Dosya saklama, ortak çalışma ve hızlı paylaşım arayüzünü tasarla.',
        questions: [
          { prompt: 'Kullanıcı uygulamayı açtığında ilk ne görmeli?', options: [
            { key: 'A', title: 'Önerilen son dosyalar, klasörler ve "+ Yeni" butonu', desc: 'Hem saklama hem doküman üretme merkezi.' },
            { key: 'B', title: 'Temiz klasör listesi, senkronizasyon durumu ve son aktiviteler', desc: 'Düzenli dijital dosya dolabı.' },
            { key: 'C', title: 'Ortada büyük "Dosya Ekle / Sürükle" kutusu ve gönder butonu', desc: 'Hesapsız bile çalışan tek görevlik paylaşım.' }
          ]},
          { prompt: 'Dosya paylaşımı nasıl kurgulanmalı?', options: [
            { key: 'A', title: 'E-posta yaz, "Görüntüleyen / Düzenleyen" yetkisi ver', desc: 'Ekip içi ortak çalışma odaklı.' },
            { key: 'B', title: 'Şifreli link oluştur, son geçerlilik tarihi ve indirme sınırı koy', desc: 'Kurumsal ve güvenli dosya transferi.' },
            { key: 'C', title: 'Anında tek link üret veya e-posta ile büyük dosya gönder', desc: 'Kayıt gerektirmeyen maksimum hız.' }
          ]},
          { prompt: 'Arama deneyimi nasıl olmalı?', options: [
            { key: 'A', title: 'Dosya içindeki metni, kişiyi ve dosya türünü tarayan akıllı arama', desc: 'Klasör yapısını unutsan bile dosyayı bul.' },
            { key: 'B', title: 'Etiket, tarih ve klasör yolu bazlı hızlı filtre', desc: 'Kendi düzenini sevenler için.' },
            { key: 'C', title: 'Sadece son gönderilen transferlerin kısa geçmişi', desc: 'Arşiv değil, anlık aktarım odaklı.' }
          ]},
          { prompt: 'Dosya önizleme nasıl çalışmalı?', options: [
            { key: 'A', title: 'PDF, tablo ve sunumu indirmeden tarayıcıda açıp yorum ekle', desc: 'Tam entegre ofis deneyimi.' },
            { key: 'B', title: 'Hızlı önizleme penceresi ve versiyon geçmişini geri yükleme', desc: 'Hata yapınca eski sürüme dönme güvencesi.' },
            { key: 'C', title: 'Alıcının indireceği sade dosya listesi ve toplam boyut', desc: 'Minimum yükleme süresi.' }
          ]},
          { prompt: 'Depolama kotası ve planlar nasıl gösterilmeli?', options: [
            { key: 'A', title: 'Sol altta sade doluluk çubuğu (ör. 15 GB üzerinden)', desc: 'Sürekli göz önünde olmayan net bilgi.' },
            { key: 'B', title: 'Cihaz senkronizasyonu ve akıllı yer açma önerileri', desc: 'Bilgisayar diskini koruyan yönetim.' },
            { key: 'C', title: 'Ücretsiz transfer limiti (ör. 2 GB) ve yükseltme seçeneği', desc: 'Anlık ihtiyaca göre şeffaf sınır.' }
          ]},
          { prompt: 'Görsel tasarım ve atmosfer nasıl olmalı?', options: [
            { key: 'A', title: 'Sade, işlevsel ve tüm ofis araçlarıyla uyumlu', desc: 'Tanıdık ve yormayan çalışma alanı.' },
            { key: 'B', title: 'Minimalist, yüksek düzen hissi veren temiz çizgiler', desc: 'Profesyonel arşiv düzeni.' },
            { key: 'C', title: 'Tam ekran sanat eserleri/duvar kağıtlarıyla estetik bekleme', desc: 'Yükleme beklerken bile keyifli deneyim.' }
          ]},
          { prompt: 'Silinen dosyalar veya hata kurtarma nasıl olmalı?', options: [
            { key: 'A', title: '30 günlük çöp kutusu ve tek tıkla geri alma', desc: 'Kullanıcı hatasına karşı standart koruma.' },
            { key: 'B', title: 'Tüm klasörü belirli bir tarihe geri sarma (Rewind)', desc: 'Fidye yazılımı veya toplu silmeye karşı tam güvence.' },
            { key: 'C', title: '7 gün sonra otomatik silinen geçici link mantığı', desc: 'Gizlilik ve alan temizliği.' }
          ]},
          { prompt: 'Mobil ve masaüstü uyumu nasıl olmalı?', options: [
            { key: 'A', title: 'Telefondan belge tarama ve çevrimdışı erişim anahtarı', desc: 'Her yerden doküman düzenleme.' },
            { key: 'B', title: 'Arka planda sessizce çalışan otomatik fotoğraf/dosya yedekleme', desc: 'Kullanıcı müdahalesi gerektirmeyen güven.' },
            { key: 'C', title: 'Mobilden bile üye olmadan 2 dokunuşla dosya yollama', desc: 'Acil durumlarda en hızlı aktarım.' }
          ]},
          { prompt: 'Ekip iş birliği ne kadar derin olmalı?', options: [
            { key: 'A', title: 'Aynı anda 10 kişi imleçleri görerek canlı yazabilsin', desc: 'Gerçek zamanlı ortak üretim.' },
            { key: 'B', title: 'Paylaşılan klasörlerde yorum ve görev atama', desc: 'Dosya merkezli proje takibi.' },
            { key: 'C', title: 'Sadece gönder-al mantığı, ortak düzenlemeye gerek yok', desc: 'Basitlik her şeydir.' }
          ]},
          { prompt: 'Kullanıcının bu araçtan beklentisi tek kelimeyle ne?', options: [
            { key: 'A', title: 'Üretkenlik ve erişilebilirlik', desc: 'Her cihazda her dokümana ulaşmak.' },
            { key: 'B', title: 'Güvenli yedekleme ve düzen', desc: 'Hiçbir dosyanın kaybolmaması.' },
            { key: 'C', title: 'Hız ve zahmetsizlik', desc: 'Büyük dosyayı saniyeler içinde ulaştırmak.' }
          ]}
        ],
        results: {
          A: {
            site: 'Google Drive',
            url: 'https://drive.google.com',
            badge: 'Ortak Üretim & Akıllı Arama',
            color: 'bg-blue-600 text-white',
            summary: 'Dosya saklamayı canlı ortak düzenleme ve güçlü arama ile birleştiren bütünleşik bir çalışma alanı seçtin.',
            hciNote: 'Gould’un bütünleşik tasarım ilkesiyle (Slayt 28) depolama ve üretimi tek arayüzde birleştirir.',
            examples: [{ name: 'Microsoft OneDrive', url: 'https://onedrive.live.com' }, { name: 'iCloud Drive', url: 'https://www.icloud.com' }]
          },
          B: {
            site: 'Dropbox',
            url: 'https://www.dropbox.com',
            badge: 'Senkronizasyon & Versiyon Güvencesi',
            color: 'bg-indigo-800 text-white',
            summary: 'Düzenli klasör yapısı, versiyon geçmişi ve güvenilir arka plan senkronizasyonunu merkeze alan yaklaşımı seçtin.',
            hciNote: 'Kullanıcının dosya kaybetme kaygısını geri alınabilir işlem tasarımıyla çözer.',
            examples: [{ name: 'Box', url: 'https://www.box.com' }, { name: 'Proton Drive', url: 'https://proton.me/drive' }]
          },
          C: {
            site: 'WeTransfer',
            url: 'https://wetransfer.com',
            badge: 'Tek Görevli Ultra Hızlı Paylaşım',
            color: 'bg-zinc-900 text-white',
            summary: 'Üyelik ve klasör karmaşası olmadan, tek bir kutucukla büyük dosyaları hızla ulaştıran minimalist deneyimi seçtin.',
            hciNote: 'Tek bir göreve (dosya gönderme) odaklandığında arayüzün ne kadar sadeleşebileceğinin ders niteliğinde örneğidir.',
            examples: [{ name: 'Smash', url: 'https://fromsmash.com' }, { name: 'MEGA', url: 'https://mega.io' }]
          }
        }
      },
      {
        id: 'realestate',
        name: 'Emlak & İlan',
        shortName: 'Emlak',
        icon: '🏠',
        description: 'Ev arayan veya ilan veren kullanıcılar için güvenilir arama deneyimi tasarla.',
        questions: [
          { prompt: 'Arama ve listeleme ekranı nasıl olmalı?', options: [
            { key: 'A', title: 'Yoğun metin/tablo listesi, çok hızlı kategori geçişi', desc: 'Tüm ilanları tek bakışta satır satır tarama.' },
            { key: 'B', title: 'Büyük ev kartları, mahalle puanı ve filtre çubuğu', desc: 'Hem görsel hem teknik veriyi dengeleyen düzen.' },
            { key: 'C', title: 'Yarı ekran canlı harita, yarı ekran fotoğraf kartları', desc: 'Sokak ve konum odağını merkeze alan keşif.' }
          ]},
          { prompt: 'Filtreleme kriterleri ne kadar kapsamlı olmalı?', options: [
            { key: 'A', title: 'Oda sayısı, m², bina yaşı, ısıtma gibi 30+ teknik filtre', desc: 'En ince detaya kadar eleme yapabilme.' },
            { key: 'B', title: 'En popüler 8–10 filtre + "Bölge Raporu" verileri', desc: 'Karmaşaya boğmadan hızlı daraltma.' },
            { key: 'C', title: 'Harita üzerinde kalemle kendi arama alanını çizme', desc: 'Sadece belirli bir okul/metro çevresini arama.' }
          ]},
          { prompt: 'İlan detayında güven nasıl sağlanmalı?', options: [
            { key: 'A', title: 'İlan tarihi, numarası ve onaylı hesap rozeti', desc: 'Klasik seri ilan şeffaflığı.' },
            { key: 'B', title: 'Bölge m² fiyat ortalaması ve ulaşım/okul mesafeleri', desc: 'Fiyatın makul olup olmadığını veriyle gösterme.' },
            { key: 'C', title: '3D sanal tur, kat planı ve sokak görünümü', desc: 'Eve gitmeden önce içini gezebilme.' }
          ]},
          { prompt: 'Fiyat değişimleri ve piyasa verisi gösterilmeli mi?', options: [
            { key: 'A', title: 'İlan sahibinin girdiği net fiyat ve "Fiyatı Düşenler" etiketi', desc: 'Doğrudan ilan bazlı takip.' },
            { key: 'B', title: 'Son 1 yılın mahalle kira/satış trend grafiği', desc: 'Bilinçli alıcı için karar destek verisi.' },
            { key: 'C', title: 'Tahmini ev değeri (Zestimate) ve aylık kredi hesaplayıcı', desc: 'Anlık finansal planlama.' }
          ]},
          { prompt: 'Satıcı/emlakçı ile iletişim nasıl olmalı?', options: [
            { key: 'A', title: 'Telefon numarası ve platform içi sade mesaj kutusu', desc: 'Hızlı ve doğrudan temas.' },
            { key: 'B', title: 'Randevu talep formu ve "Arasın" butonu', desc: 'Düzenli geri dönüş takibi.' },
            { key: 'C', title: 'Takvimden "Ev Gezme Saati Ayırt" sihirbazı', desc: 'Telefon trafiğini azaltan otomatik randevu.' }
          ]},
          { prompt: 'İlan verme (satıcı) süreci nasıl kolaylaştırılmalı?', options: [
            { key: 'A', title: 'Kategori seç, özellikleri işaretle ve fotoğrafları yükle', desc: 'Hızlı ve standart seri ilan girişi.' },
            { key: 'B', title: 'Adım adım rehberli ilan sihirbazı ve başlık önerisi', desc: 'İlk kez ilan verenlerin hata yapmasını önleme.' },
            { key: 'C', title: 'Adresi girince bina verilerini otomatik dolduran akıllı form', desc: 'Veri giriş yükünü en aza indirme.' }
          ]},
          { prompt: 'Favoriler ve karşılaştırma nasıl çalışmalı?', options: [
            { key: 'A', title: 'Favori ilanları listele ve fiyat değişince bildirim al', desc: 'Takip odaklı sade araç.' },
            { key: 'B', title: '2–3 evi yan yana koyup m²/oda/aidat kıyaslama', desc: 'Rasyonel seçim tablosu.' },
            { key: 'C', title: 'Eşinle/ev arkadaşınla ortak not alabileceğin paylaşımlı liste', desc: 'Birlikte ev arama deneyimi.' }
          ]},
          { prompt: 'Görsel kalite ve fotoğraf galerisi nasıl olmalı?', options: [
            { key: 'A', title: 'Küçük önizleme + tıklayınca büyüyen sade galeri', desc: 'Hızlı sayfa açılışı.' },
            { key: 'B', title: 'Yüksek çözünürlüklü slayt ve video turu', desc: 'Modern vitrin sunumu.' },
            { key: 'C', title: 'Odalar (Mutfak, Salon, Banyo) göre etiketlenmiş galeri', desc: 'Aranan odayı tek tıkla görme.' }
          ]},
          { prompt: 'Mobil deneyim masaüstünden nasıl farklılaşmalı?', options: [
            { key: 'A', title: 'Aynı detaylı filtrelerin dikey menüye sığdırılmış hali', desc: 'Alışkanlık tutarlılığı.' },
            { key: 'B', title: 'Büyük kaydırmalı kartlar ve yakınımdaki ilanlar', desc: 'Sokakta gezerken ev bulma.' },
            { key: 'C', title: 'Haritada gezerken altta kayan ilan kartları', desc: 'Tek elle konum odaklı keşif.' }
          ]},
          { prompt: 'Kullanıcının bu sitedeki en büyük kaygısı nedir?', options: [
            { key: 'A', title: 'Gerçek ve güncel ilanların hepsine tek yerden ulaşmak', desc: 'Kapsamlılık ve hız.' },
            { key: 'B', title: 'Mahalle değerini bilip doğru fiyattan karar vermek', desc: 'Veri destekli güven.' },
            { key: 'C', title: 'Mekanı ve çevreyi gitmeden önce en iyi şekilde hissetmek', desc: 'Görsel ve mekansal şeffaflık.' }
          ]}
        ],
        results: {
          A: {
            site: 'Sahibinden',
            url: 'https://www.sahibinden.com',
            badge: 'Kapsamlı Seri İlan & Hızlı Tarama',
            color: 'bg-yellow-500 text-slate-950',
            summary: 'Yüksek ilan yoğunluğu, 30+ teknik filtre ve hızlı tablo taramasıyla bilgiye en hızlı ulaşan seri ilan modelini seçtin.',
            hciNote: 'Estetik süslemeler yerine hız, kapsam ve alışkanlık tutarlılığı (consistency) ön plandadır.',
            examples: [{ name: 'Craigslist', url: 'https://www.craigslist.org' }, { name: 'Arabam.com', url: 'https://www.arabam.com' }]
          },
          B: {
            site: 'Hepsiemlak / Endeksa',
            url: 'https://www.hepsiemlak.com',
            badge: 'Bölge Verisi & Dengeli Vitrin',
            color: 'bg-red-700 text-white',
            summary: 'Büyük görsel kartları mahalle fiyat trendleri ve ulaşım verileriyle birleştiren karar destek odaklı emlak portalını seçtin.',
            hciNote: 'Kullanıcının belirsizlik kaygısını bağlamsal verilerle azaltır.',
            examples: [{ name: 'Emlakjet', url: 'https://www.emlakjet.com' }, { name: 'Idealista', url: 'https://www.idealista.com' }]
          },
          C: {
            site: 'Zillow',
            url: 'https://www.zillow.com',
            badge: 'Harita Öncelikli & 3D Keşif',
            color: 'bg-blue-700 text-white',
            summary: 'Haritada alan çizme, 3D sanal tur ve tahmini değer hesaplamalarıyla görsel/mekansal keşfi merkeze alan modeli seçtin.',
            hciNote: 'Modern etkileşimli harita ve görselleştirme araçlarıyla fiziksel ziyaret ihtiyacını azaltır.',
            examples: [{ name: 'Redfin', url: 'https://www.redfin.com' }, { name: 'Rightmove', url: 'https://www.rightmove.co.uk' }]
          }
        }
      }
    ];

    const state = {
      activeCatIndex: 0,
      answers: {},
      completedCats: {},
      showSummary: false
    };

    try {
      const saved = localStorage.getItem('ibe_tasarim_pusulasi_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          state.answers = parsed.answers || {};
          state.completedCats = parsed.completedCats || {};
          if (typeof parsed.activeCatIndex === 'number' && parsed.activeCatIndex < CATEGORIES.length) {
            state.activeCatIndex = parsed.activeCatIndex;
          }
        }
      }
    } catch (e) {}

    function saveState() {
      try {
        localStorage.setItem('ibe_tasarim_pusulasi_v4', JSON.stringify(state));
      } catch (e) {}
    }

    function computeResultKey(catId) {
      const ans = state.answers[catId] || {};
      const counts = { A: 0, B: 0, C: 0 };
      Object.values(ans).forEach((k) => {
        if (counts[k] !== undefined) counts[k]++;
      });
      let best = 'A';
      if (counts.B >= counts.A && counts.B >= counts.C) best = 'B';
      if (counts.C > counts.B && counts.C > counts.A) best = 'C';
      if (counts.A === counts.C && counts.A > counts.B) best = 'B';
      return { best, counts };
    }

    function renderTabs() {
      const container = document.getElementById('category-tabs');
      const completedTotal = Object.keys(state.completedCats).length;
      document.getElementById('completed-count').textContent = String(completedTotal);
      document.getElementById('total-cats-count').textContent = String(CATEGORIES.length);

      container.innerHTML = CATEGORIES.map((cat, idx) => {
        const isActive = idx === state.activeCatIndex && !state.showSummary;
        const isDone = !!state.completedCats[cat.id];
        return `
          <button
            type="button"
            data-cat-idx="${idx}"
            class="cat-tab-btn flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left border text-xs sm:text-sm font-semibold transition ${
              isActive
                ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                : isDone
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }"
          >
            <span class="flex items-center gap-2 truncate">
              <span>${cat.icon}</span>
              <span class="truncate">${cat.shortName}</span>
            </span>
            ${isDone ? `<span class="text-xs shrink-0 ${isActive ? 'text-amber-100' : 'text-emerald-600'}">✓</span>` : ''}
          </button>
        `;
      }).join('');

      container.querySelectorAll('.cat-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.showSummary = false;
          state.previewKey = null;
          state.activeCatIndex = Number(btn.getAttribute('data-cat-idx'));
          saveState();
          render();
        });
      });
    }

    function renderCategoryView() {
      const cat = CATEGORIES[state.activeCatIndex];
      const totalQ = cat.questions.length;
      const catAnswers = state.answers[cat.id] || {};
      const answeredCount = Object.keys(catAnswers).length;
      const isDone = !!state.completedCats[cat.id];

      if (isDone) {
        renderResultView(cat);
        return;
      }

      const main = document.getElementById('main-view');
      main.innerHTML = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
            <div>
              <div class="flex items-center gap-2 text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">
                <span>${cat.icon} Kategori ${state.activeCatIndex + 1} / ${CATEGORIES.length}</span>
              </div>
              <h2 class="text-xl sm:text-2xl font-bold text-slate-900">${cat.name} Tasarımı</h2>
              <p class="text-sm text-slate-600 mt-1">${cat.description}</p>
            </div>
            <div class="shrink-0 bg-slate-100 px-3.5 py-2 rounded-xl text-center">
              <div class="text-xs text-slate-500 font-medium">İlerleme</div>
              <div class="text-base font-bold text-slate-900">${answeredCount} / ${totalQ} Soru</div>
            </div>
          </div>

          <div class="space-y-6 mt-6">
            ${cat.questions
              .map((q, qIdx) => {
                const selectedKey = catAnswers[qIdx];
                return `
                  <div class="p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/80">
                    <div class="flex items-start gap-3 mb-3.5">
                      <span class="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${qIdx + 1}</span>
                      <h3 class="text-sm sm:text-base font-semibold text-slate-900">${q.prompt}</h3>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                      ${q.options
                        .map((opt) => {
                          const isSelected = selectedKey === opt.key;
                          return `
                            <button
                              type="button"
                              data-q="${qIdx}"
                              data-key="${opt.key}"
                              class="opt-btn option-card text-left p-3.5 rounded-xl border-2 flex flex-col justify-between ${
                                isSelected
                                  ? 'border-amber-600 bg-amber-50/70 shadow-xs'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }"
                            >
                              <div>
                                <div class="flex items-center justify-between gap-2 mb-1.5">
                                  <span class="inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold ${
                                    isSelected ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700'
                                  }">${opt.key}</span>
                                  ${isSelected ? '<span class="text-xs font-semibold text-amber-700">Seçildi</span>' : ''}
                                </div>
                                <div class="text-sm font-semibold text-slate-900 mb-1">${opt.title}</div>
                                <div class="text-xs text-slate-600 leading-relaxed">${opt.desc}</div>
                              </div>
                            </button>
                          `;
                        })
                        .join('')}
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p class="text-xs text-slate-500">
              ${answeredCount < totalQ ? `Sonucu görmek için ${totalQ} soruyu da yanıtlayın.` : 'Tüm sorular yanıtlandı! Gerçek site eşleşmesini görebilirsiniz.'}
            </p>
            <button
              id="btn-reveal-result"
              type="button"
              ${answeredCount < totalQ ? 'disabled' : ''}
              class="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm transition ${
                answeredCount === totalQ
                  ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }"
            >
              Hangi Siteye Gidiyorum? →
            </button>
          </div>
        </div>
      `;

      main.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qIdx = Number(btn.getAttribute('data-q'));
          const key = btn.getAttribute('data-key');
          if (!state.answers[cat.id]) state.answers[cat.id] = {};
          state.answers[cat.id][qIdx] = key;
          saveState();
          render();
        });
      });

      const revealBtn = document.getElementById('btn-reveal-result');
      if (revealBtn && answeredCount === totalQ) {
        revealBtn.addEventListener('click', () => {
          state.completedCats[cat.id] = true;
          saveState();
          render();
        });
      }
    }

    function renderSiteMockup(cat, key) {
      const res = cat.results[key];
      const domain = res.url.replace(/^https?:\/\//, '');
      if (key === 'A') {
        return `
          <div class="rounded-xl border border-slate-300 bg-white overflow-hidden shadow-sm">
            <div class="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center gap-2">
              <div class="flex gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span><span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span></div>
              <div class="flex-1 bg-white rounded-md px-2.5 py-1 text-[11px] text-slate-500 border border-slate-200 truncate">🔒 ${domain}</div>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-white">Sade / Görev Odaklı (A)</span>
            </div>
            <div class="p-4 bg-white space-y-3">
              <div class="flex items-center justify-between gap-3 pb-2 border-b border-slate-100">
                <span class="font-extrabold text-sm text-slate-900">${cat.icon} ${res.site}</span>
                <div class="flex-1 max-w-xs h-7 rounded-md border border-slate-300 bg-slate-50 px-2.5 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Doğrudan ara...</span><span>🔍</span>
                </div>
                <span class="px-2.5 py-1 rounded bg-slate-900 text-white text-[10px] font-semibold">Hızlı İşlem</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div class="p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div class="h-2.5 w-3/4 bg-slate-800 rounded"></div>
                  <div class="h-2 w-full bg-slate-200 rounded"></div>
                  <div class="h-2 w-5/6 bg-slate-200 rounded"></div>
                  <div class="pt-1 flex justify-between items-center"><span class="text-[10px] font-bold text-slate-700">Net Bilgi</span><span class="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px]">Seç</span></div>
                </div>
                <div class="p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div class="h-2.5 w-2/3 bg-slate-800 rounded"></div>
                  <div class="h-2 w-full bg-slate-200 rounded"></div>
                  <div class="h-2 w-4/5 bg-slate-200 rounded"></div>
                  <div class="pt-1 flex justify-between items-center"><span class="text-[10px] font-bold text-slate-700">Teknik Detay</span><span class="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px]">Seç</span></div>
                </div>
                <div class="p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div class="h-2.5 w-4/5 bg-slate-800 rounded"></div>
                  <div class="h-2 w-full bg-slate-200 rounded"></div>
                  <div class="h-2 w-3/4 bg-slate-200 rounded"></div>
                  <div class="pt-1 flex justify-between items-center"><span class="text-[10px] font-bold text-slate-700">Tek Tık</span><span class="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px]">Seç</span></div>
                </div>
              </div>
              <div class="text-[11px] text-slate-500 flex items-center justify-between pt-1">
                <span>• Dikkat dağıtıcı banner yok</span>
                <span>• Doğrudan arama &amp; net metin hiyerarşisi</span>
              </div>
            </div>
          </div>
        `;
      }
      if (key === 'B') {
        return `
          <div class="rounded-xl border border-slate-300 bg-white overflow-hidden shadow-sm">
            <div class="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center gap-2">
              <div class="flex gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span><span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span></div>
              <div class="flex-1 bg-white rounded-md px-2.5 py-1 text-[11px] text-slate-500 border border-slate-200 truncate">🔒 ${domain}</div>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-600 text-white">Dengeli / Karşılaştırma (B)</span>
            </div>
            <div class="p-4 bg-slate-50/60 space-y-3">
              <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                <span class="font-extrabold text-sm text-slate-900">${cat.icon} ${res.site}</span>
                <div class="flex gap-1.5 text-[10px]">
                  <span class="px-2 py-0.5 rounded-full bg-white border border-slate-300 font-semibold">Sekme 1</span>
                  <span class="px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 font-semibold">Filtreli</span>
                  <span class="px-2 py-0.5 rounded-full bg-white border border-slate-300 font-semibold">Özet</span>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1.5">
                  <div class="text-[10px] font-bold text-slate-700">Filtre &amp; Adımlar</div>
                  <div class="flex items-center gap-1.5 text-[10px] text-slate-500"><span class="w-3 h-3 rounded bg-orange-500 inline-block"></span> Kriter 1</div>
                  <div class="flex items-center gap-1.5 text-[10px] text-slate-500"><span class="w-3 h-3 rounded border border-slate-300 inline-block"></span> Kriter 2</div>
                  <div class="flex items-center gap-1.5 text-[10px] text-slate-500"><span class="w-3 h-3 rounded border border-slate-300 inline-block"></span> Kriter 3</div>
                </div>
                <div class="sm:col-span-3 grid grid-cols-2 gap-2.5">
                  <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1.5">
                    <div class="h-10 rounded bg-orange-50 border border-orange-100 flex items-center justify-between px-2 text-[10px] font-bold text-orange-700"><span>Önizleme</span><span>★ 4.8</span></div>
                    <div class="h-2 w-3/4 bg-slate-700 rounded"></div>
                    <div class="h-2 w-1/2 bg-slate-300 rounded"></div>
                  </div>
                  <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1.5">
                    <div class="h-10 rounded bg-sky-50 border border-sky-100 flex items-center justify-between px-2 text-[10px] font-bold text-sky-700"><span>Kıyasla</span><span>★ 4.9</span></div>
                    <div class="h-2 w-4/5 bg-slate-700 rounded"></div>
                    <div class="h-2 w-2/3 bg-slate-300 rounded"></div>
                  </div>
                </div>
              </div>
              <div class="text-[11px] text-slate-500 flex items-center justify-between pt-1">
                <span>• Sol filtre + sekmeli bilgi</span>
                <span>• Puan, yorum ve adım adım doğrulama</span>
              </div>
            </div>
          </div>
        `;
      }
      return `
        <div class="rounded-xl border border-slate-300 bg-white overflow-hidden shadow-sm">
          <div class="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center gap-2">
            <div class="flex gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span><span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span></div>
            <div class="flex-1 bg-white rounded-md px-2.5 py-1 text-[11px] text-slate-500 border border-slate-200 truncate">🔒 ${domain}</div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-600 text-white">Görsel / Dinamik Keşif (C)</span>
          </div>
          <div class="p-4 bg-gradient-to-b from-amber-50/70 to-white space-y-3">
            <div class="p-3 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white flex items-center justify-between">
              <div>
                <div class="text-[10px] font-bold uppercase opacity-90">Sana Özel Vitrin &amp; Canlı Akış</div>
                <div class="text-sm font-extrabold">${cat.icon} ${res.site}</div>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-white/20 text-[10px] font-bold">🔥 Öne Çıkanlar</span>
            </div>
            <div class="grid grid-cols-3 gap-2.5">
              <div class="p-2 rounded-xl bg-white border border-amber-200 shadow-2xs space-y-1.5">
                <div class="h-12 rounded-lg bg-gradient-to-br from-amber-200 to-orange-300 flex items-end p-1.5"><span class="px-1.5 py-0.5 rounded bg-white/90 text-[9px] font-bold text-rose-600">Yeni</span></div>
                <div class="h-2 w-4/5 bg-slate-800 rounded"></div>
              </div>
              <div class="p-2 rounded-xl bg-white border border-amber-200 shadow-2xs space-y-1.5">
                <div class="h-12 rounded-lg bg-gradient-to-br from-rose-200 to-pink-300 flex items-end p-1.5"><span class="px-1.5 py-0.5 rounded bg-white/90 text-[9px] font-bold text-amber-700">Popüler</span></div>
                <div class="h-2 w-3/4 bg-slate-800 rounded"></div>
              </div>
              <div class="p-2 rounded-xl bg-white border border-amber-200 shadow-2xs space-y-1.5">
                <div class="h-12 rounded-lg bg-gradient-to-br from-emerald-200 to-teal-300 flex items-end p-1.5"><span class="px-1.5 py-0.5 rounded bg-white/90 text-[9px] font-bold text-emerald-700">Canlı</span></div>
                <div class="h-2 w-5/6 bg-slate-800 rounded"></div>
              </div>
            </div>
            <div class="text-[11px] text-slate-500 flex items-center justify-between pt-1">
              <span>• Büyük görseller &amp; canlı rozetler</span>
              <span>• Keşif, oyunlaştırma ve kişiselleştirme</span>
            </div>
          </div>
        </div>
      `;
    }

    function renderResultView(cat) {
      const totalQ = cat.questions.length;
      const { best, counts } = computeResultKey(cat.id);
      const res = cat.results[best];
      const otherKeys = ['A', 'B', 'C'].filter((k) => k !== best);
      const nextIdx = (state.activeCatIndex + 1) % CATEGORIES.length;
      const catAnswers = state.answers[cat.id] || {};
      const activePreviewKey = state.previewKey && ['A', 'B', 'C'].includes(state.previewKey) ? state.previewKey : best;
      const choicesHtml = cat.questions.map((q, idx) => {
        const chosenKey = catAnswers[idx] || '-';
        const chosenOpt = q.options.find((o) => o.key === chosenKey);
        const badgeCls = chosenKey === 'A'
          ? 'bg-slate-900 text-white'
          : chosenKey === 'B'
          ? 'bg-orange-600 text-white'
          : 'bg-amber-600 text-white';
        return `
          <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start gap-2.5">
            <span class="w-6 h-6 rounded-md ${badgeCls} text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${chosenKey}</span>
            <div class="min-w-0">
              <div class="text-[11px] font-medium text-slate-500">${idx + 1}. ${q.prompt}</div>
              <div class="text-xs font-semibold text-slate-900 mt-0.5">${chosenOpt ? chosenOpt.title : 'Seçilmedi'}</div>
            </div>
          </div>
        `;
      }).join('');

      const main = document.getElementById('main-view');
      main.innerHTML = `
        <div class="space-y-6 animate-fade-slide">
          <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div class="p-6 sm:p-8 ${res.color}">
              <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-xs">
                  ${cat.icon} ${cat.name} Eşleşmesi
                </span>
                <span class="text-xs font-medium opacity-90">${res.badge}</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-extrabold mb-2">Seçimlerin seni <span class="underline decoration-white/50 underline-offset-4">${res.site}</span> yaklaşımına götürdü!</h2>
              <p class="text-sm sm:text-base opacity-95 max-w-2xl leading-relaxed">${res.summary}</p>

              <div class="mt-5 flex flex-wrap items-center gap-3">
                <a href="${res.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition shadow-xs">
                  Gerçek Siteyi Aç ve İncele ↗
                </a>
                <button id="btn-edit-cat" type="button" class="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium text-sm transition">
                  Cevapları Değiştir
                </button>
              </div>
            </div>

            <div class="p-6 sm:p-8 space-y-6">
              <div>
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Bu Kategorideki Seçim Dağılımın</h3>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  ${['A', 'B', 'C']
                    .map((k) => {
                      const info = cat.results[k];
                      const pct = Math.round((counts[k] / totalQ) * 100);
                      const isWinner = k === best;
                      return `
                        <div class="p-3 rounded-xl border ${isWinner ? 'border-amber-500 bg-amber-50/50' : 'border-slate-200 bg-slate-50'}">
                          <div class="flex items-center justify-between text-xs font-bold mb-1">
                            <span>${k} (${info.site})</span>
                            <span>${counts[k]}/${totalQ}</span>
                          </div>
                          <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                            <div class="h-full ${isWinner ? 'bg-amber-600' : 'bg-slate-400'}" style="width: ${pct}%"></div>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>

              <div class="p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-200">
                <div class="text-xs font-bold text-amber-800 uppercase tracking-wide mb-1">İBE &amp; KOST Perspektifi</div>
                <p class="text-sm text-slate-800 leading-relaxed">${res.hciNote}</p>
              </div>

              <!-- Sonuca Göre Açılan Site Örnek Görseli -->
              <div class="space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">Eşleşen Site Arayüzü Örnek Görseli</h3>
                  <div class="flex items-center gap-1.5">
                    ${['A', 'B', 'C'].map((k) => {
                      const info = cat.results[k];
                      const active = k === activePreviewKey;
                      return `
                        <button type="button" data-preview-key="${k}" class="preview-switch-btn px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }">
                          ${k}: ${info.site}${k === best ? ' ★' : ''}
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
                <div id="site-mockup-container">
                  ${renderSiteMockup(cat, activePreviewKey)}
                </div>
              </div>

              <!-- Seçimleri Göster -->
              <div class="border border-slate-200 rounded-2xl overflow-hidden">
                <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">Verdiğin ${totalQ} Seçim</h3>
                  <span class="text-xs text-slate-500">A: ${counts.A} • B: ${counts.B} • C: ${counts.C}</span>
                </div>
                <div class="p-4 grid grid-cols-1 md:grid-cols-2 gap-2.5 bg-white">
                  ${choicesHtml}
                </div>
              </div>

              ${res.examples && res.examples.length ? `
              <div>
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">Bu Tasarım Yaklaşımına Uyan Diğer Gerçek Siteler</h3>
                <div class="flex flex-wrap gap-2">
                  ${res.examples.map((ex) => `
                    <a href="${ex.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-amber-400 text-xs sm:text-sm font-semibold text-slate-800 transition shadow-2xs">
                      <span>${ex.name}</span>
                      <span class="text-amber-600">↗</span>
                    </a>
                  `).join('')}
                </div>
              </div>
              ` : ''}

              <div>
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Aynı Alandaki Diğer Gerçek Yaklaşımlar</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${otherKeys
                    .map((k) => {
                      const alt = cat.results[k];
                      return `
                        <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between">
                          <div>
                            <div class="flex items-center justify-between gap-2 mb-1">
                              <span class="font-bold text-slate-900 text-sm">${alt.site} (${k})</span>
                              <span class="text-xs text-slate-500">${alt.badge}</span>
                            </div>
                            <p class="text-xs text-slate-600 leading-relaxed">${alt.summary}</p>
                          </div>
                          <a href="${alt.url}" target="_blank" rel="noopener noreferrer" class="mt-3 text-xs font-semibold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1">
                            Siteyi gör ↗
                          </a>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>

              <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button id="btn-go-summary-from-res" type="button" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium transition">
                  Genel Profilimi Gör
                </button>
                <button id="btn-next-cat" type="button" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition">
                  Sıradaki Kategori: ${CATEGORIES[nextIdx].shortName} →
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      main.querySelectorAll('.preview-switch-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.previewKey = btn.getAttribute('data-preview-key');
          renderResultView(cat);
        });
      });

      document.getElementById('btn-edit-cat').addEventListener('click', () => {
        state.previewKey = null;
        delete state.completedCats[cat.id];
        saveState();
        render();
      });

      document.getElementById('btn-next-cat').addEventListener('click', () => {
        state.previewKey = null;
        state.activeCatIndex = nextIdx;
        saveState();
        render();
      });

      document.getElementById('btn-go-summary-from-res').addEventListener('click', () => {
        state.showSummary = true;
        render();
      });
    }

    function renderSummaryView() {
      const completedIds = Object.keys(state.completedCats);
      let totalA = 0, totalB = 0, totalC = 0;

      const rowsHtml = CATEGORIES.map((cat, idx) => {
        const isDone = !!state.completedCats[cat.id];
        if (!isDone) {
          return `
            <div class="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <span class="text-xl">${cat.icon}</span>
                <div>
                  <div class="font-semibold text-slate-900 text-sm">${cat.name}</div>
                  <div class="text-xs text-slate-500">Henüz tamamlanmadı (${cat.questions.length} soru)</div>
                </div>
              </div>
              <button type="button" data-go-idx="${idx}" class="summary-go-btn px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition">
                Başla →
              </button>
            </div>
          `;
        }
        const { best, counts } = computeResultKey(cat.id);
        totalA += counts.A;
        totalB += counts.B;
        totalC += counts.C;
        const res = cat.results[best];
        return `
          <div class="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="text-xl">${cat.icon}</span>
              <div>
                <div class="font-bold text-slate-900 text-sm">${cat.name} → <span class="text-amber-700">${res.site}</span></div>
                <div class="text-xs text-slate-500">${res.badge} (A:${counts.A} • B:${counts.B} • C:${counts.C})</div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <a href="${res.url}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition">
                Site ↗
              </a>
              <button type="button" data-go-idx="${idx}" class="summary-go-btn px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition">
                Detay
              </button>
            </div>
          </div>
        `;
      }).join('');

      let overallTitle = 'Henüz yeterli veri yok';
      let overallDesc = 'Genel tasarım profilini görmek için en az 1 kategoriyi tamamla.';
      if (completedIds.length > 0) {
        if (totalA >= totalB && totalA >= totalC) {
          overallTitle = 'Görev ve Verimlilik Odaklı Tasarımcı';
          overallDesc = 'Sadelik, hız ve net bilgi mimarisi senin için ön planda. Kullanıcıyı oyalamadan hedefe ulaştırmayı seviyorsun.';
        } else if (totalC > totalA && totalC > totalB) {
          overallTitle = 'Deneyim, Görsellik ve Keşif Odaklı Tasarımcı';
          overallDesc = 'Kullanıcıyı içine çeken görseller, dinamik etkileşimler ve motive edici arayüzlerle güçlü bir deneyim kurmayı hedefliyorsun.';
        } else {
          overallTitle = 'Dengeli ve Analitik İBE Tasarımcısı';
          overallDesc = 'Ne aşırı sade ne aşırı süslü; bağlama ve kullanıcı görevine göre karşılaştırma ile hızı dengeleyen bir yaklaşımın var.';
        }
      }

      const main = document.getElementById('main-view');
      main.innerHTML = `
        <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 animate-fade-slide">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <span class="text-xs font-bold text-amber-700 uppercase tracking-wide">Genel Tasarım Profilin (${completedIds.length}/${CATEGORIES.length})</span>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">${overallTitle}</h2>
              <p class="text-sm text-slate-600 mt-1">${overallDesc}</p>
            </div>
            <button id="btn-back-to-active" type="button" class="shrink-0 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition">
              Etkinliğe Dön
            </button>
          </div>

          <div class="space-y-3">
            ${rowsHtml}
          </div>
        </div>
      `;

      main.querySelectorAll('.summary-go-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.showSummary = false;
          state.activeCatIndex = Number(btn.getAttribute('data-go-idx'));
          saveState();
          render();
        });
      });

      document.getElementById('btn-back-to-active').addEventListener('click', () => {
        state.showSummary = false;
        render();
      });
    }

    function render() {
      renderTabs();
      if (state.showSummary) {
        renderSummaryView();
      } else {
        renderCategoryView();
      }
    }

    const modal = document.getElementById('discussion-modal');
    document.getElementById('btn-discussion').addEventListener('click', () => {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
    const closeModal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    };
    document.getElementById('close-discussion-modal').addEventListener('click', closeModal);
    document.getElementById('btn-close-modal-bottom').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.getElementById('btn-summary').addEventListener('click', () => {
      state.showSummary = true;
      render();
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      state.answers = {};
      state.completedCats = {};
      state.activeCatIndex = 0;
      state.showSummary = false;
      saveState();
      render();
    });

    render();
