import type { TasarimId } from "../olcum/durum";

export interface Kavram {
  ad: string;
  aciklama: string;
  /** Bu kavramın arayüzdeki bilinçli karşılığı */
  arayuzde: string;
}

export interface KavramSeti {
  ozet: string;
  kavramlar: Kavram[];
  soru: string;
}

export const KAVRAMLAR: Record<TasarimId, KavramSeti> = {
  selale: {
    ozet: "Gereksinimler başta donduruldu. Her düğme çalışıyor, çünkü sistem testi yapıldı. Pürüzler şartnameye uygun olduğu için yerinde duruyor.",
    kavramlar: [
      {
        ad: "Doğrusal geliştirme",
        aciklama: "Gereksinim, tasarım, kodlama, test ve bakım sırayla yapılır. Biten aşamaya dönmek süreçte öngörülmez.",
        arayuzde: "Seç, onayla, listele, ilerle: her ekran bir öncekinin onayını bekler. Vazgeç seni en başa gönderir.",
      },
      {
        ad: "Geç kullanıcı testi",
        aciklama: "Kullanıcı ürünü ilk kez kod bittikten sonra görür. Sorun, düzeltmenin en zor olduğu anda ortaya çıkar.",
        arayuzde: "Adet 0'dan başlar, “Sepeti güncelle” denmeden ilerlenmez, hata iletisi nedenini söylemez. Teslimden önce deneyen bir kullanıcı bunları gösterirdi.",
      },
      {
        ad: "Değişiklik maliyeti",
        aciklama: "Değişiklik ne kadar geç gelirse o kadar çok belge, kod ve test yeniden ele alınır.",
        arayuzde: "Değişiklik talebi yazınca aldığın yanıt: tasarım onaylı, talep yeni bir süreç gerektirir.",
      },
      {
        ad: "İletişim eksikliği",
        aciklama: "Ekip ile kullanıcı belge üzerinden konuşur. Belgedeki dil, kullanıcının dili değildir.",
        arayuzde: "“Gıda Talep İşlemleri”, “Hizmet kalemi”, “Sicil / Ö. No”: hepsi şartnamenin dili.",
      },
      {
        ad: "Kullanıcı ihtiyacının geç anlaşılması",
        aciklama: "Gereksinim bir kez yazılır. Yanlış anlaşılan ihtiyaç, teslim edilen üründe de yanlış kalır.",
        arayuzde: "Bir tabak yemek için hizmet kodu, künye onayı ve üyelik istenir. Sorun bildirimin kaydedilir ama ekranda hiçbir şey değişmez.",
      },
    ],
    soru: "Hangi sorunu, hangi aşamada bir kullanıcıya göstersen önlerdin?",
  },
  spiral: {
    ozet: "Her döngü bir risk sorusuyla başladı. Sipariş akışı, üç değerlendirme kapısından geçerek ilerledi.",
    kavramlar: [
      {
        ad: "Risk odaklı geliştirme",
        aciklama: "Sıradaki işi en büyük risk belirler. Belirsiz olan önce ele alınır.",
        arayuzde: "Beş göstergeli risk paneli her kararından sonra değişti.",
      },
      {
        ad: "Döngüsel süreç",
        aciklama: "Planlama, risk analizi, mühendislik ve müşteri değerlendirmesi her turda yinelenir; ürün her turda büyür.",
        arayuzde: "Sarmaldaki işaretçi dört bölgeden üç kez geçti.",
      },
      {
        ad: "Müşteri değerlendirmesi",
        aciklama: "Her döngünün sonunda müşteri somut bir şeye bakar ve görüş bildirir.",
        arayuzde: "Küçük prototipi denedin ve puanladın; puanın memnuniyet riskini değiştirdi.",
      },
      {
        ad: "Risk analizi",
        aciklama: "Her seçeneğin maliyeti, süreye etkisi ve belirsizliği karardan önce tartılır.",
        arayuzde: "Yeni talep geldiğinde bütçe, hafta ve risk farkını seçmeden önce gördün.",
      },
      {
        ad: "Git / Gitme kararları",
        aciklama: "Döngü sonunda proje ya sürer ya da yeniden değerlendirilir. Durmak da geçerli bir sonuçtur.",
        arayuzde: "Git dediğinde sipariş ilerledi, yeniden değerlendir dediğinde karar masasına döndün.",
      },
    ],
    soru: "Bu kadar değerlendirme hangi projede gerekli, hangisinde fazla yük?",
  },
  cevik: {
    ozet: "İlk sürüm kusursuz değildi. Farkı, söylediğin şeyin hemen ekrana yansıması yarattı.",
    kavramlar: [
      {
        ad: "Kullanıcı odaklı tasarım",
        aciklama: "Kararlar kullanıcının görevine göre verilir. Göreve hizmet etmeyen adım çıkarılır.",
        arayuzde: "Yemekler ilk ekranda. Üyelik iki alan, şifre yok, hata iletisi nasıl düzelteceğini söylüyor.",
      },
      {
        ad: "Sürekli geri bildirim",
        aciklama: "Kullanıcıya proje sonunda değil, her küçük sürümde sorulur.",
        arayuzde: "Geri bildirim düğmesi her ekranda aynı yerde.",
      },
      {
        ad: "Yinelemeli geliştirme",
        aciklama: "Tasarla, test et, dinle, değiştir, yeniden test et. Her tur küçük ve tamamlanmıştır.",
        arayuzde: "Her geri bildirim yeni bir sürüm açtı; öncesini ve sonrasını yan yana gördün.",
      },
      {
        ad: "İşbirliği",
        aciklama: "Kullanıcı süreç boyunca ekibin parçasıdır; kararı birlikte verirler.",
        arayuzde: "Değişikliği tutmak ya da geri almak senin kararındı.",
      },
      {
        ad: "Değişime uyum",
        aciklama: "Plan, öğrenilene göre güncellenir. Değişiklik istisna değil, sürecin parçasıdır.",
        arayuzde: "Yazı boyutu, renk, menü ve sipariş akışı sipariş sırasında bile değişebildi.",
      },
      {
        ad: "Çalışan yazılım",
        aciklama: "İlerlemenin ölçüsü belge değil, kullanılabilen üründür.",
        arayuzde: "Her sürümde sipariş verilebiliyordu; hiçbir değişiklik görevini yarıda kesmedi.",
      },
    ],
    soru: "Her geri bildirim uygulanmalı mı? Çelişen iki istekte nasıl karar verirdin?",
  },
};
