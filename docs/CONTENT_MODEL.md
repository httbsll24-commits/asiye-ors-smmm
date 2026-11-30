# Asiye Örs SMMM — Dosya Tabanlı İçerik Modeli

Tarih: 28.10.2026 · Faz: 0 · Durum: Mimari öneri

Bu belgede belirtilen yollar, alanlar ve doğrulamalar gelecekteki uygulamanın planıdır. Bu fazda uygulama dosyası, veri paketi veya içerik işleme kodu oluşturulmamıştır. Her sonraki faz için [proje planındaki](../PROJECT_PLAN.md) kullanıcı onayı gerekir.

## Güncel duyuru ve sayfa modeli eki — 30 Kasım 2026

Yukarıdaki giriş ve aşağıdaki Faz 0 tabloları tarihsel öneridir. Kullanıcının 30 Kasım talimatıyla, mevcut Faz 3'ün dar revizyonunda GİB ve SGK resmî duyurularının otomatik alınması uygulandı. Bu alan için geçmişte önerilen yalnız `content/announcements/*.md` kaynağının yerine sunucu adaptörü kullanılır. Yeni bir genel faz geçişi veya blog/içerik yönetim sistemi yetkisi çıkarılmaz. Ana sayfa yalnız kısa özetler taşır; ayrıntılar kendi rotalarındadır. Genel mali makale veya duyuru içeriği uydurulmaz.

`src/lib/data/announcements-shared.ts` normalleştirme sözleşmesini tanımlar:

- `Announcement`: `id`, `source` (`gib` veya `sgk`), düz metin `title`, doğrulanmış resmî HTTPS `url`, geçerli `publishedAt`.
- `AnnouncementSourceStatus`: `id`, `label`, resmî liste `url`, `status` (`available`, `stale`, `unavailable`), son deneme `checkedAt`, son başarı `fetchedAt` veya `null`, `itemCount`.
- `AnnouncementFeed`: `items`, `sources`, genel kontrol `checkedAt` ve `refreshAfterSeconds` (`300`).
- Geçersiz/eksik ya da gelecekteki yayın tarihi için bugünün tarihi üretilmez; kayıt elenir. Liste yayın tarihine göre azalan sıralanır ve yinelenen kaynak bağlantıları ayıklanır.

İçerik düz metin olarak sunulur; kaynaktan gelen HTML, JavaScript veya MDX çalıştırılmaz. Hatalı tarih/URL/biçim kayıtları güvenle elenir. Bir kaynağın hatası diğer kaynakta doğrulanan duyuruları kaldırmaz. Hata ve boş liste aynı anlama gelmez; eski veri kullanılabiliyorsa yaşı ve erişim hatası açıkça gösterilir. Son başarılı sunucu belleği veya açık tarayıcı kopyası en çok 24 saat korunur; eski API önbelleği daha yeni görüntülenen kaydın üzerine yazılmaz. Bellek kopyası kalıcı veritabanı veya her sunucu instance'ında ortak geçmiş olarak anlatılmaz.

Sunucu verisi için beş dakikalık önbellek ve hata sonrası 60 saniyelik tekrar aralığı uygulanır. Kaynak istekleri 10 saniye/2 MB ile sınırlıdır; eşzamanlı aynı kaynak isteği birleştirilir. API yanıtı `no-store` kullanır. Açık/görünür sayfa beş dakikada bir, açılışta ve yeniden görünür/odakta olduğunda kontrol eder; otomatik denemeler arasında en az 60 saniye bırakılır. “Yenile” düğmesi manuel kontrol sağlar. Yenileme yalnız duyuru verisini günceller; formu silen tam sayfa yeniden yüklemesi yapılmaz. Kaynak/parser/önbellek ve eski veri testleri geçti; son tekrar kontrolleri ile gerçek beş dakikalık tarayıcı periyodu [30 Kasım raporunda](reports/FAZ-03-ANASAYFA-DUYURU-REVIZYON.md) ayrıca izlenir. Dış kaynağın kesintisi veya geç yayını nedeniyle anlık/kesintisiz güncellik taahhüt edilmez.

İşletme profili, altı hizmetin teyit durumu ve WhatsApp mesaj taslağı akışı bu revizyonla değiştirilmez. Resmî duyuru bağlantıları mesleki kişiselleştirilmiş görüş veya işletmenin ürettiği makale olarak sunulmaz.

## 1. İçerik kaynakları ve sahiplik

| İçerik | Önerilen kaynak | Sorumlu faz | Yayın ilkesi |
| --- | --- | --- | --- |
| İşletme bilgisi | `src/config/business.ts` | 1 | Teyit edilen alanlar merkezi kaynaktan okunur |
| Hizmetler | `src/content/services.ts` | 3 | Kapsamı kullanıcıca doğrulanmış hizmetler yayınlanır |
| SSS | `src/content/faqs.ts` | 2–3 | Onaylı yanıt ve ilgili hizmet ilişkisi |
| Bilgi merkezi / blog | `content/articles/*.md` | 4 | İncelenmiş ve yayın durumuna alınmış Markdown |
| Duyurular | `content/announcements/*.md` | 4 | Kaynak, geçerlilik aralığı ve yayın tarihi |
| Vergi takvimi | `src/content/tax-calendar/*.json` | 4 | Resmî kaynakla kontrol edilmiş dönemsel veri |
| Döviz verisi | `src/lib/data/` üzerinden ayrı veri sağlayıcı | 4 | Kaynağı, kur türü, zamanı ve güncelliği belli veri |
| Yasal metinler | `content/legal/*.md` | 5 | Gerçek veri akışına uygun uzman incelemesi |

Yönetim paneli ve veritabanı planlanmıyor. İşletme sahibi bilgiyi doğrular; içerik editörü dosyayı düzenler; mali içerik mesleki kontrolden, kişisel veri metinleri uygun uzman kontrolünden geçirilir. Rollerin aynı kişide birleşmesi mümkündür; inceleme kaydı korunur.

Markdown ilk tercihtir. MDX yalnızca somut bileşen gereksinimi doğarsa ve güvenilir, depo içinde incelenen içerikle değerlendirilir; kullanıcıdan veya dış kaynaktan gelen MDX çalıştırılmaz. İşleyici ve doğrulama bağımlılığı sürümleri ilgili uygulama fazında seçilir.

## 2. Ortak doğrulama ve yayın metaverisi

| Alan | Tür / örnek | Kural |
| --- | --- | --- |
| `id` | Kalıcı metin kimliği | Başlık değişse de aynı kalır |
| `verification.status` | `userConfirmed`, `officiallyVerified`, `reported`, `pending` | Kaynak türünü ve doğrulama seviyesini ayırır |
| `verification.source` | Kullanıcı mesajı veya tam kaynak URL'si | Bilginin nereden geldiği kaydedilir |
| `verification.confirmedAt` | `2026-10-28` veya bilinmiyorsa boş | Gerçek teyit tarihi; bilinmeyen tarih üretilmez |
| `lastVerifiedAt` | Tarih veya zaman damgası | Son kontrol zamanı; dosya değiştirilince kendiliğinden yenilenmez |
| `reviewedBy` | İnceleme yapan kişi/rol | Bilinmiyorsa doldurulmaz |
| `publishable` | Doğru / yanlış | Kaynak ve içerik denetiminden türetilen sonuç; tek başına editör beyanı yeterli olmaz |
| `status` | `draft`, `inReview`, `published`, `archived` | Güncel listelerde yalnız `published` ve geçerli içerik; tarihsel erişim için açıkça izin verilen arşiv istisnası aşağıda tanımlıdır |

Doğrulama durumu yayın durumundan bağımsızdır. Kaynağı belli olmayan alan `pending` kalır. Bir alanın kullanıcıca doğrulanması Google işletme profilinin veya oda sicilinin bağımsız doğrulandığı anlamına gelmez. Dış kaynaktan bulunan uyuşmazlık sessizce ana bilgiye yazılmaz; incelemeye alınır.

Arşivlenmiş içeriğin doğrudan URL'si ancak `archivePublic` kararı verilmişse tarihsel açıklama ve arşiv etiketiyle açık kalır; güncel kartlara veya yalnız aktif yayınları içeren sitemap'e alınmaz. Diğer arşiv kayıtları halka açık değildir. Gelecek tarihli yayınlar build anındaki `Europe/Istanbul` tarihine göre dışarıda tutulur; zamanlanmış yeniden build kurulmadan otomatik yayın sözü verilmez.

Hizmet iddiaları, telefon/adres, çalışma saatleri ve harita ayrı ayrı doğrulanır. Kaynak alanındaki isim, belge veya iletişim verisi gerekmediği sürece ziyaretçiye veya istemci paketine gönderilmez; kamuya açık profil, yayınlanabilir alanlardan oluşturulur.

## 3. İşletme profili şeması

| Alan | Önerilen değer / yapı | Durum ve yayın koşulu |
| --- | --- | --- |
| `name` | Asiye Örs SMMM | Kullanıcı proje beyanı |
| `legalTitle` | Serbest Muhasebeci Mali Müşavir | Kullanıcı proje beyanı; sicil numarası türetilmez |
| `contactPerson` | Asiye Örs | Kullanıcı proje beyanı |
| `siteUrl` | `https://asiyeorssmm.com.tr` | Proje hedef domaini; alan adı sahipliği/DNS kontrolü ayrı iş |
| `phone.display` | `0530 976 20 90` | Kullanıcı tarafından 28.10.2026 tarihinde doğrulandı |
| `phone.e164` | `+905309762090` | Aynı numaranın biçimsel normalizasyonu; ayrı bir iletişim kanalı değildir |
| `address.display` | Hacıseyitali Mahallesi, 153066. Sokak No:8/6, Seydişehir/Konya | Kullanıcı tarafından 28.10.2026 tarihinde doğrulandı |
| `address.locality` / `address.region` | Seydişehir / Konya | Doğrulanan adresin bileşenleri |
| `address.postalCode` | Boş | Doğrulanmadan eklenmez |
| `geo` / `mapUrl` | Boş | Tam harita konumu/linki teyit bekliyor |
| `email`, `socialLinks`, `openingHours` | Boş | Eksik bilgi; halka açık örnek değer yazılmaz |
| `whatsapp.enabled` | Başlangıçta yanlış | Hattın WhatsApp için kullanılabildiği ayrıca teyit edilir |
| `experience.yearsReported` | 5 | Proje sahibi beyanı; otomatik artış yapılmaz |
| `experience.reportedAt` | Beyanın kayıt tarihi | Gerçek mesleğe başlama tarihi yerine geçmez |
| `serviceAreas.primary` | Seydişehir / Konya | Proje beyanı |
| `serviceAreas.secondary` | Konya; kesin ilçe listesi boş | Gerçek hizmet kapsamı netleşmeden ilçeler eklenmez |
| `logo`, `photos` | Boş | Dosya, kullanım izni ve açıklama teyit edilmeden yayınlanmaz |

Telefon ve adres için önceki briefte bulunan “doğrulama bekliyor” durumu, kullanıcının en son doğrulama talimatıyla güncellenmiştir. Bu güncellemenin kaynağı [işletme profilinde](BUSINESS_PROFILE.md) korunur. Eksik alanların boş olması hata değildir; eksik bilgiyi zorunlu kılan arayüz öğesi yayınlanmaz.

## 4. Hizmet ve SSS modelleri

| Hizmet alanı | Açıklama |
| --- | --- |
| `id`, `slug`, `title` | Kimlik, benzersiz URL parçası, kullanıcıya görünen başlık |
| `summary` | Liste/ana sayfa için kısa ve özgün kapsam |
| `intro`, `scopeItems`, `processSteps` | Hizmetin ne içerdiği, kimlere uygun olduğu, çalışma biçimi |
| `requiredDocuments` | Yalnızca teyit edilmiş genel hazırlık bilgisi; belge yükleme özelliği anlamına gelmez |
| `faqIds`, `relatedServiceIds` | Mevcut kayıtlara referans; kopuk ilişki yayın kontrolünde hata olur |
| `seo.title`, `seo.description` | Sayfaya özel, doğal dilde metaveri |
| `verification`, `status` | Hizmetin işletme tarafından verildiği doğrulanmadan yayınlanmaz |

Planlanan hizmet türleri gereksinimlerden çıkan adaylardır. Muhasebe, vergi danışmanlığı, şirket kuruluşu ve e-fatura gibi hizmetlerin kesin başlık ve kapsamı işletme teyidine bağlıdır. Ücret, sonuç garantisi, müşteri sayısı ve üstünlük iddiası alanları varsayılan modelde bulunmaz.

SSS alanları: `id`, `question`, `answer`, `category`, `serviceIds`, `sortOrder`, `verification`, `lastVerifiedAt`, `status`. Yanıtlar sade metin veya kısıtlı güvenli Markdown olarak işlenir. Güncel mevzuata dayalı yanıt resmî kaynak ve mesleki inceleme içerir. Aynı soru farklı sayfalarda gösterilse de tek kaynaktan yönetilir.

## 5. Blog / bilgi merkezi modeli

| Alan | Kural / örnek biçim |
| --- | --- |
| `id`, `slug`, `title` | Kalıcı kimlik, benzersiz slug, özgün başlık |
| `description`, `category`, `tags` | Kısa özet, kontrollü kategori ve etiketler |
| `publishedAt` | `YYYY-MM-DD`; gerçek yayın tarihi |
| `updatedAt` | Anlamlı içerik değişikliğinin gerçek tarihi; otomatik “bugün” olmaz |
| `authorId`, `reviewedBy` | Doğrulanmış kişi/rol; otomatik uzman unvanı üretilmez |
| `sources` | Resmî kaynak URL'si, başlık, kontrol tarihi |
| `legalEffectiveAt`, `nextReviewAt` | Konuya bağlı geçerlilik ve tekrar inceleme tarihi |
| `coverImage` | İsteğe bağlı yerel dosya, alt metin ve lisans/kaynak kaydı |
| `relatedServiceIds` | Doğrulanmış mevcut hizmetlere bağlantı |
| `status`, `verification` | Yayın akışına tabidir |
| Gövde | Güvenli Markdown; ham HTML başlangıçta kapalı |

Tarih alanları ISO biçimde saklanır, kullanıcıya Türkçe gösterilir. Tarih gerektiren örnek içerikler gerçek yayınmış gibi doldurulmaz. Taslaklar liste, arama, RSS planlanırsa RSS, sitemap ve yapılandırılmış veriye girmez. Gelecek yayın tarihi desteklenirse yayın akışının zamanlanmış yeniden derlemeyi gerçekten sağladığı doğrulanır; statik dosyada tarih yazmak otomatik yayın değildir.

## 6. Duyuru modeli

Blog ortak alanlarına `validFrom`, `expiresAt`, `priority` ve `officialSource` eklenir. Süresi dolan duyuru güncel listeden çıkar; tarihsel değer taşıyorsa “arşiv” ve tarih etiketiyle erişilebilir kalabilir. Süre uzatımı veya yükümlülük değişikliği için kaynak güncellenir, düzeltme notu bırakılır ve ilgili vergi takvimi kaydı yeniden kontrol edilir.

Zamanı geçmiş bir duyuruyu yeni tarih vererek güncelmiş gibi göstermek yayın prosedürüne aykırıdır.

## 7. Vergi takvimi modeli ve güncellik

| Alan | Anlam |
| --- | --- |
| `id`, `period` | Kaydın kimliği ve ilgili yıl/ay veya mali dönem |
| `title`, `taxType` | Resmî kaynağa sadık yükümlülük başlığı ve türü |
| `declarationDueDate`, `paymentDueDate` | Beyan/ödeme tarihleri ayrı; uygulanmayan alan boş |
| `applicability` | Kaynağın belirttiği mükellef veya işlem kapsamı |
| `sourceUrl`, `sourceTitle` | GİB/resmî duyuru gibi birincil kaynak |
| `sourcePublishedAt`, `lastVerifiedAt` | Kaynak yayın zamanı ve gerçek kontrol zamanı |
| `revision`, `supersedesId` | Süre değişikliklerinde sürüm ve önceki kayıt ilişkisi |
| `status`, `reviewedBy` | Yayın ve mesleki kontrol kaydı |

Resmî kaynak içeriği yeniden dağıtım/erişim koşullarıyla birlikte Faz 4'te değerlendirilecektir. İlk sürüm için dosya tabanlı, insan tarafından kontrol edilen veri önerilir. Haricî akış eklenirse takvim modelinden ayrı sağlayıcı kullanılır; doğrudan tarayıcıya bağlı kırılgan bir kopyalama akışı kurulmaz.

Güncel dönem başlamadan önce ve yeni resmî duyuru yayımlandığında kontrol yapılması planlanır. Her yayın öncesi dönem ve kaynak eşleştirilir. Kontrol süresi geçmiş veya kaynağı belirsiz kayıt “güncel” sayılmaz; liste uyarı gösterir ya da ilgili kaydı gizler ve resmî kaynağa yönlendirir. Önceki yıl tarihi yeni yıl için otomatik çoğaltılmaz. Kesin kontrol periyodu ve sorumlu kullanıcı Faz 4'te belirlenmeden otomatik güncellik iddiası kullanılmaz.

## 8. Döviz verisi modeli ve servis davranışı

| Alan | Anlam |
| --- | --- |
| `provider`, `sourceUrl` | Veri sağlayıcının adı ve kaynak bağlantısı |
| `baseCurrency`, `quoteCurrency` | Kurun yönü; örneğin döviz birimi başına TRY |
| `unit` | Kaynağın kullandığı miktar; tüm kurlar 1 birim varsayılmaz |
| `rateType` | Gösterge döviz alış/satış veya efektif gibi açık tür |
| `buy`, `sell` | Pozitif sayısal değer; kaynaktaki yokluk sıfır değerine çevrilmez |
| `effectiveDate`, `publishedAt`, `fetchedAt` | Verinin ait olduğu tarih, kaynak yayın ve alınma zamanı |
| `freshness` | `current`, `lastPublished`, `stale`, `unavailable` gibi durum |

Önerilen araştırma kaynağı TCMB'nin yayımladığı verilerdir; sağlayıcı, erişim şartı, lisans, zaman planı ve servis yöntemi Faz 4 kararıdır. Bu fazda canlı servis seçilmiş veya çalışıyor sayılmaz.

Kaynak iş günlerinde veri yayımlıyorsa hafta sonu bir önceki iş gününün verisi “son yayımlanan” tarihiyle gösterilir; “anlık kur” denmez. Tazelik eşiği kaynağın takvimiyle tanımlanır. Geçici erişim hatasında son başarılı veri açık tarih ve eski veri uyarısıyla gösterilebilir; saklanan veri de yoksa erişilemiyor durumu kullanılır. Sunucu önbelleği ve zaman aşımı gereksinimi mimaride değerlendirilir. Ön yüzde sahte veriyle boşluk doldurulmaz. Kurların işlem fiyatı olmadığı gerektiğinde açıkça belirtilir.

## 9. Dosya, slug, tarih ve ilişki doğrulaması

- Slug küçük Latin harf, rakam ve tek tirelerden oluşur; boşluk, eğik çizgi, `..` veya başta/sonda tire içermez. Türkçe başlık korunur; URL parçası kontrollü dönüştürülür.
- Aynı içerik türünde slug ve kimlik benzersizdir. Ayrılmış sabit rota adlarıyla çakışma kontrol edilir. Slug değişirse eski URL için yönlendirme kaydı planlanır.
- Tarihler gerçekten geçerli ISO tarihlerdir; `updatedAt` yayın tarihinden önce olamaz. Dönem, bitiş ve geçerlilik alanlarının sırası kontrol edilir. Saatli kayıtlarda saat dilimi belirtilir; yerel gösterim `Europe/Istanbul` olur.
- Başlık, özet, kaynak ve yayın için gerekli alanlar boş bırakılamaz. Ham HTML ve tehlikeli URL şemaları reddedilir; dış bağlantılar güvenli işlenir.
- İlişkiler mevcut kimliklere gider; yayınlanan içerik okuyucuyu taslak bir sayfaya yönlendirmez. Görsel varsa gerçek dosya, boyut ve gerekli alt metin kontrol edilir.
- Resmî kaynağın URL alanını doldurmak içerik doğruluğunu tek başına kanıtlamaz; tarih ve kapsam insan tarafından kontrol edilir.
- Doğrulama hatası yayın derlemesini durdurur; işletme hakkında uydurma varsayılan veriyle devam edilmez. Uyarı ve engelleyici hata ayrımı ilgili fazda tanımlanır.

Başlangıç doğrulaması TypeScript tipleri ve küçük içerik kontrolleriyle planlanır. Yeni doğrulama paketi yalnızca yeterli ihtiyaç varsa seçilir; bu fazda bağımlılık yüklenmez.

## 10. Güncelleme prosedürü

1. İlgili kaydın merkezi dosyası bulunur; yeni bilgi kaynağı ve teyit tarihi kaydedilir.
2. Güncelleme `draft` veya `inReview` durumunda hazırlanır. Mevcut yayınla ilişkili süre/URL değişikliği işaretlenir.
3. İşletme iddiaları kullanıcıca, mali içerik yetkili mesleki kişi tarafından, yasal metin gerçek veri akışına göre kontrol edilir.
4. Alan, tarih, bağlantı, görsel ve ilişki doğrulaması yapılır; gerçek sayfada okunabilirlik gözden geçirilir.
5. Yayın yetkisi verilen kayıt `published` durumuna alınır. Statik içerikte yeniden derleme/dağıtım gerekir; dosyanın düzenlenmesi canlı siteyi kendiliğinden değiştirmez.
6. Yayın sonucu, kaynak tarihi ve gerekirse düzeltme notu kaydedilir. Hata durumunda önceki dosya sürümüne geri dönüş yapılır.

Gelecekte sürüm kontrolü kurulursa içerik değişiklikleri inceleme kaydıyla takip edilir; mevcut klasörde Git deposu oluşturulduğu varsayılmaz. Bu prosedür geliştirme fazı onay kuralını kaldırmaz; yeni faz kapsamında uygulama değişikliği ancak o faza açık onay verildiğinde yapılır.

## 11. Faz 0 kontrolü ve sonraki kararlar

Bu belge veri alanlarını ve denetim yaklaşımını tanımlar. Şema kodu, örnek yayın içeriği, takvim veri dosyası, kur sağlayıcısı veya veri işleme paketi oluşturulmadı.

- [ ] İşletmenin sunduğu hizmetlerin kesin listesi ve kapsamı.
- [ ] E-posta, çalışma saatleri, WhatsApp kullanımı ve harita konumu.
- [ ] İçerik inceleme sorumlusu ve güncelleme takvimi.
- [ ] Faz 4'te Markdown işleyici, gerekirse MDX, takvim kaynağı ve kur sağlayıcısı kararı.
- [ ] Faz 5'te iletişim formunun alıcısı, veri saklama süresi ve yasal metinlerin gerçek veri akışı.

Bu açık maddeler, eksik bilginin uydurulması yerine ilgili fazın kabul kriterlerine taşınacaktır.
