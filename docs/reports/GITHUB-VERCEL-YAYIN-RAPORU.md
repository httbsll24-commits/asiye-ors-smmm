# GITHUB VE VERCEL — YAYIN RAPORU

Son güncelleme: **1 Aralık 2026 — Europe/Istanbul**

Kapsam: **Mevcut uygulamanın GitHub'a aktarılması ve Vercel production yayını**

Durum: **PRODUCTION READY — SON DOĞRULAMALAR TAMAM; FAZ 3 ONAY BEKLİYOR**

- **Canlı adres:** [Asiye Örs SMMM](https://asiye-ors-smmm.vercel.app)
- **GitHub:** [httbsll24-commits/asiye-ors-smmm](https://github.com/httbsll24-commits/asiye-ors-smmm), `main`
- **Doğrulanan uygulama kaynağı:** `ee255c8faaa9fccae99e70a6c2c56ea514753281`; uygulama push'u anında GitHub main ile eşleşmesi doğrulandı. Sonraki belge commit'leri bu kod kimliğini değiştirmez.
- **Vercel hedefi/durumu:** `production` / `READY`
- **Kanıt alınan uygulama deployment'ı:** `dpl_FTgbAULBigPzHpF8a7HKyBjEBms7`
- **Proje:** `asiye-ors-smmm` / `prj_ubshyxkkF09krVSTahsQOAXMYEi6`
- **Framework/çalışma zamanı:** Next.js **16.4.6**, Node.js **24.x**
- **Bulut build süresi:** **16,105 saniye**; building `1796129462937` → ready `1796129479042`.

Kullanıcının GitHub/Vercel yayın talimatı [proje planındaki](../../PROJECT_PLAN.md) F3-14 kapsamında tamamlandı. Yeni ana sayfa/resmî duyuru revizyonu aynı uygulama commit'iyle yayımlandı. Bu doğrulanmış yayın sonraki genel faza geçiş değildir. 1 Aralık'ta kullanıcının eksikleri tamamlama talimatıyla genel hizmet metinleri ve son otomatik kontrol doğrulaması ele alındı; son kapanış kaynağında 82/82 test, ayrı TypeScript, tam lint ve production build exit 0 verdi; GitHub main ve yeni production yayını doğrulandı. Gerçek otomatik kontrolün son tarayıcı çevrimi de doğrulandı; Faz 3 **ONAY BEKLİYOR**, sonraki faza geçiş durduruldu.

## 1. Tamamlanan görevler

- Mevcut Git geçmişi ve belgeler korunarak `main`, mevcut GitHub `origin` deposuna aktarıldı; uzak SHA doğrulandı.
- Next.js ve `eslint-config-next` aynı **16.4.6** sürümüne güncellendi. Diğer doğrudan sabit sürümler korundu; uyumlu geçişli geliştirme bağımlılıkları düzeltildi.
- Yayın metadata'sı gerçek Vercel production adresini kullanacak şekilde hazırlandı; önizleme/yerel indeksleme kapalı, production `index, follow`.
- Vercel takım erişimi tamamlandı; mevcut Git bağlantısı/proje yeniden kullanıldı, Node.js ayarı 24.x oldu.
- GitHub push'unun otomatik production deployment'ı `READY` durumuna ulaştı; Git metadata'sı üstteki uygulama commit'ini, `main` dalını ve doğru GitHub deposunu gösteriyor.
- Yeni kapanış yayınında15 HTML rota HTTPS 200, birer H1, doğru canonical/index-follow doğrulandı; altı hizmet sayfasının yeni genel metinleri ve gerçek GİB/SGK API yanıtı kontrol edildi.

## 2. Oluşturulan ve değiştirilen dosyalar

| Dosya | Değişiklik |
| --- | --- |
| `package.json`, `package-lock.json` | Next.js/ESLint güvenlik yaması ve uyumlu geçişli bağımlılık düzeltmeleri |
| `src/lib/deployment.ts`, `tests/deployment.test.ts` | Gerçek yayın origin'i, ortam bazlı robots ve 8 anlamlı test |
| `src/app/layout.tsx`, `src/app/page.tsx`, `.env.example` | Merkezi metadata, ana sayfa canonical ve opsiyonel yayın URL açıklaması |
| `README.md`, `PROJECT_PLAN.md`, bu rapor | Gerçek depo/deployment/sağlık sonuçları |
| [Ana sayfa ve duyuru revizyonu dosyaları](FAZ-03-ANASAYFA-DUYURU-REVIZYON.md) | Ayrı sayfalar, sade ana sayfa, resmî kaynak adaptörleri ve otomatik kontrol |
| `assets/faz-03/home-announcements-2026-11-30/live-results.json` | İlk30 Kasım b8b4e6a yayınının tarihsel HTTP/API kanıtı |
| `assets/faz-03/closure-2026-12-01/live-http-results.json` | Son kapanış kaynağında 15 rota/metadata/API doğrulaması |

Sonuç belgelerini tamamlayan sonraki commit yalnız dokümantasyon içerecektir; uygulama kaynak commit'i üstteki tarihli yayında gösterilir. Henüz oluşmamış belge commit'inin SHA'sı uydurulmaz.

## 3. Yapılan geliştirmeler

GitHub bağlantılı yayın kuruldu; `main` push'ları mevcut Vercel projesinin Git entegrasyonuyla üretim build'ini başlatır. Sunucu gerektiren GİB/SGK ve TCMB akışları korunur; statik export uygulanmadı. WhatsApp formu tarayıcıda mesaj taslağı açar; uygulama için e-posta/SMTP/API sırrı gerekmez.

Doğrulanmış production canonical adresleri `https://asiye-ors-smmm.vercel.app` origin'ini kullanır. İşletme profili K7: Kullanıcı1 Aralık'ta `asiyeorssmm.com.tr` domainini henüz satın almadığını açıkladı. DNS sorguları NXDOMAIN, Vercel domain sorgusu404/misconfigured döndü; bunlar bağımsız tescil/sahiplik doğrulaması değildir. Bugün özel domain satın alma veya DNS değişikliği yapılmadı. Özel domain ancak ileride alınırsa ayrıca değerlendirilecek, bu kapanışın ön koşulu değildir.

## 4. Test ve yayın sonuçları

| Kontrol | Gerçek sonuç |
| --- | --- |
| Birim testleri | **1 Aralık kapanış kaynağında 82/82 geçti** |
| TypeScript / lint / yerel production build | 1 Aralık son kaynakta ayrı komutlarla exit 0; TypeScript12:51UTC kontrolü dahil |
| Kurulu bağımlılıklar | `npm ls --depth=0` exit 0; Next.js/`eslint-config-next`16.4.6 uyumlu |
|30 Kasım güvenlik audit'i | `npm audit --json` ve `npm audit --omit=dev --json`: **0 açık** |
| Uygulama kodunun GitHub push'u | Üstteki kod commit'inin main'e aktarımı doğrulandı; sonraki belge commit'i farklı SHA alabilir, uygulama kodunu değiştirmez |
| Kanıt alınan Vercel production | Üstteki uygulama deployment'ı **READY**; kanıt bu kaynak koduna aittir. Son belge push'u ayrıca deployment üretebilir |
| Bulut build / runtime ayarı | Next.js 16.4.6; 16,105 saniye; Node.js proje ayarı24.x |
| Canlı sayfalar | Yeni kapanış kaynağında 15 HTML rota: herkese açık HTTPS 200, birer H1, doğru canonical/index-follow. Altı hizmet detayında yeni genel metinler doğrulandı |
| Canlı duyuru API | HTTP 200, GİB 20+SGK 10 gerçek kayıt, iki kaynak `available`, `no-store`, kontrol süresi300s |
| Son gerçek tarayıcı kontrolleri | Altı hizmet sayfasında320/1440 px (12 durum) taşma yok, kapsam soruları 3/hazırlık adımı 3/SSS 2–3/bir H1; ana sayfa320/375/768/1440 px üç kart/taşma yok; mobil Enter/Escape ve odağı geri verme geçti |
| Gerçek otomatik kontrol | **Geçti.** Baseline checkedAt12:54:14.647Z, son alımlar GİB12:53:36.122Z/SGK12:53:36.164Z; otomatik checkedAt12:58:37.351Z, yeni alımlar GİB12:58:37.351Z/SGK12:58:37.101Z. Kaynak farkları 301229ms/300937ms; manuel/odak/navigasyon işlemi olmadan SGK filtresi 10 kart/aynı URL/görünür belge korundu; konsol hata/uyarı listeleri boş. Saatler1 AralıkUTC |
| Son deployment çalışma zamanı taraması | 1 Aralık12:41–12:56UTC `error`/`fatal` sorgusunda12:55:46UTC GET`/` için1 adet `TypeError: fetch failed` / `write ECONNRESET` kaydı var. Sağlayıcı URL'si belirtilmedi; hangi dış kaynak olduğu bilinmiyor. Sonrasında15 rota/API 200 ve12:57:42UTC ana sayfa200, kur alanı yükleniyor→mevcut, tarihli bülten ve fallback=false doğrulandı. Runtime hataları0 diye raporlanmaz |
| İlk deployment tarihli sınırlı hata taraması | 30 Kasım07:24–07:34UTC aralığında `error`/`fatal` sorgusu **No logs found**; bu sınırlı zaman aralığı tüm gelecekteki trafiğin hatasızlığı iddiası değildir |

Tarihsel ilk yayın kanıtı: [30 Kasım07:34 b8b4e6a/dplH7t snapshot](assets/faz-03/home-announcements-2026-11-30/live-results.json). Bu JSON sonradan379kaynağının kanıtına dönüştürülmez. 1 Aralık15:38 Türkiye saati canlı site/API kontrolü [durum raporunda](FAZ-03-DURUM-2026-12-01.md) kayıtlıdır. 1 Aralık kapanış yayını için [live-http-results.json](assets/faz-03/closure-2026-12-01/live-http-results.json) güncel15 rota/metadata/API kanıtıdır. Son gerçek otomatik çevrim [browser-results.json](assets/faz-03/closure-2026-12-01/browser-results.json) ile doğrulandı. Runtime gözlemi [runtime-review.json](assets/faz-03/closure-2026-12-01/runtime-review.json) dosyasında korunur. Yeni deployment runtime sorgusundaki tek geçici ağ kaydı ve sonraki başarılı kontroller yukarıdaki tabloda korunur. Gerçek beş dakikalık otomatik kontrol gözlemi yeni revizyon raporunda da kayıtlıdır; manuel yenileme bu gözlem yerine yazılmaz.

## 5. Karşılaşılan sorunlar ve çözümleri

- **Tarihsel yayınlar:** 28Kasım ilk kontrolde uzak depo boştu. 30 Kasım `3b825ae` eski kaynak, ardından ana revizyon `b8b4e6a` / `dpl_H7tR2xqKW2BC8Z6bXKk6y1qjy1fc` (24,896s) yayımlandı. İlk zamanlama düzeltmesi daha sonra3791985kaynağı / dpl_54TcGQZx65DogQGBofbAxhumBfMq (14,053s) ile yayımlandı. 1 Aralık kapanış uygulaması üstteki güncel yayın bloğundadır. Bu ilk yayınlar sonraki kaynakların kanıtı olarak sunulmaz.
- **Tarihsel Vercel403:** `hatice3` takım erişimi başlangıçta403 döndü; bağlantı erişimi tamamlandı, mevcut proje ve Git entegrasyonu yeniden kullanıldı. Aktif erişim engeli kalmadı.
- **Güvenlik hatırlatması:** Önceki Next.js16.4.3 uyarısı16.4.6 yamasıyla giderildi; yeni build başarılı. Uyumlu geçişli paket düzeltmesinden sonra audit'ler0 açık.
- **Geçici çalışma zamanı ağ kaydı:** Son deployment'ta tek GET`/` ECONNRESET/fetch failed kaydı görüldü; sağlayıcı belirsizdir. Ardından site/API ve tarihli kur verisi başarıyla döndü; siteyi kıran kalıcı hata doğrulanmadı. Kodda TCMB/takvim erişim hatası dönüşleri bulundu; bu kayıt hangi kaynağın hata verdiğini belirlemez. “0 runtime hata” iddiası kullanılmaz.
- **Bulut build uyarıları:** npm önbellek dizini ve `unrs-resolver` allowScripts uyarıları çıktı; otomatik script onayı genişletilmedi, build buna rağmen başarıyla tamamlandı.

## 6. Eksik kalan işler

F3-14 mevcut GitHub/Vercel bağlantısı tamamdır. 1 Aralık kapanış kaynağının testleri ve yeni uygulama yayını doğrulandı. Son gerçek periyodik tarayıcı gözlemi tamamlandı; F3-15 kapandı. Runtime sorgusunda tek geçici dış ağ kaydı var; sonraki HTTP/veri kontrolleri başarılı, hata sınırı test tablosunda kayıtlı. F3-03/F3-06/F3-15 tamam; Faz 3 ONAY BEKLİYOR durumunda duruldu. Özel domain satın alınmamıştır; gelecekte isteğe bağlıdır, güncel kapanış eksikliği değildir.

## 7. Bir sonraki fazda yapılacaklar

Sonraki genel faz başlatılmadı. Faz 3 içerik/kapanış işleri ve faz sonu raporu tamamlandı; kullanıcıdan Faz 4 için açık geçiş onayı beklenir. Yayının tamamlanması kendi başına faz geçiş izni değildir.

## 8. Yerel çalıştırma

Proje klasöründe `npm.cmd run dev`; erişim `http://127.0.0.1:3000`. Yerel üretim kontrolü için `npm.cmd run build` ardından `npm.cmd start`. Gerçek canlı site yukarıdaki Vercel adresindedir.
