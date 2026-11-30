# Asiye Örs SMMM

**30 Kasım 2026 revizyonu:** Ana sayfa kısa bir genel bakışa indirildi: hero, kur şeridi, en çok üç hizmet özeti, tek paragraflık kurumsal özet, en çok üç duyuru ve iletişim çağrısı. Ayrıntılar `/neden-biz`, `/bilgi-merkezi`, `/duyurular` ve `/iletisim` gerçek rotalarından açılır; tam form, SSS, süreç ve takvim ana sayfada yinelenmez. GİB/SGK duyuruları resmî kaynaklardan alınır; açık sayfa beş dakikada bir ve görünürlük/odak dönüşünde yeni veriyi kontrol eder. Kaynak hatası/son başarılı veri ayrı gösterilir. 82/82 test, ilk tip/lint/build ve gerçek tarayıcı kontrolleri geçti; son yardımcı düzeltme sonrası tekrar tip/lint/build de geçti. Gerçek beş dakikalık periyot gözlemi henüz tamamlanmadı. Kanıt ve sınırlar [revizyon raporundadır](docs/reports/FAZ-03-ANASAYFA-DUYURU-REVIZYON.md). Faz 3 **DEVAM EDİYOR** kalır.

Seydişehir/Konya için geliştirilen kurumsal web sitesinde **Faz 3 — Kurumsal Sayfalar ve Hizmet Sayfaları** devam ediyor. Kurumsal sayfa, hizmet kataloğu ve SSS ortak veri kaynaklarından hazırlanır. Kullanıcı isteğiyle yapışkan başlık, günlük TCMB gösterge kurları ve GİB kaynaklı vergi takvimi bu faza alındı. **19 Kasım 2026** tarihli görsel revizyon ve WhatsApp mesaj taslağı açan iletişim formu da aynı fazın dar kapsam ekidir. **28 Kasım 2026** isteği hero arka planını sadeleştirir ve telefon görünümünde hamburger menü getirir; 18 Kasım'daki görünür yatay mobil menü tercihi tarihsel kayıt olarak korunur. Genel Faz 4/Faz 5 geçişi yapılmadı.

Genel Muhasebe, Defter Tutma, Beyanname İşlemleri, Vergi Süreçleri, Şirket İşlemleri ve E-Dönüşüm başlıklarının tamamı **18 Kasım 2026 / K4** kullanıcı teyidiyle yayımlanmıştır. Özel alt işlemler ve ayrıntılı taahhütler bu başlık onayından türetilmez. Kur şeridi TCMB'nin tarihli günlük gösterge bültenini alış/satış bilgileriyle sunar; bunlar anlık piyasa fiyatları değildir. Kayar görünüm duraklatılabilir, hover/odakta durur ve azaltılmış hareket tercihinde sabit listeye geçer. Vergi takvimi GİB verilerini kullanır; kaynak erişilemediğinde açıklama ve resmî kaynak bağlantısı gösterilir. Resmî duyuruların yeni uygulaması ve doğrulaması 30 Kasım revizyonunda izlenir. Mali panel genel bilgilendirme sunar. Form, doldurulmuş WhatsApp mesaj taslağı açar; harita entegrasyonu yoktur.

Faz 2'nin tarihsel görünümü [tasarım karşılaştırmasında](docs/reports/FAZ-02-TASARIM-KARSILASTIRMA.md), 19 Kasım teslimi [görsel revizyon raporunda](docs/reports/FAZ-03-GORSEL-REVIZYON.md), hero/menü teslimi [28 Kasım revizyon raporunda](docs/reports/FAZ-03-HERO-MOBIL-MENU-REVIZYON.md) izlenir. 28 Kasım hero/menü kaynaklarında 53/53 test, tip/lint, production build ve gerçek tarayıcı incelemesi geçti. Build ilk iki çalıştırmada mevcut Next.js güvenlik hatırlatmasıyla exit 1, aynı kaynaklardaki üçüncü çalıştırmada exit 0 verdi; o teslimde uyarı sürüyor ve paketler değiştirilmemişti. Ek SSR/HTTP denemeleri tamamlanamadı; JavaScript kapalı geri dönüş kaynakta incelendi. Yayın için hazırlanan güvenlik yaması ve onun yeni testleri aşağıdaki ayrı yayın kaydında izlenir; önceki sonuçlar yama sonrası başarı sayılmaz.

Fazların kapsamı, görev durumu ve kullanıcı onayı [PROJECT_PLAN.md](PROJECT_PLAN.md) üzerinden takip edilir. Faz 0 analiz belgeleri [docs](docs/) altında korunur.

Faz 3 kurumsal/içerik sayfaları: `/hakkimizda`, `/hizmetler` ve `/sikca-sorulan-sorular`. Altı teyitli hizmetin detayları `/hizmetler/[slug]` şablonundan gelir; yalnız açıkça teyit edilmiş, eksiksiz ve yayımlanmış kayıtlar açılır. İleride eklenecek taslak/teyitsiz veya olmayan slug 404 verir. SSS ana sayfayla ortak katalogdan gelir. Tarihli test kapsamları, eşzamanlı değişiklikler ve açık işler [Faz 3 raporunda](docs/reports/FAZ-03-RAPOR.md) kayıtlıdır; faz henüz kapatılmadı.

Kurumsal/içerik HTTP kontrolü, çalışan production sunucusuna karşı `$env:UI_URL = "http://127.0.0.1:3001"` ve `node scripts/check-content.mjs` ile yürütülür. 18 Kasım raporundaki ilk HTTP sonucu izole kurumsal/hizmet/SSS kaynak kopyasına aittir. 19 Kasım'ın görsel, kur şeridi, yayımlanmış hizmet ve WhatsApp akışı için son doğrulama ayrıca kaydedilir. Bu komut açıklaması testin çalıştırıldığı anlamına gelmez; önceki Faz 2 ekran görüntüleri yeni sayfaların kanıtı değildir.

Ortak navigasyon [src/config/navigation.ts](src/config/navigation.ts) içindedir. `enabled` ve `currentHref`, mevcut çalışan rota/bölüm hedeflerini belirler; `futureHref` ve `phase` gelecekteki rota planını kaydeder. Kurumsal, hizmet ve SSS sayfalarıyla vergi takviminin mevcut rotaları kullanılır; yayımlanmamış bilgi/duyuru detayları için kırık bağlantı üretilmez. Planlanan bir rota veya faz numarası kullanıcı geçiş onayı anlamına gelmez.

## GitHub ve Vercel yayın durumu — 28 Kasım 2026

Kullanıcı mevcut sürümün GitHub deposuna aktarılmasını ve Vercel'de canlı yayımlanmasını açıkça istedi. Bu dar yayın yetkisi gerekli Git/push/deploy ve yayın doğrulamasını kapsar; Faz 3'ün içerik kabulü veya Faz 4–7 için genel geçiş onayı değildir. Güncel işlem ve sonuçlar [GitHub–Vercel yayın raporunda](docs/reports/GITHUB-VERCEL-YAYIN-RAPORU.md) izlenir.

Yerel Git deposu `main` dalındadır; `origin`, [httbsll24-commits/asiye-ors-smmm](https://github.com/httbsll24-commits/asiye-ors-smmm) deposuna ayarlıdır. **30 Kasım kontrolünde `origin/main`, `3b825aea31975fa88f537ea9f96dadf7e33af10c` commit'ini gösterir; önceki iki commit artık uzaktadır.** Yeni ana sayfa/duyuru revizyonu, güvenlik yaması ve yayın metadata hazırlığı henüz commit/push edilmedi. 28 Kasım raporundaki boş uzak depo bilgisi o eski kayıt anına aittir. Vercel `hatice3` takım erişimi çözüldü. Mevcut eski `3b825ae` production deployment READY; [mevcut canlı adres](https://asiye-ors-smmm.vercel.app) HTTP 200. Node.js proje ayarı 24.x oldu. Yeni revizyonun push/deployment ve canlı doğrulaması henüz tamamlanmadı; eski production yeni revizyonun yayın başarısı sayılmaz.

Vercel için hedef çalışma zamanı **Node.js 24.x**, uygulama tipi **Next.js**'tir; bu ayarların deployment üzerindeki doğrulaması beklenmektedir. Mevcut WhatsApp taslak akışı için uygulamaya ait e-posta/SMTP/API sırrı gerekmez. GitHub/Vercel hesap bağlantısının yetkilendirilmesi, uygulama ortam sırrından ayrı bir erişim işlemidir. Hedef özel domain `asiyeorssmm.com.tr` kullanıcı beyanıdır; domainin bağlandığı, DNS/HTTPS'in çalıştığı veya üretim canonical/indeksleme ayarlarının doğrulandığı henüz iddia edilmez.

## Çalışma ortamı ve sürümler

Çalışma ortamı **Node.js 24.19.0** ve **npm 11.17.0** kullanır. `package.json`, Node.js 24 ve npm 11 ana sürümlerini gerektirir; paket sürümleri sabitlenmiş, kurulum kaydı `package-lock.json` dosyasına alınmıştır. Faz 2'de yeni bağımlılık kurulmadı.

| Teknoloji | Sürüm | Kullanım |
| --- | --- | --- |
| Next.js | 16.4.6 | App Router; güvenlik yaması kurulu |
| React / React DOM | 19.3.1 | Arayüz |
| TypeScript | 6.0.3 | Sıkı tip kontrolü |
| Tailwind CSS / PostCSS eklentisi | 4.3.3 | Tasarım tokenları ve stil altyapısı |
| PostCSS | 8.5.32 | CSS işleme |
| Lucide React | 1.63.0 | İkonlar |
| ESLint | 9.39.5 | Kod denetimi |
| eslint-config-next | 16.4.6 | Next.js ile eşleşen sabit sürüm |

Yayın hazırlığında Next.js ve `eslint-config-next` **16.4.6** kuruldu. 30 Kasım'da 82/82 test, ilk tip/lint ve production build geçti; önceki Next.js güvenlik hatırlatması yeni build'de görülmedi. Son yardımcı düzeltme sonrası tekrar tip/lint/build de geçti. `npm audit fix --ignore-scripts`, doğrudan sürümleri/manifesti değiştirmeden uyumlu geçişli geliştirme bağımlılıklarını güncelledi. Ardından `npm audit --json` ve `npm audit --omit=dev --json` **0 güvenlik açığı**, `npm ls --depth=0` exit 0 verdi. Önceki tarihli sonuçlar korunur; son revizyonun doğrulama sınırları kendi raporundadır.

TypeScript 7 ile mevcut ESLint araçlarının API uyumsuzluğu ve ESLint 10'un mevcut araçların peer bağımlılıklarıyla uyuşmazlığı nedeniyle uyumlu dallardaki TypeScript 6.0.3 ve ESLint 9.39.5 seçilmiştir. **Bakım notu:** npm, ESLint 9 için destek sonu/deprecated bildirimi göstermektedir. Uyumlu araç zinciri destek sağladığında yükseltme yeniden değerlendirilmeli ve proje kontrolleri çalıştırılmalıdır. Faz 1 son kurulumundaki `npm audit` sonucu **0 güvenlik açığıdır**; bu kayıt ilgili kurulum zamanına aittir.

## Windows PowerShell ile çalıştırma

Proje klasöründe aşağıdaki komutları kullanın. Windows PowerShell yürütme ilkesi `npm.ps1` dosyasını engelleyebildiği için örnekler `npm.cmd` kullanır; yürütme ilkesini değiştirmeniz gerekmez.

```powershell
npm.cmd ci
npm.cmd run dev
```

Geliştirme önizlemesi: **http://127.0.0.1:3000**. Komut çalışırken terminal açık kalır; sunucuyu `Ctrl+C` ile durdurabilirsiniz. Mevcut WhatsApp taslak akışı için e-posta sunucusu, SMTP veya gizli anahtar gerekmez. [.env.example](.env.example) ortam yapılandırması için başvuru dosyasıdır.

| Komut | İşlev |
| --- | --- |
| `npm.cmd ci` | Lock dosyasındaki bağımlılıkları yeniden kurar |
| `npm.cmd run dev` | Yerel geliştirme sunucusunu açar |
| `npm.cmd run typecheck` | TypeScript kontrolünü dosya üretmeden çalıştırır |
| `npm.cmd run lint` | ESLint denetimini sıfır uyarı koşuluyla çalıştırır |
| `npm.cmd test` | Node.js yerleşik test çalıştırıcısıyla testleri çalıştırır |
| `npm.cmd run build` | Üretim build'ini oluşturur |
| `npm.cmd start` | Önceden oluşturulan üretim build'ini yerelde sunar |
| `npm.cmd run check:ui` | Faz 2'nin tarihsel arayüz kontrolünü çalıştırır; yeni revizyonun kabul kontrolü değildir |

Üretim önizlemesi için önce build alın:

```powershell
npm.cmd run build
npm.cmd start
```

Kurumsal içerikler mümkün olduğunda statik üretilir; TCMB/GİB verileri sunucuda alınır. Proje `output: "export"` moduna zorlanmamıştır. WhatsApp formu istemcide taslak bağlantısı oluşturur. Önizlemenin `noindex, nofollow` metadata kaydı korunur; yetkilendirilmiş canlı yayın için gerçek üretim URL'si, canonical ve indeksleme davranışı ayrıca doğrulanacaktır. Bu dar yayın kontrolü genel Faz 6 başlangıcı değildir.

## Arayüz kontrolünü yeniden çalıştırma

**28 Kasım notu:** Aşağıdaki script tarihsel Faz 2 varsayımları içerir; aktif WhatsApp formu ve güncel menü/veri alanları için henüz uyarlanmadı. Yatay mobil menü beklentisi yeni telefon hamburger menüsünün kabul kontrolü değildir. 19 Kasım tarayıcı kontrolleri ve ekran görüntüleri [görsel revizyon raporunda](docs/reports/FAZ-03-GORSEL-REVIZYON.md), yeni doğrulamanın durumu [28 Kasım raporunda](docs/reports/FAZ-03-HERO-MOBIL-MENU-REVIZYON.md) kayıtlıdır. Eski script bu yeni revizyon için çalıştırılmış veya başarılı sayılmış değildir.

Önce bir terminalde `npm.cmd run dev` veya build sonrasında `npm.cmd start` çalışır durumda olmalıdır. İkinci terminalde:

```powershell
npm.cmd run check:ui
```

[scripts/check-home.mjs](scripts/check-home.mjs), kurulu Chrome/Edge yollarını arar. Gerekirse tarayıcı yolunu ve yerel önizleme adresini belirtin:

```powershell
$env:BROWSER_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$env:UI_URL = "http://127.0.0.1:3000"
npm.cmd run check:ui
```

`UI_URL` yalnızca yerel adresleri kabul eder. Bu değişkenler isteğe bağlı kontrol ayarlarıdır; uygulamanın çalışması için gerekli değildir. Script, Node.js 24'ün yerleşik WebSocket ve işlem API'lerini kullanır; ek tarayıcı otomasyonu paketi kurulmaz.

Kontrol; farklı ekran genişliklerini, yapışkan başlığı, yatay menü ve SSS klavye davranışını, bağlantı hedeflerini, telefon/adres tutarlılığını ve tarayıcı hatalarını inceler. Başarılı çalışmanın sonucu `.cache/home-results.json` dosyasına yazılır. [Faz 2 ekran görüntüleri](docs/reports/FAZ-02-RAPOR.md) tarihsel teslimi gösterir. Kapsam masaüstü Chromium ve emülasyon kontrolleridir; gerçek mobil cihaz, Safari ve sesli ekran okuyucu incelemesi ayrıca yürütülür.

3000 portu başka bir yerel süreç tarafından kullanılıyorsa mevcut sürece müdahale etmeden `npm.cmd start -- --port 3001` ile üretim build'i ayrı portta açılabilir; kontrol terminalinde `$env:UI_URL = "http://127.0.0.1:3001"` kullanılır. Önce `npm.cmd run build` gerekir. Eski `scripts/check-ui.mjs` ve bileşen gösterim kaynakları Faz 1'in tarihsel geliştirme araçları olarak korunur; güncel `check:ui` komutu ana sayfa kontrolünü çalıştırır.

28 Kasım revizyonunda hero fotoğrafı ve ona bağlı temsili görsel açıklaması kaldırılır. Hero arka planı beyaz/açık mavi CSS geçişleri ve ince altın tonlu geometriden oluşur; başlık, metinler, düğmeler, yerleşim ve sağ bilgi paneli korunur. Önceki `public/images/regional-landscape-r2.png` dosyası silinmez, hero içinde kullanılmaz. `public/images/office-documents-r2.png` kurumsal bölümde temsili belge görseli olarak, açıklayıcı alternatif metin ve `next/image` lazy loading ile kullanılmaya devam eder. Bu iki varlık proje için imagegen aracıyla üretilmiştir; gerçek Seydişehir fotoğrafı, işletmenin ofisi, müşteri belgesi veya portre kanıtı değildir. Önceki `accounting-composition.svg` de korunur ve ana sayfada kullanılmaz. Üretim istemleri ve kaynak kaydı tarihsel tasarım karşılaştırmasındadır.

Telefon navigasyonu `48rem` altında hamburger düğmesi ve mevcut yerel HTML `dialog` ile sunulur; CSS ve JavaScript eşiği aynıdır. `48rem` ve üzerindeki masaüstü menü davranışı ile mevcut `80rem` masaüstü düzeni korunur. 28 Kasım gerçek tarayıcı kontrollerinde menü açma/kapatma, klavye odağı, ekran eşiği geçişleri ve bağlantılar doğrulandı; 320–1440 px arasındaki sekiz genişlikte taşma görülmedi. JavaScript kapalıyken bağlantılara erişim için geri dönüş görünümü kaynakta incelendi; JavaScript kapalı tarayıcı, gerçek mobil cihaz, Safari ve ekran okuyucu çalıştırması yapılmadı.

## Temel bileşenler

Bileşenler `@/components/ui` üzerinden içe aktarılır. Görsel tokenlar ve ortak durum stilleri [src/app/globals.css](src/app/globals.css) içindedir.

| Bileşen | Temel API | Davranış |
| --- | --- | --- |
| `Button` | `variant="primary\|secondary\|accent"`, `size="sm\|md\|lg"`, `loading`, `loadingText`, `icon` | Varsayılan `type="button"`; yüklenirken devre dışı kalır ve `aria-busy` bildirir. Metin etiketi korunur |
| `Container` | `size="default\|reading"` | Standart veya dar okuma genişliği; yerel `div` özelliklerini kabul eder |
| `SectionHeading` | `level={2\|3\|4}`, `eyebrow`, `description`, `children` | İlgili seviyede semantik başlık üretir |
| `Card` | `as="div\|article"`, `tone="default\|blue\|accent"` | İçeriğin anlamına uygun kapsayıcı ve yüzey tonu |
| `FormField` | `label`, `hint`, `error`, `required`, `as="input\|textarea"` | Etiket, yardım ve hata metinlerini alan kimliğiyle ilişkilendirir; hata durumunda `aria-invalid` ayarlar |

Tablodaki `|` işaretleri alternatif değerleri gösterir; gerçek kullanımda tek değer verilir. Yerel HTML özellikleri ve uygun `ref` ilgili bileşene aktarılabilir. `FormField` bir Client Component'tır; kontrollü alanların olay işleyicileri istemci bileşeninde tanımlanmalıdır. Faz 1 bileşen gösterimindeki alanlar geliştirme örneğidir. Güncel ana sayfa iletişim formu, aşağıdaki WhatsApp taslak akışını kullanır.

## WhatsApp iletişim akışı

Kullanıcının **19 Kasım 2026 / K5** onayı, mevcut işletme telefonuna WhatsApp yönlendirmesini kapsar. Form doğrulamadan sonra doldurulmuş mesaj taslağı açar; mesajı son olarak kullanıcı WhatsApp üzerinden gönderir. Taslağın açılması, mesajın gönderildiği veya işletmeye teslim edildiği anlamına gelmez.

[src/lib/contact/whatsapp.ts](src/lib/contact/whatsapp.ts), `validateWhatsAppContact` ve `buildWhatsAppLink` işlevlerini sunar. Ad soyad 2–80, mesaj 10–1000 Unicode karakteridir. Telefon isteğe bağlıdır ve girilirse 10–15 rakam içermelidir. İşletme türü tanımlı seçeneklerden, konu isteğe bağlı tek satır ve en çok 120 karakterden oluşur. Metinler NFC/trim ile normalize edilir; bilinmeyen/prototip alanları taslağa alınmaz. Bağlantı yalnız geçerli Türkiye E.164 hedefiyle ve kodlanmış tek `text` parametresiyle oluşturulur.

Bu akış e-posta/API gönderimi veya otomatik son mesaj gönderimi yapmaz. Yardımcı işlevler dış istek, hassas veri loglama ya da kalıcı kayıt oluşturmaz. Birim testleri [tests/contact.test.ts](tests/contact.test.ts) içindedir. Kanal kaydı bağımsız WhatsApp hesap doğrulaması değildir; gerçek mesaj gönderilerek test yapılmış sayılmaz.

## Merkezi işletme kaydı ve doğrulama

[src/config/business.ts](src/config/business.ts), işletme bilgilerinin readonly TypeScript kaydıdır. Alanların doğrulama durumları kaynak ve gerçek teyit/beyan tarihiyle saklanır:

- `userConfirmed`: Kullanıcının doğruladığı alan; telefon ve adresin teyit tarihi **2026-10-28**.
- `reported`: Proje sahibi beyanı; bağımsız resmî doğrulama anlamına gelmez.
- `officiallyVerified`: Gelecekte gerçek resmî doğrulama kaydı için desteklenen durum; mevcut işletme alanlarına varsayılan olarak atanmaz.
- `pending`: Eksik veya teyit bekleyen alan; yayınlanabilir değer olarak kullanılamaz.

E-posta, çalışma saatleri, sosyal bağlantılar, harita/koordinat, logo ve işletmeye ait gerçek fotoğraf alanları boş tutulur. Altı hizmet başlığı **2026-11-18 / K4** teyidiyle merkezi listede yer alır; ayrıntılı alt kapsam ayrıca doğrulanır. `whatsapp.enabled`, **2026-11-19 / K5** kullanım onayıyla açıktır. Telefon/adresin **2026-10-28** teyitleri ve hizmetlerin K4 kaydı korunur. İkincil hizmet bölgeleri boştur; büyüme hedefleri gerçek hizmet kapsamından ayrı ve `pending` saklanır. **5 yıl deneyim**, 2026-10-28 tarihli beyan olarak tutulur; otomatik artırılmaz veya kuruluş yılına dönüştürülmez.

[src/lib/content/validation.ts](src/lib/content/validation.ts); telefon biçimi/eşleşmesi, domain/HTTPS URL, adres, deneyim tarihi, doğrulama kaydı, slug ve gerçek takvim tarihlerini denetler. `assertBusinessProfile` kritik veri hatasında işlemi durdurur. `getPublishableValue` ve `isVerificationPublishable`, teyit bekleyen değerlerin sunulmasını engeller. `isContentPublishable`, yayın durumu ve verilen `Europe/Istanbul` takvim tarihiyle gelecek tarihli/taslak içerikleri dışarıda tutar.

Kaynak açıklamaları ve inceleme kayıtları editör/sunucu verisidir. İstemci bileşenlerine tüm `business` nesnesi yerine gereken yayınlanabilir değerler aktarılmalıdır. Kullanıcı beyanının yayınlanabilir olması; oda kaydı, Google İşletme Profili doğrulaması veya domain sahipliği kanıtı değildir.

Testler [tests/business.test.ts](tests/business.test.ts) içindedir. Node.js 24, erasable TypeScript sözdizimini yerleşik olarak çalıştırır; testler `node:test` ve `node:assert/strict` kullanır. TypeScript tip kontrolü ayrıca `npm.cmd run typecheck` ile yapılır; test çalıştırıcısı tip denetiminin yerini almaz.

## Yerel font ve lisans

Inter değişken fontu `next/font/local` ile [public/fonts/InterVariable.woff2](public/fonts/InterVariable.woff2) üzerinden sunulur. Font CDN isteği veya haricî font bağlantısı kullanılmaz. Türkçe karakterler aynı yerel dosyadan karşılanır.

- Resmî kaynak: [Inter deposundaki font dosyası](https://github.com/rsms/inter/blob/master/docs/font-files/InterVariable.woff2).
- İndirme adresi: [resmî deponun raw dosyası](https://raw.githubusercontent.com/rsms/inter/master/docs/font-files/InterVariable.woff2).
- Lisans: **SIL Open Font License 1.1**, yerel kopyası [public/fonts/OFL.txt](public/fonts/OFL.txt).
- Kaydedilen dosyanın SHA-256 değeri: `693B77D4F32EE9B8BFC995589B5FAD5E99ADF2832738661F5402F9978429A8E3`.

Kaynak bağlantısı `master` dalını izlediği için ileride farklı dosya döndürebilir; hash mevcut yerel dosyanın kimliğini kaydeder. Font değiştirilirse kaynak, lisans, hash ve Türkçe karakter kontrolü birlikte güncellenir.

## Katkı ve faz disiplini

1. Önce [AGENTS.md](AGENTS.md) ve [PROJECT_PLAN.md](PROJECT_PLAN.md) okunur; yalnız açıkça onaylanan mevcut fazın görevleri ele alınır. Next.js tarafından üretilen ajan yönergesi, sürüme ait ilgili yerel rehberin `node_modules/next/dist/docs/` içinden okunmasını ister.
2. Değişiklik gerçek ihtiyaca göre yapılır; mevcut analiz belgelerinin üzerine izinsiz yazılmaz. Doğrulanmamış işletme bilgisi veya yeni faz özelliği eklenmez.
3. Değişikliğin etkisine uygun anlamlı testler çalıştırılır; tip kontrolü, lint ve build tamamlanır. Görsel/etkileşim değişikliğinde ilgili arayüz kontrolleri de uygulanır. Geçerli kontroller, yeni bir değişiklik veya bulgu olmadıkça gereksiz yere tekrarlanmaz.
4. Faz sonunda görev durumları plana işlenir ve `docs/reports/FAZ-XX-RAPOR.md` hazırlanır. Raporda tamamlanan görevler, dosyalar, geliştirmeler, testler, sorun/çözümler, eksikler ve sonraki fazın işleri bulunur.
5. Kullanıcıdan açık geçiş onayı istenir ve çalışma durdurulur. Onay beklerken sonraki fazın kodları/dosyaları oluşturulmaz, paketleri yüklenmez. Düzeltme istenirse mevcut fazın düzeltmesi ve güncel raporu önce tamamlanır.

Git deposu başlatılmıştır; `main` dalı, `origin` ve yerel commitler yukarıdaki yayın kaydındadır. Push ve Vercel deployment bu kaydın hazırlandığı anda henüz tamamlanmadı. [.gitignore](.gitignore), bağımlılıkları, build çıktısını, yerel önbelleği ve gizli ortam dosyalarını dışarıda bırakacak şekilde hazırdır. Yerel geliştirme için yukarıdaki `npm.cmd ci` ve `npm.cmd run dev` komutları kullanılır; yayın işleminin tamamlanması yerel önizlemenin ön koşulu değildir.
