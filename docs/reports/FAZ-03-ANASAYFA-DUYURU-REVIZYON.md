# FAZ 3 — ANA SAYFA VE RESMÎ DUYURU REVİZYONU

## 1 Aralık kapanış sonucu

Durum: **TAMAMLANDI — F3-15 KAPANDI; FAZ 3 ONAY BEKLİYOR**.

Kısa ana sayfa, ayrı menü rotaları ve resmî GİB/SGK duyuru akışı tamamlandı. Son otomatik kontrol düzeltmesinde1 Aralık kaynağı82/82 test, ayrı TypeScript, tam lint ve production build geçti; GitHub/Vercel production,15canlı rota/metadata/API ve altı hizmetin güncel genel metinleri doğrulandı.

Gerçek otomatik çevrimde baseline checkedAt `2026-12-01T12:54:14.647Z`; son alımlar GİB `12:53:36.122Z`, SGK `12:53:36.164Z` idi. Manuel yenileme/odak/navigasyon işlemi yapılmadan otomatik checkedAt `12:58:37.351Z`, yeni alımlar GİB `12:58:37.351Z` ve SGK `12:58:37.101Z` oldu. Kaynak alım farkları 301229ms/300937ms; iki kaynak available. SGK filtresi 10 kartla, aynı URL ve görünür belgeyle korundu; konsol hata/uyarı listeleri boş. Bu, tam sayfa yeniden yüklenmeden yeni veri alınmasını gerçek çevrimde doğrular. SaatlerUTC'dir, Türkiye+3.

Son kanıtlar: [browser-results.json](assets/faz-03/closure-2026-12-01/browser-results.json), [live-http-results.json](assets/faz-03/closure-2026-12-01/live-http-results.json), [runtime-review.json](assets/faz-03/closure-2026-12-01/runtime-review.json). Ayrı runtime taramasındaki tek geçici ECONNRESET kaydı ve başarılı takip kontrolleri korunur; tarayıcı konsolunun boşluğu tüm runtime kayıtlarının0 olduğu anlamına gelmez.

Doğrulanan uygulama kaynağı ve kanıt alınan deployment yalnız [yayın raporunda](GITHUB-VERCEL-YAYIN-RAPORU.md), faz kapanışı [Faz 3 son raporunda](FAZ-03-RAPOR.md) tutulur. Sonuç belge commit'i bu uygulama kodunu değiştirmez. K7: özel domain satın alınmadı; Vercel URL'si güncel yayındır, domain satın alma/DNS bağlantısı kapanış ön koşulu değildir. Yeni özellik veya özel alt hizmet vaadi eklenmedi. Faz 4 kullanıcı onayı gelmeden başlatılmaz.
## 30 Kasım uygulama ve ilk yayın kayıtları — arşiv

Aşağıdaki b8b4e6a/ilk deployment ve bekleyen işler ifadeleri kendi30Kasım kayıt anlarını korur. Sonraki379zamanlama düzeltmesi ve1Aralık kapanış kaynakları için güncel yukarıdaki rapor bağlantıları esas alınır. Tarihsel JSON kanıtları yeniden etiketlenmez.


Tarih: **30 Kasım 2026 — Europe/Istanbul**

Kapsam: **Kısa ana sayfa, ayrı bölüm sayfaları ve GİB/SGK duyurularının otomatik güncellenmesi**

Durum: **UYGULANDI — 82 TEST/TİP/LİNT/BUILD VE TARAYICI KONTROLLERİ GEÇTİ; FAZ 3 KAPANMADI**

Kullanıcı ana sayfanın kalabalığını azaltmayı, ayrıntıları kendi sayfalarında açmayı ve duyuruları GİB/SGK resmî kaynaklarından güncel tutmayı istedi. Bu açık talimat [proje planında](../../PROJECT_PLAN.md) **F3-15** olarak mevcut fazın dar kapsamına alındı. Genel Faz 4/Faz 5 geçişi yapılmadı. Önceki testler bu revizyonun kanıtı sayılmaz.

**Son inceleme eki:** API bağlantısı tamamen kesildiğinde 24 saatten eski tarayıcı kopyasının süresiz kalması ve daha eski API hata durumunun gizlenmesi düzeltildi; üç anlamlı görüntüleme testi eklendi. Son kaynakta 82/82 test geçti. Bu son düzeltmenin ardından TypeScript, lint ve production build yeniden çalıştırıldı ve exit 0 verdi.

**Gerçek periyot incelemesi eki:** İlk production çevriminde, ilk isteğin cevabı gelmeden kurulan sabit beş dakikalık aralığın sunucu önbelleğinin beş dakika + alım süresi dolmadan sorgu gönderebildiği görüldü. Zamanlayıcı, kontrol cevabı tamamlandıktan sonra yeni 300 saniyelik aralık başlatan ardışık `setTimeout` biçiminde düzeltildi; görünürlük/odak kontrolleri korundu. Bu küçük ek düzeltmede 82 test tekrar geçti; son lint/build, yeni kaynak SHA/deployment ve gerçek periyot gözlemi henüz tamamlanmadı. Aşağıdaki `b8b4e6a` canlı yayın kanıtları ilk yayımlanan sürüme aittir; bu ek düzeltmenin yayın başarısı sayılmaz.

## 1. Tamamlanan görevler

- Ana sayfa hero, kur şeridi, en çok üç hizmet özeti, tek paragraflık kurumsal özet, en çok üç son duyuru ve iletişim çağrısına indirildi.
- Uzun SSS, süreç, tam takvim ve iletişim formu ana sayfadan çıkarıldı. `/neden-biz`, `/bilgi-merkezi`, `/duyurular` ve `/iletisim` gerçek sayfaları ve menü/CTA hedefleri hazırlandı.
- GİB/SGK kaynak adaptörleri, bağımsız hata durumları, önbellek ve otomatik/manuel veri kontrolü uygulandı. 30 Kasım canlı kaynak kontrolünde GİB 20 + SGK 10 kayıt alındı.
- **82/82 test**, son tekrar dahil TypeScript/lint/production build ve gerçek tarayıcı kontrolleri geçti. Gerçek beş dakikalık periyodun beklenerek gözlenmesi henüz tamamlanmadı; kod/önbellek testleri bu gözlem gibi sunulmaz.
- Mimari/içerik modeli, plan ve rapor güncellendi; önceki belgeler ve doğrulanmış işletme bilgileri korundu.

## 2. Oluşturulan ve değiştirilen dosyalar

| Dosya | İşlem ve amaç |
| --- | --- |
| `src/app/page.tsx` | Kısa ana sayfa akışı |
| `src/app/neden-biz/page.tsx`, `src/app/iletisim/page.tsx`, `src/app/bilgi-merkezi/page.tsx`, `src/app/duyurular/page.tsx` | Dört yeni bölüm sayfası |
| `src/config/navigation.ts` | Gerçek menü ve alt bağlantı hedefleri |
| `src/components/layout/site-header.tsx`, `src/components/content/interior-page.tsx` | Ortak iletişim/CTA hedefleri |
| `src/components/sections/home/home-sections.tsx`, `financial-overview.tsx`, `information-areas.tsx` | Kısa hizmet/kurumsal sunum, panel ve kalan bağlantılar |
| `src/components/sections/home/homepage-summary.module.css` | Responsive kısa ana sayfa stilleri |
| `src/components/announcements/announcements-section.tsx`, `announcements-feed.tsx`, `announcements.module.css` | Sunucu listesi/özeti, istemci filtre/yenileme ve stiller |
| `src/lib/data/announcements.ts`, `announcements-shared.ts`, `announcement-display.ts` | Kaynak adaptörleri, ortak tipler, son başarılı veri koruması |
| `src/app/api/duyurular/route.ts` | Normalize GET yanıtı |
| `tests/announcements.test.ts`, `tests/announcement-display.test.ts` | 12 kaynak/önbellek ve 9 görüntüleme/son veri testi |
| `tests/fixtures/announcements/gib.json`, `sgk.html` | Resmî kaynaklardan dar test örnekleri |
| `docs/reports/assets/faz-03/home-announcements-2026-11-30/production-results.json` | Yerel production HTTP/API kanıtı |
| `PROJECT_PLAN.md`, `README.md`, `docs/SITE_ARCHITECTURE.md`, `docs/CONTENT_MODEL.md`, `docs/reports/FAZ-03-RAPOR.md`, bu rapor | Kapsam, mimari ve gerçek sonuçlar |

Eşzamanlı yayın hazırlığında ayrıca `src/lib/deployment.ts`, `tests/deployment.test.ts` (8 test), `src/app/layout.tsx`, `.env.example`, `package.json`, `package-lock.json` ve Next.js tarafından üretilen `next-env.d.ts` değişti. Gerçek tarayıcı ekranları araç içinde incelendi; diske PNG kaydedildiği iddia edilmez.

## 3. Yapılan geliştirmeler

Ana sayfada üç hizmet kartı ve kısa kurumsal/duyuru özeti vardır. `/neden-biz` mevcut yaklaşım ve süreci; `/iletisim` mevcut profesyonel iletişim bölümü ve WhatsApp taslak formunu; `/bilgi-merkezi` gerçek SSS/takvim/duyuru ve GİB/SGK/TCMB kısayollarını; `/duyurular` resmî akışı sunar. Mevcut kurumsal/hizmet/SSS/takvim sayfaları, mavi/altın tasarımı ve telefon hamburger/masaüstü menü ayrımı korundu.

Resmî kaynaklar:

- **GİB:** [Güncel duyuru arşivi](https://www.gib.gov.tr/duyuru-arsivi/guncel). Kurumun sayfasının kullandığı `https://gib.gov.tr/api/gibportal/duyuru/listPublish?preview=false&page=0&size=20&sortFieldName=startdate&sortType=DESC` adresine `{type: 0, ilkodu: "UNIVERSAL"}` gövdesiyle herkese açık POST yapılır.
- **SGK:** [Resmî duyurular](https://www.sgk.gov.tr/duyuru), GET isteğiyle okunur.

Kaynak istekleri 10 saniye/2 MB ile sınırlıdır. Yalnız doğrulanmış resmî HTTPS bağlantıları ve geçerli yayın tarihi olan düz metin kayıtları sunulur; dış HTML çalıştırılmaz, gelecek/bozuk tarih ve dış alan adı elenir. Kaynak başına **5 dakika** sunucu belleği önbelleği, hata sonrası **60 saniye** tekrar aralığı ve eşzamanlı istek birleştirmesi vardır. `/api/duyurular` yanıtı `no-store, max-age=0` kullanır.

Görünür açık sayfa **5 dakikada bir**, ilk açılışta ve görünürlük/odak dönüşünde kontrol eder; otomatik denemeler arasında en az 60 saniye bırakılır. “Yenile” düğmesi manuel kontrol sağlar. Yalnız duyuru alanı güncellenir; tam sayfa yeniden yüklenmez. `checkedAt` son kontrol, `fetchedAt` son başarılı alım, `publishedAt` resmî yayın tarihidir. `available`, `stale`, `unavailable` kaynak başına ayrıdır. Bir kaynağın hatası diğerini gizlemez. Son başarılı sunucu veya açık tarayıcı kopyası en çok **24 saat** korunur; süresi dolan veri gösterilmez. Eski API kopyası yeni görüntülenen verinin üzerine yazılmaz. Soğuk başlangıçta kalıcı veya instance'lar arasında ortak arşiv varsayılmaz.

Kaynak önbelleği ve veri koruması otomatik testlerle, manuel yenileme gerçek tarayıcıda doğrulandı. Gerçek beş dakikalık periyodun dolması henüz beklenmedi. Dış kaynağın kesintisi veya geç yayını nedeniyle anlık/kesintisiz güncellik taahhüt edilmez.

## 4. Test sonuçları

| Kontrol | Gerçek sonuç — 30 Kasım |
| --- | --- |
| Birim testleri | **82/82 geçti**; son regresyon testi dahil |
| TypeScript | Son kaynakta exit 0 |
| Lint | Son kaynakta exit 0 |
| Production build | Son kaynakta exit 0; Next.js 16.4.6, önceki güvenlik hatırlatması görülmedi |
| Bağımlılık uyumluluğu | `npm ls --depth=0` exit 0; doğrudan sabit sürümler korundu |
| Paket güvenliği | Uyumlu geçişli bağımlılık düzeltmesinden sonra `npm audit --json` ve `npm audit --omit=dev --json`: 0 açık; `--force` kullanılmadı, manifest aynı |
| Gerçek kaynak/API | GİB 20 + SGK 10 gerçek kayıt; iki kaynak `available`, API 200 ve `no-store, max-age=0` |
| HTTP sayfalar | `/`, `/neden-biz`, `/bilgi-merkezi`, `/iletisim`, `/duyurular`, `/hakkimizda`, `/hizmetler`, `/sikca-sorulan-sorular`: 200 ve birer H1 |
| Ana sayfa responsive | 320, 375, 640, 767, 768, 1024, 1280, 1440 px: yatay taşma yok; 768 altı hamburger, 768 ve üstü masaüstü menü |
| Dört yeni sayfa | 320/1440 px: yatay taşma yok; birer main/H1 |
| Ana sayfanın sadeleşmesi | Üç hizmet/üç duyuru; tam iletişim formu, takvim, SSS ve süreç yok |
| Duyuru filtresi/yenileme | GİB filtresi 20, SGK filtresi 10; resmî detay bağlantıları; “Yenile” Enter ile çalıştı, başarı durum bildirimi görüldü |
| Klavye/telefon menüsü | Yenile düğmesinde yaklaşık 1,6 px mavi odak çizgisi; Enter ile açma, Escape ile kapatma/odağı geri verme ve İletişim seçildiğinde `/iletisim`e geçiş/dialog kapanması/form görünmesi geçti |
| Tarayıcı konsolu | İncelenen akışlarda hata/uyarı listesi boş |
| Otomatik kontrol süresi | 300 saniyelik periyot kodda; önbellek/süre mantığı testlerde doğrulandı. Gerçek beş dakika bekleme gözlemi henüz tamamlanmadı |
| GitHub/Vercel | Uygulama `b8b4e6a` uzak main ile eşleşir; production `dpl_H7tR2xqKW2BC8Z6bXKk6y1qjy1fc` READY; canlı sekiz rota/API/metadata doğrulandı |

HTTP/API sonuçları [production-results.json](assets/faz-03/home-announcements-2026-11-30/production-results.json) dosyasında saklandı. Tarayıcı testleri yerel production sunucusunda yapıldı; bu testler yeni Vercel deployment'ı doğrulamış sayılmaz.

## 5. Karşılaşılan sorunlar ve çözümleri

- **Ana sayfada ayrıntı tekrarı:** Uzun bölümler kendi rotalarına ayrıldı, eski bölüm bağlantıları güncellendi.
- **Kaynak hatası ve veri kaybı:** İki kaynak bağımsız işlenir; sınırlı son başarılı kopya, doğru kaynak/deneme zamanları ve görünür hata durumları eklendi. Eski API kopyasının yeni görüntülenen veriyi geriye götürmesi regresyon testiyle engellendi.
- **Güvenlik/uyumluluk:** Next.js ve eşleşen ESLint yapılandırması 16.4.6'ya güncellendi. `npm audit fix --ignore-scripts`, manifest/doğrudan sürümleri değiştirmeden uyumlu geçişli geliştirme bağımlılıklarını düzeltti; son audit'ler 0 açık verdi.
- **Vercel erişimi:** Önceki `hatice3` 403 erişim sorunu çözüldü. Mevcut Git bağlantısı ve eski `3b825ae` production deployment'ı doğrulandı; yeni revizyonun yayını ayrıca tamamlanacak.

## 6. Eksik kalan işler

- Gerçek beş dakikalık otomatik tarayıcı kontrolünü bekleyerek gözlemlemek; yapılmazsa sınırı korumak.
- Yeni uygulamanın GitHub push/uzak SHA ve Vercel production yayını tamamlandı; sonuç belgelerinin son commit'i kaydedilecek.
- [Yayın raporu](GITHUB-VERCEL-YAYIN-RAPORU.md) tamamlandı; Node.js24.x, production READY ve canlı HTTPS/rota/metadata/API doğrulandı. Özel domain bağlantısı yapılmadı.
- F3-03/F3-06 ayrıntılı içerik kabulü ve Faz 3 kapanışını sonuçlandırmak.

## 7. Bir sonraki fazda yapılacaklar

Sonraki genel faz başlatılmadı. Mevcut dar revizyon ve açık Faz 3 işleri tamamlanıp rapor sunulacak; faz sonu geldiğinde kullanıcıdan açık geçiş onayı istenecek. Bu rapor fazı kapatmaz ve geçiş izni oluşturmaz.

## 8. Yerel önizleme ve yayın

Geliştirme için `npm.cmd run dev`, adres `http://127.0.0.1:3000`. Son kaynakların production build'i alındı ve yerel production sunucusu aynı adreste açıldı. WhatsApp akışı taslak açar; yeni e-posta/SMTP veya uygulamaya ait gizli anahtar gerekmez.

Yeni uygulama `b8b4e6af38d4fad4b0a6aab51b29fef6614ed454` commit'i GitHub uzak main ile eşleşir. Vercel production `dpl_H7tR2xqKW2BC8Z6bXKk6y1qjy1fc` READY ve [canlı site](https://asiye-ors-smmm.vercel.app) HTTPS200. Node.js24.x, sekiz rota/doğru canonical/index-follow/tekH1 ve GİB20+SGK10 API yanıtı doğrulandı; [canlı kanıt](assets/faz-03/home-announcements-2026-11-30/live-results.json) kaydedildi. Uygulama kaynağını değiştirmeyen sonuç belgelerinin sonraki commit SHA'sı henüz yazılmaz. Özel domain bağlanmadı. Kullanıcının yayın talimatı tamamlandı; Faz3 kapanmadı.
