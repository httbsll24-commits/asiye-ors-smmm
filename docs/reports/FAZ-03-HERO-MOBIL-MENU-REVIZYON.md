# FAZ 3 — HERO VE MOBİL MENÜ REVİZYON RAPORU

Tarih: **28 Kasım 2026 — Europe/Istanbul**  
Kapsam: **F3-13 — Hero arka planı ve telefon navigasyonu düzeltmesi**  
Durum: **F3-13 TAMAMLANDI — FAZ 3 DEVAM EDİYOR**

Bu belge mevcut Faz 3 içindeki kullanıcı düzeltmesini izler; faz sonu kabulü veya sonraki faza geçiş onayı değildir. [Proje planındaki](../../PROJECT_PLAN.md) F3-03 ve F3-06 açık kalır. Aşağıdaki eski teslimlere ait test sayıları yeni revizyonun kanıtı olarak kullanılmaz.

## 1. Tamamlanan görevler

- Kullanıcının 28 Kasım hero ve telefon menüsü isteği mevcut Faz 3'te tamamlandı; F3-13 test, build ve gerçek tarayıcı sonuçlarıyla kapatıldı.
- Hero fotoğrafı ve ona bağlı temsili görsel açıklaması kaldırıldı. Dekoratif arka plan CSS geçişleri ve ince geometrik çizgilerle sadeleştirildi.
- Başlık, açıklama, düğmeler, hero yerleşimi ve sağ bilgi paneli korundu. Masaüstü ölçüleri, bağlantı renkleri ve yazı boyutları değişiklik öncesi kayıtla karşılaştırıldı.
- Telefon menüsü mevcut yerel HTML `dialog` ile sunuldu; açma/kapatma, klavye odağı, bağlantılar, ekran genişliği değişimi ve kısa ekran kaydırması gerçek tarayıcıda doğrulandı.
- 18 Kasım'daki görünür yatay mobil menü tercihi tarihsel olarak korundu. Telefon görünümünde 28 Kasım hamburger kararı geçerlidir; yapışkan başlık isteği sürer.

## 2. Oluşturulan ve değiştirilen dosyalar

| Dosya | Bu revizyondaki kapsam |
| --- | --- |
| [home-sections.tsx](../../src/components/sections/home/home-sections.tsx) | Hero fotoğrafını ve bağlı temsili görsel açıklamasını kaldırma |
| [home.module.css](../../src/components/sections/home/home.module.css) | Beyaz/açık mavi geçişli ve ince geometrili dekoratif arka plan |
| [mobile-navigation.tsx](../../src/components/layout/mobile-navigation.tsx) | Telefon hamburger menüsü ve `48rem` davranış eşiği |
| [layout.module.css](../../src/components/layout/layout.module.css) | Telefon menüsü görünümü; mevcut masaüstü düzenini koruma |
| [PROJECT_PLAN.md](../../PROJECT_PLAN.md) | 28 Kasım kapsamı, tarihsel kararın açıklanması ve F3-13 doğrulama durumu |
| [FAZ-03-RAPOR.md](FAZ-03-RAPOR.md) | Güncel revizyon eki; eski tarihli test kayıtlarının korunması |
| [README.md](../../README.md) | Güncel hero/navigasyon davranışı ve tarihsel kontrol scriptinin sınırı |
| Bu yeni rapor | Yedi başlık altında revizyon ve doğrulama kaydı |

Uygulamada yalnız yukarıdaki **dört kod dosyası** değişti. `package.json`, `package-lock.json`, merkezi işletme kaydı ve mali panel kaynağı değişmedi. Son build için kullanılan **61 dosyalık kaynak kopyası** hash karşılaştırmasında değişiklik göstermedi. `public/images/regional-landscape-r2.png` korunur; hero içinde kullanılmaz. Kurumsal bölümün `office-documents-r2.png` görseli kullanılmaya devam eder. Yeni paket veya sayfa eklenmedi; yayın/deploy yapılmadı.

Kalıcı kanıtlar: [masaüstü görünümü](assets/faz-03/hero-menu-2026-11-28/desktop.jpg), [telefon ana sayfa görünümü](assets/faz-03/hero-menu-2026-11-28/mobile-home.jpg), [açık telefon menüsü](assets/faz-03/hero-menu-2026-11-28/mobile-menu.jpg) ve [tarayıcı ölçüm/etkileşim kaydı](assets/faz-03/hero-menu-2026-11-28/browser-results.json).

## 3. Yapılan geliştirmeler

Hero dekoru beyaz ve açık mavi yüzeyler ile ince altın tonlu geometriden oluşur. Fotoğraf kaldırılırken işletme metni veya yeni bir hizmet/başarı iddiası üretilmez. Başlık, metinler, CTA düğmeleri, ana yerleşim ve bilgi paneli korunur.

Telefon görünümünde `48rem` altında hamburger ve mevcut HTML `dialog` kullanılır. CSS ve JavaScript eşikleri aynı tutulur; `48rem` ve üzerindeki menü davranışı ile mevcut `80rem` masaüstü düzeni korunur. JavaScript kapalıyken bağlantılara erişim sağlayan geri dönüş görünümü kaynakta incelendi; JavaScript'i kapatan ayrı bir tarayıcı çalıştırması yapılmadı.

Menü açılınca odak kapatma düğmesine alınır ve arka sayfanın kaydırması kilitlenir. Tab/Shift+Tab döngüsü menü içinde kalır. Escape, kapatma düğmesi ve arka plana tıklama menüyü kapatır; odak açıcıya döner, sayfa kaydırması serbest kalır. Masaüstüne geçildiğinde açık menü kapanır ve odak görünür masaüstü bağlantısına taşınır; telefon eşiğine geri geçildiğinde görünmez bağlantı yerine açıcıya alınır. Menü bağlantıları gerçek sayfalara ve bölüm hedeflerine gider.

## 4. Test sonuçları

| Kontrol | 28 Kasım revizyonu için durum |
| --- | --- |
| Birim testleri | **28 Kasım'da yeniden çalıştırıldı: 53/53 geçti.** Menü etkileşimleri ayrıca gerçek tarayıcıda sınandı |
| TypeScript kontrolü | **Geçti, exit 0** |
| ESLint | **Tam denetim 0 hata/uyarı; son navigasyon dosyasının hedefli denetimi de 0** |
| Production build | **Aynı 61 dosyalık kaynak kopyasında üçüncü çalıştırma exit 0.** Derleme, TypeScript ve 13 sayfanın üretimi tamamlandı. Önceki iki çalıştırma bu aşamaları tamamlayıp Next.js güvenlik hatırlatmasıyla exit 1 verdi; bilinen uyarı giderilmedi |
| Masaüstü karşılaştırması | **768/1024/1280/1440 px:** Header, navigasyon, marka ve CTA ölçüleri; bağlantı renk/yazı boyutları; hero başlığı ve panel ölçüleri önceki JSON kaydıyla aynı |
| Responsive düzen | **320/375/640/767/768/1024/1280/1440 px:** yatay taşma yok. Telefon açıcı 44×44 px; 768 px ve üzerinde açıcı gizli, masaüstü menüsü görünür |
| Telefon menüsü | **375 px:** 8 bağlantı, her biri 60 px; `aria-expanded=true`, ilk odak kapatma düğmesinde ve arka sayfa kilitli |
| Klavye ve kapatma | Son bağlantıdan Tab ile kapatıcıya, kapatıcıdan Shift+Tab ile son bağlantıya geçiş doğrulandı. Escape/X ve 640 px'te arka plan tıklaması kapattı; açıcı odağı ve sayfa kaydırması geri geldi |
| Eşik geçişleri | 375 px'te açık menüden 768 px'e geçişte kapandı/kilit kalktı/masaüstü bağlantısına odaklandı; 768→767 px geçişinde açıcıya odaklandı |
| Bağlantılar ve bölüm odağı | `/hakkimizda`, sayfalar arası `/#neden-biz` ve aynı sayfada `#bilgi-merkezi` çalıştı. Bilgi Merkezi hedefi odaklandı; hedef üstü yaklaşık 176 px, Header altı yaklaşık 90,8 px: içerik görünür |
| Kısa ekran | **320×568 px:** menü içinde kaydırma çalıştı; 568 px kutuda 679 px içerik, yaklaşık 111 px kaydırma ve son bağlantının görünürlüğü doğrulandı. Arka sayfa kilitli, yatay taşma yok |
| Görsel içerik ve konsol | Hero fotoğrafı **0**, temsili fotoğraf açıklaması yok; kurumsal görsel mevcut, mali panel **10 bağlantı** içeriyor. Konsol kaydı **boş** |
| Kalıcı kanıt | Üç JPG ve `browser-results.json` yukarıdaki klasöre kaydedildi |

Tarayıcı kontrolleri **in-app Chromium geliştirme önizlemesinde**, `http://127.0.0.1:3000/` üzerinde yapıldı. Gerçek mobil cihaz, Safari ve ekran okuyucu sınanmadı. JavaScript kapalı geri dönüş yalnız kaynakta incelendi. Ek SSR/HTTP kontrolünün üç denemesi `EACCES`/`ECONNREFUSED` nedeniyle tamamlanamadı; geliştirme sunucusunun uyarı sonrası durmuş olduğu görüldü. Bu opsiyonel kontrol başarılı sayılmadı; ayrı production HTTP/çalışma zamanı veya JavaScript kapalı tarayıcı başarısı iddia edilmez. SSR/JavaScript kapalı geri dönüş için kaynak incelemesi sınırı korunur; yeni bir SSR sonuç dosyası oluşturulmuş sayılmaz.

18 Kasım, 19 Kasım görsel revizyonu ve takvim düzeltmesi kendi kaynak/tarih kapsamlarını korur. Buradaki **53/53**, 28 Kasım'ın yeni test çalıştırmasıdır. Eski `npm.cmd run check:ui` scripti tarihsel Faz 2 menü ve arayüz beklentileri içerir; bu yeni revizyon için çalıştırılmış veya kabul kanıtı sayılmış değildir.

## 5. Karşılaşılan sorunlar ve çözümleri

- **Eski ve yeni mobil menü talebi farklı:** 18 Kasım kararı silinmedi; 28 Kasım kararının telefon görünümünde onun yerini aldığı plan, README ve ana raporda açıkça belirtildi.
- **Eski testlerin yeni değişikliklere aktarılması riski:** Tarihsel sonuçlar korundu; 28 Kasım'da gerçekten yeniden çalıştırılan testler ve tarayıcı kanıtları ayrı kaydedildi.
- **Ekran genişliği değişiminde görünmez menüde odak kalması riski:** Telefon/masaüstü geçişlerinde dialog, kaydırma kilidi ve görünür odak hedefi birlikte güncellendi; her iki yön gerçek tarayıcıda doğrulandı.
- **Kısa ekranda son bağlantıya erişim:** Kaydırma menü içinde kaldı; 320×568 px'te son bağlantının görünürlüğü doğrulandı.
- **Kullanılmayan hero varlığı:** Önceki görsel silinmeden saklandı; güncel hero kullanımından çıkarıldığı belgelendi.
- **Build güvenlik hatırlatması:** İlk iki çalıştırma derleme/TypeScript/13 sayfa üretimini tamamlayıp mevcut Next.js hatırlatmasıyla exit 1 verdi. Aynı kaynak kopyasındaki üçüncü çalıştırma exit 0 ile bitti. Uyarı devam eder; bu görsel düzeltme güvenlik bakımını çözmüş sayılmaz ve paketler değiştirilmedi.
- **Ek SSR/HTTP erişimi:** `EACCES`/`ECONNREFUSED` ve durmuş geliştirme sunucusu nedeniyle üç deneme tamamlanamadı. Bu sonuçlar mevcut başarılı CUA kontrolleriyle karıştırılmadı; ek HTTP testi başarılı gösterilmedi.
- **Önizlemenin yeniden açılması:** Geliştirme sunucusu yeniden başlatıldı; sonraki salt erişim kontrolünde HTTP 200 alındı. Yeni önizleme sekmesinde güncel ana sayfa başlığı ve fotoğrafsız hero yeniden görüldü, çalışan sekme açık bırakıldı. Bu erişim kontrolü SSR/JavaScript kapalı davranış testi veya production HTTP kabulü değildir.

## 6. Eksik kalan işler

- F3-13 kapsamında uygulama, otomatik test, build ve kayıtlı CUA kontrolleri tamamlandı; bu madde için bekleyen uygulama işi yok.
- Gerçek mobil cihaz/Safari/ekran okuyucu ve JavaScript kapalı tarayıcı çalıştırması bu teslimin test kapsamına alınmadı; yapılmış sayılmaz.
- Opsiyonel ek SSR/HTTP kontrolü tamamlanamadı; kayıtlı sonuç bir production çalışma zamanı kabulü değildir.
- F3-03 ayrıntılı hizmet metinlerinin son içerik kabulü ile F3-06 içerik/kaynak ve faz kapanış kontrollerini tamamlamak.

## 7. Bir sonraki fazda yapılacaklar

Önce mevcut Faz 3'teki revizyon ve açık işler tamamlanır; gerekiyorsa kullanıcı düzeltmeleri aynı fazda yapılır. Faz 4/Faz 5 **BEKLEMEDE** kalır. Bu belge sonraki fazın geliştirmesini başlatmaz. Faz 3 gerçekten tamamlandığında güncel faz sonu raporu sunulur ve kullanıcının açık geçiş onayı beklenir.
