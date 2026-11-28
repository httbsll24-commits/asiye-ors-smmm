# FAZ 3 — Vergi takvimi düzeltme raporu

Uygulama ve test tarihi: **19 Kasım 2026**. Rapor kaydının tamamlanması: **28 Kasım 2026**, Europe/Istanbul.

**Durum:** Bu düzeltme tamamlandı; Faz 3 **DEVAM EDİYOR**. Bu belge önceki çalışma kayıtlarını derler; testlerin 28 Kasım'da yeniden çalıştırıldığı iddia edilmez.

## 1. Tamamlanan görevler

- Süresi geçmiş kayıtlar takvimden ve ana sayfa özetinden çıkarıldı. “Süresi geçenleri de göster” seçeneği kaldırıldı; eski `gecmis=1` bağlantıları da geçmiş kayıtları açamaz.
- İstanbul takvim gününe göre bugün bitenler “Son gün”, 1–7 gün kalanlar kum saatiyle “Yaklaşan”, daha ileridekiler “İleri tarih” olarak ayrıldı. Bu eşik arayüz gruplamasıdır; kaynak son tarihlerini değiştirmez.
- Varsayılan görünüm bu ay ile sonraki iki ayı kapsar. İleri bir ay seçilebilir; geçmiş ay bağlantısı açıklamayla güncel görünüme döner.
- Kartlar büyük gün/ay alanı, durum rozeti, dönem, tarih aralığı, başlık, konu/vergi türü ve açıklamayla düzenlendi. Ana sayfada kompakt sürüm kullanıldı. Mobilde tarih alanı üst satıra geçer.

## 2. Oluşturulan ve değiştirilen dosyalar

Yeni: `src/components/tax-calendar/tax-event-card.tsx`, `src/components/tax-calendar/tax-event-card.module.css` ve bu rapor.

Değişen: `src/lib/tax-calendar.ts`, `tests/tax-calendar.test.ts`, `src/app/vergi-takvimi/page.tsx`, `src/app/vergi-takvimi/tax-calendar.module.css`, `src/components/sections/home/information-areas.tsx`, `src/components/sections/home/home.module.css`, `PROJECT_PLAN.md`, `docs/reports/FAZ-03-RAPOR.md`.

Kontrol görselleri `docs/reports/assets/faz-03/calendar-2026-11-19/` altındadır. Derleme kopyası ve hash kayıtları `.cache/` altında tutuldu. Yeni paket, sayfa rotası veya veri gönderim servisi eklenmedi.

## 3. Yapılan geliştirmeler

GİB sağlayıcısının mevcut istek gövdesi korundu. En fazla üç aylık istek paralel yürütülür, örtüşen kayıtlar kimlikle tekilleştirilir ve yalnız istenen son tarih ayları tutulur. Sonuçlar son tarih ve kimliğe göre sıralanır. Bir ay alınamazsa başarılı aylar gösterilir ve eksik ay adı açıklanır; tüm sorgular başarısızsa erişim hatası gösterilir. Başarılı boş sonuç, erişim hatasıyla karıştırılmaz.

Hesaplar UTC gece yarısı takvim günü farkını kullanır; “bugün” İstanbul saat diliminde belirlenir. Sayfa yüklenirken yeniden hesaplanır; arka planda sürekli saat izleme veya bildirim sistemi eklenmedi. Durum yalnız renkle anlatılmaz: metin ve simge birlikte kullanılır. Rozet ve tarih aralığı 14 px, ana açıklama 16 px'dir. Gerçek tarih ve yükümlülük metni üretilmez; GİB kaydı kullanılır.

## 4. Test sonuçları

19 Kasım çalışma kayıtları:

| Kontrol | Sonuç |
| --- | --- |
| TypeScript | `npm.cmd run typecheck -- --incremental false` geçti |
| Lint | `npm.cmd run lint` ve yeni bileşenin hedefli denetimi geçti; sıfır hata/uyarı |
| Testler | **53/53 geçti**, bunların 14'ü takvim testi; önceki toplam 42 idi |
| Tarih sınırları | Dün/bugün/+1/+7/+8, ay/yıl geçişi, artık yıl, İstanbul gün sınırı, geçersiz tarihler ve geçmiş kayıt baypası test edildi |
| Veri birleştirme | Tekilleştirme, ufuk dışı son tarihler, kısmi/tam hata, boş başarı ve pencere sınırları test edildi |
| Production build | Son 61 uygulama/yapılandırma/varlık dosyasının hashleri eşleşen kopyasında build **çıkış 0** ile tamamlandı |
| Gerçek tarayıcı | IAB geliştirme önizlemesi; 320, 375, 768, 1024 ve 1440 px'de sayfa taşması görülmedi |
| Varsayılan liste | Kontrol anında 66 kayıt: 13 yaklaşan, 53 ileri tarih; geçmiş ve yinelenen kayıt 0; son tarihe göre sıralı |
| Filtre | Aralık 2026 + KDV, Aralık son tarihli iki kayıt getirdi |
| Eski URL | `ay=2026-10&gecmis=1`, açıklamayla üç aylık görünüme döndü; geçmiş kayıt 0 |
| Ana sayfa | Üç yaklaşan kayıt, üç kum saati, geçmiş kayıt 0; takvim bağlantısı 44 px; mobil ve masaüstü düzen kontrol edildi |

Bu sayılar kontrol anına aittir; günlük kaynak değiştikçe sonuç sayısı değişir. 19 Kasım varsayılan penceresi Kasım 2026–Ocak 2027, tarih kesimi 19 Kasım'dı. Production sunucusunda ayrıca HTTP veya görsel tarayıcı testi bu düzeltmede çalıştırılmadı.

Kontrol görselleri: [Takvim masaüstü](assets/faz-03/calendar-2026-11-19/calendar-desktop.jpg), [takvim mobil](assets/faz-03/calendar-2026-11-19/calendar-mobile.jpg), [ana sayfa masaüstü](assets/faz-03/calendar-2026-11-19/home-desktop.jpg), [ana sayfa mobil](assets/faz-03/calendar-2026-11-19/home-mobile.jpg). Görseller son rozet çerçevesi ve kart hizalama rötuşundan önceki kontrol görünümüdür; son kaynakların build'i bu rötuşlardan sonra tekrar geçti.

## 5. Sorunlar ve çözümleri

- Aylık sorgular aynı kaydı tekrar getirebildiğinden kimlikle tekilleştirme ve son tarih ayı sınırı eklendi.
- Dar ekranlarda rozet/yazı sıkışmasını önlemek için mobil tarih şeridi ve okunabilir yazı boyutları kullanıldı.
- Yeni kartlar ana sayfadaki duyuru kutusunu gereksiz uzatmasın diye grid başlangıca hizalandı; durum rozetine ince çerçeve ve yuvarlak biçim eklendi.
- İzole kopya ana proje altında olduğu için ek lock dosyası/kök seçimi uyarısı oluştu; asıl proje yapılandırması değiştirilmedi.
- Mevcut Next.js güvenlik uyarısı derleme hatırlatmasında çalışmayı durdurdu; aynı komut tekrarlandığında başarıyla tamamlandı, uyarı sürdü. Güvenlik sürüm yükseltmesi bu düzeltmede uygulanmadı; önceki bakım konusu açık kalır.

## 6. Eksik kalan işler

Bu düzeltmenin kodu ve yerel kontrolleri tamamlandı. Safari, fiziksel telefon, sesli ekran okuyucu ve tarayıcıda azaltılmış hareket/forced-colors emülasyonu çalıştırılmadı. “Son gün” ve eşik sınırları gerçek takvim günü değiştirilmeden birim testlerinde kontrol edildi. Faz 3 içerik kabulü ve genel kapanış açık kalır.

## 7. Devam ve sonraki faz

Yerel adresler: `http://127.0.0.1:3000/` ve `http://127.0.0.1:3000/vergi-takvimi`; yeniden başlatma komutu `npm.cmd run dev`.

Kullanıcı düzeltmeleri mevcut Faz 3 içinde ele alınır. Faz 4 veya sonraki faz başlatılmadı; yayın yapılmadı. Faz kapanışı ve sonraki faz için ayrıca açık kullanıcı onayı gerekir.
