# İBE · Hafta 12 — Tasarım Süreci ve Tasarımcılar

Etkileşimli sunum sitesi: 17 slayt, 3 uygulama (kapı, indirme düğmesi, şifre ekranı), isteğe bağlı kamera ile bakış (ısı haritası) analizi, canlı sunum senkronu ve sınıf raporları.

Canlı adres: https://algiyi-tasarlamak-ibe-atolyesi.netlify.app/

## Hızlı başlangıç

| İstek | Yapılacak |
|---|---|
| Sadece sunumu açmak (internetsiz) | `Sunumu-Ac.bat` ya da `site/index.html` dosyasına çift tıklayın |
| Tüm özellikleri yerelde denemek | `Yerel-Sunucu.bat` (Node.js gerekir) → http://localhost:8888 |
| Yayına almak | Aşağıdaki "Yayın" bölümü |

İnternetsiz açılışta slaytlar ve 3 uygulama çalışır. Canlı sunum ve sınıf raporları sunucu fonksiyonu gerektirir (yerel sunucu veya Netlify).

## Klasör yapısı

```
site/                     Yayınlanan sayfalar (her biri tek başına çalışan HTML)
  index.html              Sunum: slaytlar, uygulamalar, bakış takibi, canlı sunum
  sinif.html              Sınıf raporları (sunum ekibi, ekip parolasıyla açılır)
  rapor.html              İndirilen şifreli bakış raporunu açma sayfası
  atolye.html             Atölye sayfası
netlify/functions/
  sinif.mjs               Sunucu fonksiyonu: sınıf raporlarını saklar (Netlify Blobs)
                          ve canlı sunum slayt numarasını tutar
netlify.toml              Yayın ayarları (publish = site, functions = netlify/functions)
kaynak/slaytlar.js        Slayt metinlerinin okunabilir kopyası
```

Harici bağımlılık yoktur: tüm kod, stil, uygulamalar ve yüz/bakış modeli (MediaPipe) HTML dosyalarının içine gömülüdür (index.html ≈ 19 MB). `npm install` gerekmez.

## Yayın (Netlify)

**Git ile (önerilen):** Klasörü bir GitHub deposuna koyun, Netlify'da "Add new project → Import from Git" ile bağlayın. `netlify.toml` ayarları otomatik okunur; her `git push` siteyi günceller.

**Komut satırıyla:**
```
npx netlify-cli deploy --prod
```

Not: Netlify'ın sürükle-bırak yüklemesi fonksiyonları yüklemez; canlı sunum ve sınıf raporları çalışmaz.

## Başka bir projeye entegre etmek

- `site/` içindeki dosyalar statik HTML'dir; herhangi bir sitenin altına (ör. `/hafta12/`) kopyalanabilir.
- Canlı sunum ve sınıf raporları, sayfaların `/.netlify/functions/sinif` adresine istek atmasıyla çalışır. Netlify dışı bir sunucuda bu yolu karşılayan bir uç nokta gerekir (`netlify/functions/sinif.mjs` içindeki istek/yanıt mantığı örnek alınabilir).
- Fonksiyon şu eylemleri destekler: `slide` (GET, canlı slayt durumu), `slide-set` (POST), `submit` (öğrenci raporu), `list` / `read` / `remove` (ekip imzası gerekir).

## Kullanım

- **Sunum ekibi:** Siteyi açın → "Sunum ekibi". Canlı sunum kendiliğinden başlar; öğrencilerin ekranı ekibi izler, öğrenciler geri dönebilir ama ileri geçemez. Bitince "Canlı sunum → Canlı sunumu bitir".
- **Öğrenci:** "Öğrenci" → isterse kameralı bakış takibi, istemezse "Kamerasız devam et".
- **Bakış takibi** yalnızca 3 uygulama slaytında veri toplar; konu slaytlarında kayıt yapılmaz. Görüntü ve ses kaydedilmez, işlem cihazda yapılır.

## Güvenlik ve gizlilik

Öğrenci raporları sunum ekibinin açık anahtarıyla şifrelenir. Raporları açan **ekip anahtarı ve parolası bu pakete dahil değildir**; sunum ekibinde durur. Paketi kendi sınıfınızda kullanacaksanız kendi anahtar çiftinizi oluşturup `site/index.html` ve `netlify/functions/sinif.mjs` içindeki açık anahtarı değiştirmeniz gerekir.
