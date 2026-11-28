# FAZ 3 — HERO VE MOBİL MENÜ REVİZYON RAPORU

Tarih: **28 Kasım 2026 — Europe/Istanbul**  
Kapsam: **F3-13 — Hero arka planı ve telefon navigasyonu düzeltmesi**  
Durum: **DEVAM EDİYOR — OTOMATİK VE TARAYICI DOĞRULAMASI BEKLENİYOR**

Bu belge mevcut Faz 3 içindeki kullanıcı düzeltmesini izler; faz sonu kabulü veya sonraki faza geçiş onayı değildir. [Proje planındaki](../../PROJECT_PLAN.md) F3-03 ve F3-06 açık kalır. Aşağıdaki eski teslimlere ait test sayıları yeni revizyonun kanıtı olarak kullanılmaz.

## 1. Tamamlanan görevler

- Kullanıcının 28 Kasım hero ve telefon menüsü isteği mevcut Faz 3'e alındı; F3-13 doğrulama tamamlanana kadar açık bırakıldı.
- Hero fotoğrafı ve ona bağlı temsili görsel açıklaması kaldırıldı. Dekoratif arka plan CSS geçişleri ve ince geometrik çizgilerle sadeleştirildi.
- Başlık, açıklama, düğmeler, hero yerleşimi ve sağ bilgi panelinin korunması revizyon sınırı olarak kaydedildi.
- Telefon menüsü için mevcut yerel HTML `dialog` kullanılır; uygulamanın son otomatik ve gerçek tarayıcı incelemesi beklenir.
- 18 Kasım'daki görünür yatay mobil menü tercihi tarihsel olarak korundu. Telefon görünümünde 28 Kasım hamburger kararı geçerlidir; yapışkan başlık isteği sürer.

## 2. Oluşturulan ve değiştirilen dosyalar

| Dosya | Bu revizyondaki kapsam |
| --- | --- |
| [home-sections.tsx](../../src/components/sections/home/home-sections.tsx) | Hero fotoğrafını ve bağlı temsili görsel açıklamasını kaldırma |
| [home.module.css](../../src/components/sections/home/home.module.css) | Beyaz/açık mavi geçişli ve ince geometrili dekoratif arka plan |
| [mobile-navigation.tsx](../../src/components/layout/mobile-navigation.tsx) | Telefon hamburger menüsü ve `48rem` davranış eşiği |
| [layout.module.css](../../src/components/layout/layout.module.css) | Telefon menüsü görünümü; mevcut masaüstü düzenini koruma |
| [PROJECT_PLAN.md](../../PROJECT_PLAN.md) | 28 Kasım kapsamı, tarihsel kararın açıklanması ve açık F3-13 görevi |
| [FAZ-03-RAPOR.md](FAZ-03-RAPOR.md) | Güncel revizyon eki; eski tarihli test kayıtlarının korunması |
| [README.md](../../README.md) | Güncel hero/navigasyon davranışı ve tarihsel kontrol scriptinin sınırı |
| Bu yeni rapor | Yedi başlık altında revizyon ve doğrulama kaydı |

`public/images/regional-landscape-r2.png` korunur; hero içinde kullanılmaz. Kurumsal bölümün `office-documents-r2.png` görseli bu değişikliğin kapsamı dışındadır. Yeni paket, sayfa veya yayın işlemi bu revizyonun kapsamına alınmadı.

## 3. Yapılan geliştirmeler

Hero dekoru beyaz ve açık mavi yüzeyler ile ince altın tonlu geometriden oluşur. Fotoğraf kaldırılırken işletme metni veya yeni bir hizmet/başarı iddiası üretilmez. Başlık, metinler, CTA düğmeleri, ana yerleşim ve bilgi paneli korunur.

Telefon görünümünde `48rem` altında hamburger ve mevcut HTML `dialog` kullanılır. CSS ve JavaScript eşikleri aynı tutulur; `48rem` ve üzerindeki menü davranışı ile mevcut `80rem` masaüstü düzeni korunur. JavaScript kapalıyken bağlantılara erişim sağlayan geri dönüş görünümü korunmalıdır. Açma/kapatma, klavye, odak dönüşü, bağlantıyla gezinme ve eşik değişimindeki davranış gerçek tarayıcıda ayrıca doğrulanacaktır.

## 4. Test sonuçları

| Kontrol | 28 Kasım revizyonu için durum |
| --- | --- |
| Birim testleri | Sonuç bekleniyor; önceki 53/53 sonucu bu revizyon için yeni test sonucu sayılmaz |
| TypeScript kontrolü | Sonuç bekleniyor |
| ESLint | Sonuç bekleniyor |
| Production build | Sonuç bekleniyor |
| Hero öncesi/sonrası gerçek tarayıcı karşılaştırması | Sonuç bekleniyor |
| Telefon menüsü, klavye/odak ve responsive eşikler | Sonuç bekleniyor |
| Kalıcı ekran görüntüleri ve kanıt dosyaları | Doğrulama tamamlanınca gerçek dosyalarla kaydedilecek |

18 Kasım, 19 Kasım görsel revizyonu ve takvim düzeltmesi kendi kaynak/tarih kapsamlarını korur. Eski `npm.cmd run check:ui` scripti tarihsel Faz 2 menü ve arayüz beklentileri içerir; bu yeni revizyonun kabulü olarak kullanılmaz. Bu belge hazırlanırken yeni kontrollerin geçtiği iddia edilmemiştir.

## 5. Karşılaşılan sorunlar ve çözümleri

- **Eski ve yeni mobil menü talebi farklı:** 18 Kasım kararı silinmedi; 28 Kasım kararının telefon görünümünde onun yerini aldığı plan, README ve ana raporda açıkça belirtildi.
- **Eski testlerin yeni değişikliklere aktarılması riski:** Tarihsel sonuçlar korundu, yeni doğrulamalar ayrı ve beklemede gösterildi.
- **Kullanılmayan hero varlığı:** Önceki görsel silinmeden saklandı; güncel hero kullanımından çıkarıldığı belgelendi.
- Önceki raporlardaki Next.js güvenlik bakım notu bu görsel düzeltmeyle giderilmiş sayılmaz; paket değişikliği kapsamı verilmedi.

## 6. Eksik kalan işler

- Son kaynaklarda otomatik kontroller ve production build sonuçlarını kaydetmek.
- Gerçek tarayıcıda hero karşılaştırması, telefon hamburger menüsü, odak ve responsive görünümü inceleyip yalnız tamamlanan kontrolleri kanıtlarıyla raporlamak.
- Son uygulama ve doğrulama kapsamına göre bu rapordaki dosya listesini kesinleştirmek; F3-13'ü ancak kabul kontrolleri tamamlanınca kapatmak.
- F3-03 ayrıntılı hizmet metinlerinin son içerik kabulü ile F3-06 içerik/kaynak ve faz kapanış kontrollerini tamamlamak.

## 7. Bir sonraki fazda yapılacaklar

Önce mevcut Faz 3'teki revizyon ve açık işler tamamlanır; gerekiyorsa kullanıcı düzeltmeleri aynı fazda yapılır. Faz 4/Faz 5 **BEKLEMEDE** kalır. Bu belge sonraki fazın geliştirmesini başlatmaz. Faz 3 gerçekten tamamlandığında güncel faz sonu raporu sunulur ve kullanıcının açık geçiş onayı beklenir.
