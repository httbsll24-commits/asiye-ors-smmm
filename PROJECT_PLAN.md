# Asiye Örs SMMM — Proje Planı

Son güncelleme: 1 Aralık 2026 (Europe/Istanbul; Faz 3 kapanışı). Mevcut faz: **FAZ 3 — Kurumsal Sayfalar ve Hizmet Sayfaları**, **ONAY BEKLİYOR**. Faz 3 görevleri ve raporu hazır; Faz 4 genel geçiş onayı verilmedi.

**1 Aralık Faz 3 kapanışı:** Kullanıcının yeni özellik eklemeden mevcut eksikleri tamamlama talimatı K6 editoryal yetkisiyle uygulandı. Teyitli altı hizmet başlığının genel metinleri tamamlandı; yeni özel alt hizmet/prosedür teyidi üretilmedi. Son kaynakta82/82 test, ayrı TypeScript, tam lint ve production build geçti; canlı15rota/metadata/API, hizmet içerikleri ve responsive/klavye kontrolleri doğrulandı. Gerçek otomatik kontrol gözleminde kaynak alım zamanları beş dakikadan fazla ilerledi, SGK filtresi ve sayfa durumu korundu. F3-03/F3-06/F3-15 tamamlandı; ayrıntı [Faz 3 son raporundadır](docs/reports/FAZ-03-RAPOR.md). Doğrulanan uygulama kaynağı ve kanıt alınan deployment tek [yayın raporu](docs/reports/GITHUB-VERCEL-YAYIN-RAPORU.md) bloğunda tutulur. K7: özel domain satın alınmamıştır; Vercel adresi güncel yayındır, domain satın alma/DNS bağlantısı bu fazın eksik ön koşulu değildir. Sonraki faz koduna/dosyasına/paketine başlanmaz; kullanıcı Faz 4 onayı beklenir.
**Tarihsel ana sayfa ve resmî duyuru uygulama kaydı — 30 Kasım 2026:** Kullanıcı ana sayfanın yalnız genel bilgi içermesini, ayrıntıların kendi sayfalarında bulunmasını ve duyuruların GİB ile SGK resmî kaynaklarından otomatik güncel tutulmasını istedi. Bu açık istek F3-15 olarak mevcut faza alınmıştır; genel Faz 4/Faz 5 başlangıcı değildir. Ana sayfa hero/kur şeridi, en çok üç hizmet özeti, tek paragraflık kurumsal özet, en çok üç son duyuru ve iletişim çağrısına indirildi. Uzun SSS, süreç, tam takvim ve iletişim formu ana sayfadan çıkarıldı; `/neden-biz`, `/bilgi-merkezi`, `/duyurular` ve `/iletisim` gerçek menü hedefleri oldu. GİB/SGK duyuruları doğrulanmış kaynaklardan alınır; kaynak başına beş dakikalık sunucu önbelleği, açık/görünür sayfada beş dakikalık kontrol ve görünürlük/odak dönüşünde en az 60 saniye aralıklı kontrol uygulanır. Kaynak hatası ve son başarılı veri ayrı gösterilir; son başarılı kopya en çok 24 saat tutulur, sunucu belleği kalıcı/arasında ortak depolama değildir. 30 Kasım'da GİB 20 + SGK 10 gerçek kayıt alındı; 82/82 test, ilk tip/lint ve Next.js 16.4.6 production build geçti. Gerçek tarayıcıda responsive görünüm, ayrı sayfalar, filtre/manuel yenileme ve telefon menüsü doğrulandı. Son yardımcı düzeltme sonrası tekrar tip/lint/build de geçti; gerçek beş dakikalık periyot gözlemi henüz tamamlanmadı. Kanıtlar ve sınırlar [revizyon raporunda](docs/reports/FAZ-03-ANASAYFA-DUYURU-REVIZYON.md) kaydedilir; önceki testler yeni revizyonun kanıtı sayılmaz.

**Dar kapsam GitHub ve Vercel yayın yetkisi — 28 Kasım 2026:** Kullanıcı mevcut sürümün GitHub deposuna aktarılmasını ve Vercel'de canlı yayımlanmasını açıkça istedi. Bu yetki gerekli Git/push/deploy, yayın için güvenlik yaması ve temel yayın doğrulamasını kapsar; yeni bir genel faz geçişi veya Faz 3 içerik kabulü değildir. Yerel Git deposu `main` dalında; `origin` `https://github.com/httbsll24-commits/asiye-ors-smmm.git` olarak ayarlı ve `3b825ae`/`542b496` yerel commitleri var. Bu kayıt anında uzak depo boş, push tamamlanmadı. Next.js ve `eslint-config-next` 16.4.6 yamasının kurulum/son testleri sürüyor. Vercel bağlantısı kuruldu ancak `hatice3` takım erişimi 403; gerekli hesap erişimi ve canlı deployment bekleniyor. Ayrıntılar [yayın raporunda](docs/reports/GITHUB-VERCEL-YAYIN-RAPORU.md) tutulur; doğrulanmamış canlı adres yazılmaz. F3-03/F3-06 açık, Faz 3 **DEVAM EDİYOR** kalır.

**Hero ve telefon menüsü revizyonu — 28 Kasım 2026:** Kullanıcı isteğiyle hero fotoğrafı ve ona bağlı temsili görsel açıklaması kaldırıldı; arka plan beyaz/açık mavi geçiş ve ince altın tonlu geometriden oluşur. Başlık, metinler, düğmeler, yerleşim ve sağ bilgi paneli korundu. Telefon görünümünde hamburger menüye geçilmesi, 18 Kasım'daki görünür yatay mobil menü kararının yerini alır; önceki karar aşağıda tarihsel olarak korunur. Telefon eşiği `48rem` altıdır; `48rem` ve üzerindeki masaüstü menü davranışı, mevcut `80rem` masaüstü düzeni ve yapışkan başlık korunur. Yeni kaynaklarda 53/53 test, tip/lint, production build ve gerçek tarayıcı kontrolleri geçti. Build üçüncü çalıştırmada exit 0 verdi; ilk iki güvenlik hatırlatması kaynaklı exit 1 ve devam eden uyarı raporda korundu. Önceki testler bu revizyonun kanıtı sayılmaz. Ayrıntılar [hero ve mobil menü revizyon raporunda](docs/reports/FAZ-03-HERO-MOBIL-MENU-REVIZYON.md) izlenir. Bu düzeltme mevcut Faz 3 içindedir; faz geçişi değildir.

**Vergi takvimi düzeltmesi — 19 Kasım 2026:** Kullanıcı süresi geçmiş kayıtların kaldırılmasını, yaklaşan ve ileri tarihlerin görünmesini ve paylaştığı görsele uygun tarih sütunu/kum saati rozetli kartları istedi. Bu düzeltme mevcut Faz 3 kapsamındadır. Türkiye takvim günü esas alınır; bugün bitenler “Son gün”, 1–7 gün kalanlar “Yaklaşan”, daha ileridekiler “İleri tarih” olarak sunulur. Rozet eşiği yalnız arayüz gruplamasıdır; GİB son tarihleri değiştirilmez. Varsayılan görünüm bu ay ve sonraki iki ayı kapsar, ay filtresi daha ileri ayları açar. Sonuçlar aynı fazın raporuna kaydedilir.

**Faz 3 görsel ve iletişim kapsam eki — 19 Kasım 2026:** Kullanıcı ana sayfanın görsel revizyonunu, döviz bilgilerinin kayar şerit olarak sunulmasını ve iletişim formunun etkinleştirilmesini istedi; gönderim kanalı için “whatsapa yönlendirsin” yanıtını verdi. Bu dar kapsam mevcut Faz 3'e alınmıştır. Form, doğrulanmış işletme telefonuna doldurulmuş WhatsApp mesaj taslağı açar; son gönderme işlemini kullanıcı yapar. WhatsApp yönlendirmesinin kullanım onayı [işletme profilinde](docs/BUSINESS_PROFILE.md) K5 olarak, 19 Kasım 2026 tarihiyle kayıtlıdır; bağımsız hesap veya mesaj teslimi doğrulaması değildir. Ana sayfa düzeni ve hareketli şerit için yeni birleşik görsel/teknik kontroller revizyon raporuna kaydedildi; eski testler bu revizyonun kanıtı olarak kullanılmadı. Bu istek genel Faz 4/Faz 5 başlangıcı, e-posta/API gönderimi veya harita entegrasyonu yetkisi vermez.

**Hizmet başlıkları teyidi — 18 Kasım 2026:** Kullanıcı Genel Muhasebe, Defter Tutma, Beyanname İşlemleri, Vergi Süreçleri, Şirket İşlemleri ve E-Dönüşüm başlıklarının tamamını teyit etti. K4 kaydı ve merkezi hizmet kimlikleri korunur; altı hizmet kaydı artık yayımlanmış durumdadır. Özel alt işlemler ve işletmeye özgü ayrıntılı kapsam/prosedürler bu başlık teyidinden türetilmez.

**Faz 3 kapsam eklemesi — 18 Kasım 2026 (tarihsel karar):** Kullanıcı, mevcut menünün yapışkan olmasını ve mobilde hamburger yerine masaüstündeki bağlantıların görünür kalmasını; günlük TCMB gösterge kurlarını ve GİB kaynaklı güncel vergi takvimini istedi. Mobil menü tercihi 28 Kasım'da telefon görünümü için hamburger olarak güncellendi; bu kayıt ilk talebi korur. Bu belirli işler Faz 3 kapsamına alınmıştır; diğer Faz 4 işleri ve sonraki fazlara geçiş için genel onay verilmemiştir. TCMB verileri anlık piyasa fiyatı değil, tarihli günlük gösterge kurlarıdır. Kaynaklara erişilememe veya veri doğrulamasının başarısız olması açıkça gösterilir; değer ve tarih uydurulmaz.

**Faz 3 başlangıç onayı — 18 Kasım 2026:** Kullanıcı “Faz 3’e geçmeni onaylıyorum. Önce proje planını ve Faz 2 raporunu incele, ardından Faz 3’teki görevlerle devam et.” dedi. Plan ve Faz 2 raporu (10 Kasım tarihli sınırlı rota düzeltmesi dahil) incelendi. Faz 2 kabul edildi; yalnız kurumsal/hizmet/SSS sayfaları, ilgili içerik doğrulaması ve testler yetkilendirildi. Bu geçiş onayı, henüz teyit edilmemiş hizmet listesini veya kapsamını doğrulamaz. Hizmet teyidi kullanıcıya soruldu; yanıt gelmeden hizmetler taslak/pending kalır. Telefon ve adres teyitleri korunur. Faz 4–7 geliştirmesi başlatılmaz.

**Onaylı görsele bağlı R2 — 29 Ekim 2026:** Kullanıcı mevcut tasarımın yerine onaylı kompozisyonun yüksek sadakatle uygulanmasını istedi. İlk belirtilen yerel dosya bulunamamıştı; kullanıcı daha sonra referansı doğrudan sohbet görseli olarak sağladı ve görsel incelendi. Kaynak sohbet görselidir; yerelde orijinal PNG bulunduğu iddia edilmez. İki seviyeli Header, sol metin/sağ koyu mavi bilgi paneli, kur şeridi, dört hızlı kart, güvenli boş takvim/duyuru kutuları, koşullu altı hizmet kartı, yatay kurumsal bölüm, dört neden/dört adım, koyu CTA, iki sütun SSS ve iletişim/Footer sırası uygulandı. İki özgün temsili fotoğraf üretildi. Son R2 build'i ve production tarayıcı kontrolleri geçti; yeni ekran görüntüleri ve [tasarım karşılaştırması](docs/reports/FAZ-02-TASARIM-KARSILASTIRMA.md) hazır. Birebir piksel eşitliği iddia edilmez; içerik ve entegrasyon farkları raporlandı. Çalışma bu fazın onay kapısında durur.

**Faz 2 revizyon kaydı — 29 Ekim 2026:** Kullanıcının ayrıntılı Faz 2 eki; ortak/geleceğe hazır navigasyon, merkezi işletme metinleri, yerel H1 ve iletişim CTA'sı, ayrı Neden Biz alanı ve rapora eklenen kalıcı ekran görüntüleri açısından uygulandı. Revizyon için tip/lint/build, 13 test ve production tarayıcı kontrolleri yeniden yapıldı. Bu metin Faz 3'e geçiş onayı değildir.

**Faz 2 başlangıç onayı — 28 Ekim 2026:** Kullanıcı, Faz 1 sonundaki açık geçiş sorusuna “evet geçelim” yanıtını verdi. Faz 1 kabul edildi; yalnız Header, Footer ve ana sayfa kapsamı yetkilendirildi. Doğrulanmamış hizmet kapsamları ayrıca teyit edilir; kurumsal/hizmet detay sayfaları, blog, duyuru, dinamik veriler ve iletişim formu sonraki fazlarda kalır.

**Onay kaydı — 28 Ekim 2026:** Kullanıcının “FAZ 1 BAŞLANGIÇ ONAYI” mesajı Faz 0'ı ve mavi + altın tasarım yönünü kabul etti; yalnız Faz 1 kurulumu, temel bileşenler, işletme yapılandırması ve testler yetkilendirildi. Faz 0 belgeleri korunur. Yerel geliştirme önizlemesi için minimal bileşen gösterimi serbest; gerçek ana sayfa, Header, Footer ve hizmet içerikleri Faz 2'ye kadar geliştirilmez.

## Proje yönetimi — zorunlu ve bütün fazlarda geçerli kurallar

Bu kurallar kullanıcının açık talimatıdır ve projenin sonuna kadar geçerlidir:

1. Her faz tamamlandığında **FAZ SONU RAPORU** hazırlanır.
2. Raporda tamamlanan görevler, oluşturulan ve değiştirilen dosyalar, yapılan geliştirmeler, test sonuçları, karşılaşılan sorunlar ve çözümleri, eksik kalan işler ve bir sonraki fazda yapılacaklar yer alır.
3. Her faz sonunda bu dosyadaki görevlerin durumları ve tamamlanma kontrol listeleri güncellenir.
4. Raporlar `docs/reports/FAZ-XX-RAPOR.md` biçiminde kaydedilir. Faz numarası iki hanelidir; ilk rapor `docs/reports/FAZ-00-RAPOR.md` olur.
5. **Kullanıcı açıkça onay vermeden kesinlikle sonraki faza geçilmez.** Raporun hazırlanması veya görevlerin tamamlanması tek başına geçiş onayı değildir.
6. Kullanıcı düzeltme isterse önce mevcut fazdaki düzeltmeler tamamlanır, plan ve aynı fazın raporu güncellenerek yeniden sunulur.
7. Onay beklerken yeni fazın kodları yazılmaz, dosyaları oluşturulmaz veya paketleri yüklenmez. Bu belgede gelecekteki teslimatların adlarının yazılması uygulama yetkisi vermez.
8. Her faz sonunda çalışma durdurulur ve şu soru sorulur: **"Faz X tamamlandı. Rapor hazırlandı. Bir sonraki faza geçmemi onaylıyor musunuz?"** X yerine tamamlanan fazın numarası yazılır.

Onay kaydı bu dosyaya kullanıcının mesajındaki kapsam ve tarih ile işlenir; verilmemiş onay varmış gibi kaydedilmez. Düzeltme talebi, sessizlik veya yalnızca bir durum sorusu sonraki fazın onayı sayılmaz. Sonraki faza ait bir konu mevcut fazda yalnızca karar, risk veya plan olarak belgelenebilir.

### Durumların kullanımı

- **BEKLEMEDE:** Faz/görev başlamadı; gerekli önceki onaylar bulunmuyor.
- **DEVAM EDİYOR:** Yalnızca yetkilendirilmiş mevcut fazda çalışma yapılıyor.
- **ONAY BEKLİYOR:** Faz teslimatları ve raporu hazır; sonraki faza geçiş durduruldu.
- **TAMAMLANDI:** Görev teslim edildi veya faz kullanıcı tarafından kabul edildi. Tamamlanan görevler `[x]` ile gösterilir. Fazın görevleri tamamlanmış olsa da kullanıcı kabulü yoksa faz durumu ONAY BEKLİYOR kalır.

## Hedef, kapsam ve kaynaklar

Seydişehir/Konya'da hizmet veren Asiye Örs SMMM için özgün, hızlı, mobil uyumlu, erişilebilir ve yerel SEO odaklı kurumsal web sitesi planlanır. Öncelik işletmeyi tanıtmak, gerçek hizmetlerini açıklamak ve telefon, WhatsApp ve form yoluyla iletişim sağlamaktır. WhatsApp mesaj taslağı yönlendirmesi 19 Kasım 2026 tarihli kullanıcı kullanım onayına dayanır; diğer teyitsiz iletişim alanları gizli kalır.

Ana gereksinim kaynağı kullanıcının eklediği **ASİYE ÖRS SMMM — FAZ 0: PROJE ANALİZİ VE PLANLAMA** metnidir. Son kullanıcı talimatı telefon ve adresin kullanıcı tarafından doğrulandığını belirtir; ekteki eski "onay bekliyor" durumu bu iki alan için geçersizdir. Ayrıntılı kayıt: [işletme profili](docs/BUSINESS_PROFILE.md).

Çalışma klasörü başlangıçta boştu. Git deposu ve uygulama dosyaları bulunmadı. Mevcut dosya silinmedi veya üzerine yazılmadı. Git kurulumu/depo başlatma Faz 0 kapsamında yapılmadı.

Yönetim paneli ve içerik veritabanı istenmiyor. Merkezi TypeScript verileri ve Markdown içerikler önerilir; MDX yalnızca gerekçeli ihtiyaçta değerlendirilir. Next.js App Router, React, TypeScript, Tailwind CSS ve Lucide React önerilen temeldir. Sürüm numaraları Faz 1'de resmî kaynaklardan uyumluluk kontrolüyle seçilir; Faz 0'da paket kurulmaz. Google Stitch kullanılmaz.

Referans site yalnızca herkese açık ve salt okunur incelenir. Kod, metin, kişi/firma bilgileri, logo ve görseller kopyalanmaz. İncelenemeyen alanlar açıkça belirtilir. Gerçek dışı yorum, unvan, sertifika, başarı, müşteri sayısı ve hizmet bölgesi üretilmez.

## Belge dizini

| Belge | Amaç |
| --- | --- |
| [REFERENCE_ANALYSIS](docs/REFERENCE_ANALYSIS.md) | Referans bölüm/sayfa envanteri, erişim sınırları ve iyileştirmeler |
| [BUSINESS_PROFILE](docs/BUSINESS_PROFILE.md) | Kaynaklı işletme bilgileri, doğrulama durumları ve eksikler |
| [SEO_STRATEGY](docs/SEO_STRATEGY.md) | Seydişehir öncelikli içerik, yerel ve teknik SEO |
| [DESIGN_SYSTEM](docs/DESIGN_SYSTEM.md) | Onaya sunulan görsel sistem, bileşen ve erişilebilirlik önerileri |
| [SITE_ARCHITECTURE](docs/SITE_ARCHITECTURE.md) | Rotalar, dosya organizasyonu, bileşen ve çalışma modeli |
| [CONTENT_MODEL](docs/CONTENT_MODEL.md) | Dosya tabanlı içerik şemaları, doğrulama ve güncelleme |
| [FAZ-00-RAPOR](docs/reports/FAZ-00-RAPOR.md) | Faz 0 teslim, kontrol sonuçları, sınırlamalar ve onay kapısı |
| [FAZ-01-RAPOR](docs/reports/FAZ-01-RAPOR.md) | Faz 1 kurulum, sürümler, bileşenler ve gerçek test sonuçları |
| [FAZ-02-RAPOR](docs/reports/FAZ-02-RAPOR.md) | Ana sayfa, navigasyon, görseller, kapsam ve tarayıcı testleri |
| [FAZ-02-TASARIM-KARSILASTIRMA](docs/reports/FAZ-02-TASARIM-KARSILASTIRMA.md) | Onaylı görselle R2 karşılaştırması, farklar ve varlık kaynakları |
| [FAZ-03-RAPOR](docs/reports/FAZ-03-RAPOR.md) | Kurumsal/hizmet/SSS geliştirmesi, doğrulanan kaynak kopyası ve açık işler |
| [FAZ-03-GORSEL-REVIZYON](docs/reports/FAZ-03-GORSEL-REVIZYON.md) | 19 Kasım ana sayfa/kur şeridi ve WhatsApp taslak akışının revizyon kaydı |
| [FAZ-03-HERO-MOBIL-MENU-REVIZYON](docs/reports/FAZ-03-HERO-MOBIL-MENU-REVIZYON.md) | 28 Kasım hero arka planı ve telefon hamburger menüsü; doğrulama durumu |
| [FAZ-03-ANASAYFA-DUYURU-REVIZYON](docs/reports/FAZ-03-ANASAYFA-DUYURU-REVIZYON.md) | 30 Kasım kısa ana sayfa, ayrı bölüm sayfaları ve GİB/SGK duyurularının güncellenmesi |
| [GITHUB-VERCEL-YAYIN-RAPORU](docs/reports/GITHUB-VERCEL-YAYIN-RAPORU.md) | 28 Kasım dar yayın yetkisi, Git/push/deploy ve yama sonrası doğrulama durumu |

## Fazların genel durumu

| Faz | Adı | Durum | Kullanıcı onayı |
| --- | --- | --- | --- |
| 0 | Analiz ve Planlama | TAMAMLANDI | 28 Ekim 2026: kullanıcı kabulü ve Faz 1'e geçiş onayı verildi |
| 1 | Proje Kurulumu ve Tasarım Sistemi | TAMAMLANDI | 28 Ekim 2026: “evet geçelim” mesajıyla kabul ve Faz 2 geçiş onayı verildi |
| 2 | Header, Footer ve Ana Sayfa | TAMAMLANDI | 18 Kasım 2026: kullanıcı Faz 3'e açık geçiş onayı verdi; önceki teslim/teknik düzeltme raporları tarihsel olarak korundu |
| 3 | Kurumsal Sayfalar ve Hizmet Sayfaları | ONAY BEKLİYOR | 1 Aralık mevcut eksikler tamamlandı; genel metinler,82test/tip/lint/build, gerçek otomatik kontrol ve canlı yayın doğrulandı. Son rapor hazır; kullanıcı kabulü/Faz4 geçiş onayı bekleniyor |
| 4 | Blog, Duyurular, Vergi Takvimi ve Döviz Verileri | BEKLEMEDE | Verilmedi |
| 5 | İletişim Formu, WhatsApp ve Harita | BEKLEMEDE | Verilmedi |
| 6 | SEO, Performans, Güvenlik ve Erişilebilirlik | BEKLEMEDE | Verilmedi |
| 7 | Test, Hata Düzeltmeleri ve Yayına Hazırlık | BEKLEMEDE | Verilmedi |

## FAZ 0 — Analiz ve Planlama

**Hedef:** Uygulama geliştirmeden gereksinimleri, doğrulanmış bilgileri, araştırma sınırlarını ve bütün geliştirme yolunu belgelemek.

**Durum:** TAMAMLANDI. 28 Ekim 2026 tarihli kullanıcı mesajıyla Faz 0 kabul edildi ve yalnız Faz 1'e geçiş onaylandı. Faz 0 raporu, hazırlandığı andaki tarihsel durumu korur; güncel durum bu plandadır.

**Bağımlılıklar:** Kullanıcı gereksinimleri, mevcut klasör incelemesi, herkese açık kaynakların erişilebilirliği. Kaynağa erişilememesi gerçek veri uydurarak giderilemez; sınırlama raporlanır.

**Görevler, alt görevler ve tamamlanma kontrol listesi:**

- [x] F0-01 — Klasörü, geçerli talimatları ve kaynak metni incele; başlangıç durumunu kaydet.
- [x] F0-02 — Zorunlu faz raporu ve açık kullanıcı onayı kurallarını plana işle.
- [x] F0-03 — Referansı salt okunur incele; sayfa/bölüm envanterini ve erişim sınırlarını çıkar.
- [x] F0-04 — İşletme kaynaklarını araştır; telefon/adresin kullanıcı doğrulamasını ve eksik bilgileri kaydet.
- [x] F0-05 — Yerel SEO stratejisi ve sayfa hedeflerini hazırla.
- [x] F0-06 — Tasarım sistemi önerisini ve responsive/erişilebilirlik ilkelerini belgele.
- [x] F0-07 — Site mimarisini ve dosya tabanlı içerik modelini planla.
- [x] F0-08 — Faz 0–7 hedef, görev, bağımlılık, dosya ve kabul/test koşullarını detaylandır.
- [x] F0-09 — Belge tutarlılığını, yerel bağlantıları, kapsamı ve doğrulama durumlarını kontrol et.
- [x] F0-10 — Faz 0 raporunu kaydet; planı ONAY BEKLİYOR yap; çalışma sonunda geçiş onayını iste.
- [x] F0-R1 — Kullanıcı isteğiyle tasarım sistemi belgelerini mavi + altın yönüne revize et; kontrastları ve bileşen önerilerini güncelle; güncel Faz 0 raporunu sun. Revizyon tesliminden sonra Faz 0, 28 Ekim 2026 tarihli açık kullanıcı onayıyla kabul edildi.

**Teslim edilecek dosyalar:** Bu plan, yukarıdaki altı `docs/*.md` belgesi ve `docs/reports/FAZ-00-RAPOR.md`.

**Kabul kriterleri:** Bütün istenen belgeler Türkçe hazırlanmış; telefon/adres kullanıcı doğrulamasıyla işaretlenmiş; eksikler ve referansın doğrulanamayan noktaları görünür; sekiz faz ve onay kapısı tanımlı. Uygulama, yapılandırma, paket/lock dosyası veya sunucu oluşturulmamış olmalı.

**Test gereksinimleri:** Dosya/başlık envanteri, yedi zorunlu rapor başlığı, Markdown yerel bağlantıları, UTF-8 Türkçe metin, faz durumları ve uygulama dosyası bulunmadığı kontrol edilir. Bu fazda build, uygulama testi, Lighthouse veya tarayıcı uyumluluk testi yapılmış sayılmaz.

## FAZ 1 — Proje Kurulumu ve Tasarım Sistemi

**Hedef:** Onaylanan mimari ve görsel temeli çalışan geliştirme ortamına dönüştürmek.

**Durum:** TAMAMLANDI. **Bağımlılıklar:** Faz 1, 28 Ekim 2026 tarihli “evet geçelim” kullanıcı mesajıyla kabul edildi ve yalnız Faz 2'ye geçiş onaylandı. Mavi + altın tasarım belgeleri uygulandı. Yerel Next.js kurulumu Node.js 24.19.0 ve npm 11.17.0 ile doğrulandı; canlı hosting/DNS/yayın işlemleri yapılmadı. Faz 1 raporu tarihsel teslim durumunu korur; güncel kabul kaydı bu plandadır.

**Görevler, alt görevler ve tamamlanma kontrol listesi:**

- [x] F1-01 — Next.js/React/TypeScript/Tailwind/Lucide ve Node.js uyumluluğunu güncel resmî belgelerden doğrula; gerekli en az bağımlılığı seç.
- [x] F1-02 — App Router iskeletini, paket komutlarını ve lock dosyasını oluştur; ortam değişkeni adlarını belgele, sırları depoya koyma.
- [x] F1-03 — Renk, font, boşluk, boyut ve kırılım tokenlarını uygula; font lisansını/yerel dosyalarını doğrula.
- [x] F1-04 — Button, Container, SectionHeading, Card ve temel form alanlarını tüm odak/durumlarıyla hazırla.
- [x] F1-05 — Merkezi işletme veri sözleşmesini ve içerik doğrulamasının temelini kur; teyitsiz alanları boş/durum bilgili tut.
- [x] F1-06 — Geliştirme/build iş akışını ve katkı yönergelerini kaydet; raporla ve planı güncelle.

**Teslim özeti:** Next.js 16.4.3, React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.3, Lucide React 1.63.0. TypeScript 7 ve ESLint 10 araç uyumsuzlukları nedeniyle desteklenen TypeScript API'si ve uyumlu ESLint 9.39.5 kullanıldı. ESLint 9'un destek sonu bakım notu raporda kayıtlıdır. Tip kontrolü, sıfır uyarılı lint, production build, 13 test, tam bağımlılık ağacı ve Chrome responsive/klavye kontrolleri geçti. Yerel Inter fontu ve lisansı eklendi. Faz 0'ın yedi mevcut belge/raporu SHA-256 karşılaştırmasıyla korundu. Faz 1 teslim anında yalnız minimal bileşen önizlemesi vardı; sonraki kullanıcı onayıyla Faz 2 ayrıca açıldı.

**Planlanan teslimatlar:** `package.json`, uygun tek lock dosyası, `tsconfig.json`, sürümle uyumlu Next.js/CSS yapılandırması, `src/app/layout.tsx`, `src/app/globals.css`, `src/components/ui/*`, `src/config/business.ts`, gerekli `.gitignore` ve `.env.example`, `README.md`, `docs/reports/FAZ-01-RAPOR.md`.

**Kabul kriterleri:** Temel yapı build alır; TypeScript kontrolü geçer; tokenlar ve bileşen durumları tutarlıdır; mobil odak görünümü ve metin kontrastı kontrol edilir; doğrulanmamış gerçekler yayımlanmaz. Faz 2 sayfaları bu fazın teslimatına eklenmez.

**Test gereksinimleri:** Kurulumdan sonra build ve tip kontrolü; temel bileşenlerin klavye/odak ve responsive incelemesi. Test altyapısı anlamlı ihtiyaç kadar kurulur; sırf uygulamayı tekrar eden testler yazılmaz.

## FAZ 2 — Header, Footer ve Ana Sayfa

**Hedef:** Ziyaretçiye işletmeyi, hizmetlere geçişi ve iletişim yolunu sunan ana deneyimi kurmak.

**Durum:** TAMAMLANDI. Kullanıcı 18 Kasım 2026'da Faz 3'e geçişi açıkça onayladı. Faz 2 raporu teslim anındaki durumu ve 10 Kasım teknik düzeltmesini tarihsel olarak korur; güncel kabul kaydı bu plandadır. Faz 2 tesliminde teyit bekleyen hizmet başlıkları daha sonra 18 Kasım K4 kaydıyla doğrulandı; ayrıntılı sayfalar yetkilendirilen Faz 3 kapsamında hazırlanır.

**Görevler, alt görevler ve tamamlanma kontrol listesi:**

- [x] F2-01 — Masaüstü navigasyonunu ve erişilebilir mobil menüyü oluştur; etkin sayfa, Escape ve odak davranışlarını doğrula.
- [x] F2-02 — Hero, genel hizmet yaklaşımı/onaya bağlı hizmet özeti, kurumsal özet, ilk görüşme adımları, yaklaşım ilkeleri ve SSS özetini özgün içerikle uygula.
- [x] F2-03 — Footer'da merkezi işletme verisini ve çalışır bağlantıları kullan; telefon eylemini doğrula.
- [x] F2-04 — Vergi takvimi/duyuru/bilgi merkezi ve döviz için son R2 talebindeki yapısal alanları açık boş durumlarla hazırla; tarih, duyuru veya kur uydurma. Gerçek veri entegrasyonunu Faz 4'te bırak.
- [x] F2-05 — Görsel kaynağını, boyutlarını, alternatif metinlerini ve yükleme davranışını kontrol et. R2'de iki özgün temsili görsel üretildi; gerçek ofis/kişi veya belirli konum fotoğrafı iddiası yok. Eski SVG dosyası korunur, ana sayfadan kaldırıldı.
- [x] F2-06 — İçerik ve etkileşim kontrollerini tamamla; raporla ve planı güncelle.
- [x] F2-R1 — Ayrıntılı Faz 2 metnine göre ortak navigasyon, merkezi marka/metinler, yerel H1/iletişim CTA'sı ve ayrı Neden Biz alanını tamamla; güncel testleri çalıştır; masaüstü, mobil ve açık menü ekran görüntülerini rapora ekle.
- [x] F2-R2 — Kullanıcının sohbetten sağladığı onaylı görseli incele; ana sayfayı kompozisyonuna dönüştür; testleri ve ekran görüntülerini yenile; `FAZ-02-TASARIM-KARSILASTIRMA.md` ve mevcut faz raporunu güncelle. İlk beklenen yerel dosya yerine kullanıcının sonraki görsel mesajı esas alındı. Kullanıcı tasarım kabulü bekleniyor.

**Faz 2 teslim anının tarihsel özeti:** Onaylı görselin bölüm sırası ve mavi + altın kimliği uygulandı. Sekiz menü hedefi çalışır; masaüstü navigasyon 1280 px ve üzerinde, dar ekranda erişilebilir dialog menü kullanılır. Temsili bilgi panelinde 12 eşit ay noktası vardır; gerçek kayıt/tamamlanmış işlem iddiası yoktur. Altı hizmet kartı şablonu hazır, `pending` hizmetler görünmez. Kur/takvim/duyuru açık boş durumdadır; form önizlemesi devre dışı, harita bağlanmamıştır. Altı SSS ve dört görüşme adımı vardır. Tip kontrolü, lint, build, 13 test; production Chrome'da 320/375/768/1024/1440 px, kırık hedefler ve kısa 375×500 px menü odağı kontrolleri geçti. Masaüstü/mobil/açık menü PNG'leri ve R2 test JSON'u `docs/reports/assets/faz-02/` altındadır. Tasarım farkları karşılaştırma raporundadır. Faz 3–7 bu teslim tarihinde başlatılmamıştı; sonraki kapsam ve teyitler Faz 3 kaydında izlenir.

**Planlanan teslimatlar:** `src/app/page.tsx`, `src/components/layout/*`, `src/components/sections/home/*`, onaylanan `public/images/*` varlıkları, `docs/reports/FAZ-02-RAPOR.md`.

**Kabul kriterleri:** 320 px ve üzeri ekranlarda yatay taşma olmaması; okunabilir hiyerarşi; klavye ile menü/telefon erişimi; uydurma başarı, yorum veya kurumsal fotoğraf kullanılmaması. İleride açılacak sayfalara ait bağlantılar ziyaretçiyi kırık rotaya götürmez.

**Test gereksinimleri:** 320/375/768/1024/1440 px görünüm incelemesi; menü/odak, tel bağlantısı ve içerik kontrolü; build ve tip kontrolü.

## FAZ 3 — Kurumsal Sayfalar ve Hizmet Sayfaları

**Hedef:** Gerçek hizmetleri ve mesleki kimliği özgün, açıklayıcı sayfalarla sunmak.

**Durum:** ONAY BEKLİYOR. **Bağımlılıklar:** Faz2 geçiş onayı18Kasım, altı hizmet başlığı K4, mevcut eksiklerin editoryal tamamlama yetkisi K6 ile karşılandı. Telefon/adres ve deneyim beyanının özgün tarihleri korundu. Genel hizmet metinleri, son teknik/tarayıcı/yayın doğrulamaları ve faz sonu raporu tamamlandı. Yeni özel alt hizmet veya ek biyografi iddiası üretilmedi. Faz4 için açık kullanıcı onayı gelene kadar durulur.

**Görevler, alt görevler ve tamamlanma kontrol listesi:**

- [x] F3-01 — Hakkımızda sayfasını doğrulanabilir beyanlarla oluştur; 5 yıl deneyimi zaman bağlamını koruyarak işle. Ad/unvan/konum/iletişim ve 28 Ekim 2026 tarihli deneyim beyanı kullanıldı; ek biyografi uydurulmadı.
- [x] F3-02 — Hizmet listesi ve detay şablonunu kur; yalnızca işletmenin onayladığı hizmet kayıtlarını yayımla. Altı hizmet başlığı 18 Kasım 2026 K4 teyidiyle yayımlanmış; katalog, şablon ve yayın filtresi korunmuştur.
- [x] F3-03 — K4 teyitli altı hizmet başlığı için genel tanıtım/uygunluk, kapsamı konuşma soruları, ilk görüşmeye hazırlık ve mevcut ilgili SSS başvuruları K6 editoryal yetkisiyle tamamlandı. Son metin incelemesi,82test/tip/lint/build ve canlı hizmet sayfaları doğrulandı. Yeni özel alt hizmet, garanti veya sabit prosedür onayı türetilmedi.
- [x] F3-04 — SSS sayfası, breadcrumb ve ilgili içerik bağlantıları mevcut. Yayımlanmış sorular ortak katalogdan ayrı SSS sayfasında sunulur; sadeleştirilen ana sayfada tam SSS tekrarlanmaz.
- [x] F3-05 — Taslak/olmayan slug için güvenli 404 davranışını ve benzersiz sayfa metalarını doğrula. 19 Kasım son kaynaklarıyla 42 test ve production HTTP kontrolü geçti: altı hizmet detayı 200, altı benzersiz başlık/açıklama, olmayan hizmet ve sayfa 404. Taslak/yayın filtresi birim testleri de geçti.
- [x] F3-06 — İçerik/kaynak ve rapor tutarlılığı tamamlandı; işletme profili K6/K7, güncel yayın referansı ve tarihli kanıtlar işlendi. Yedi başlıklı [Faz3 son raporu](docs/reports/FAZ-03-RAPOR.md) hazır; Faz3 ONAY BEKLİYOR, sonraki faza geçiş durduruldu.
- [x] F3-07 — 18 Kasım kullanıcı kararına göre yapışkan başlığı ve mobilde yatay kaydırılabilen görünür ana menüyü uygula ve test et. Bu tarihsel teslimin telefon menüsü tercihi 28 Kasım revizyonuyla değişti; güncel çalışma F3-13'te izlenir.
- [x] F3-08 — Günlük TCMB gösterge kurlarını kaynak, bülten tarihi, alış/satış ve erişim hatası durumlarıyla sun.
- [x] F3-09 — GİB vergi takvimi için güncel veri, tarihli liste, kaynak bağlantısı ve güvenli hata durumlarını hazırla.
- [x] F3-10 — 19 Kasım ana sayfa görsel revizyonu, yıllık panel girişi ve kayar kur şeridi tamamlandı. Gerçek tarayıcıda hareket/duraklatma, hover/klavye odağı ve responsive görünüm kontrol edildi. Azaltılmış hareket kuralları kaynakta incelendi; tarayıcıda tercih emülasyonu yapılmadı.
- [x] F3-11 — 19 Kasım dar kapsam onayıyla doğrulanmış telefona WhatsApp mesaj taslağı hazırlayan form ve referans yönündeki iletişim bölümü tamamlandı. 11 yeni test; tarayıcıda boş/hatalı telefon doğrulaması, ilk hataya odak ve mobil görünüm geçti. Gerçek WhatsApp hesabına mesaj gönderilmedi; son gönderim kullanıcıdadır.
- [x] F3-12 — Geçmiş vergi takvimi kayıtları bütün görünüm ve filtrelerden kaldırıldı. Bugünkü/yaklaşan/ileri tarih ayrımı, tarih sütunu ve kum saati rozetli kartlar ana sayfa ile takvimde uygulandı. 19 Kasım kontrollerinde 53 test, tip/lint/build, ay/KDV filtresi, geçmiş URL koruması ve responsive görünüm geçti. [Takvim revizyon raporu](docs/reports/FAZ-03-TAKVIM-REVIZYON.md) 28 Kasım'da kayıtlarla tamamlandı; bu tarih yeni bir test çalıştırıldığı anlamına gelmez. Faz 3 açık kalır.
- [x] F3-13 — 28 Kasım isteğiyle hero fotoğrafı sade CSS arka planıyla değiştirildi; telefon görünümünde (`48rem` altı) hamburger menü mevcut yerel `dialog` üzerinden sunuldu. Yeni 53/53 test, tip/lint, production build ve gerçek tarayıcı karşılaştırması geçti. JavaScript kapalı geri dönüş yalnız kaynakta incelendi; ek SSR/HTTP denemeleri tamamlanamadı. Build denemelerinin sonuçları ve test sınırları [revizyon raporunda](docs/reports/FAZ-03-HERO-MOBIL-MENU-REVIZYON.md).
- [x] F3-14 — Mevcut GitHub main bağlantısı ve Vercel production yayını tamamlandı. Güncel kaynak/deployment, HTTPS/rota/metadata/API kanıtı [yayın raporundadır](docs/reports/GITHUB-VERCEL-YAYIN-RAPORU.md). Satın alınmamış özel domain bağlantısı bugün istenmedi; genel faz geçişi değildir.
- [x] F3-15 — Kısa ana sayfa, ayrı rotalar ve resmî GİB/SGK duyuruları tamamlandı. Son82test/tip/lint/build, canlı15rota/metadata/API ve responsive/klavye kontrolleri geçti. 1Aralık gerçek otomatik çevriminde kaynak alım zamanı GİB301229ms, SGK300937ms ilerledi; URL, görünürlük, SGK filtresi ve10kart korundu; konsol hata/uyarı listeleri boştu. Yeni [kapanış tarayıcı kanıtı](docs/reports/assets/faz-03/closure-2026-12-01/browser-results.json) ve [revizyon raporu](docs/reports/FAZ-03-ANASAYFA-DUYURU-REVIZYON.md) kayıtlıdır.

**Yayın kaydı:** 30 Kasım ana revizyonu ve sonraki zamanlama düzeltmesi yayımlandı. Kanıtların kendi tarihleri/commitleri korunur; güncel yayın kimliği için [yayın raporu](docs/reports/GITHUB-VERCEL-YAYIN-RAPORU.md) esas alınır. 1 Aralık kapanış kaynağının test/yayın ve gerçek otomatik kontrol gözlemi tamamlandı. Sonuç belgeleri aynı uygulama kaynağını referans alır; belge commit'i kaynak kodunu değiştirmez. Sonraki belge commit'i kaynak commit'i gibi sunulmaz.

**28 Kasım yayın hazırlığı:** Açık yayın yetkisi mevcut, F3-14 devam ediyor. 16.4.6 yaması ve yeni doğrulamalar, GitHub push ve Vercel yayını henüz başarılı kaydedilmedi. Hesap erişimi beklenmesi kullanıcı yayın onayının eksik olduğu anlamına gelmez. F3-03/F3-06 açık; Faz 3 **DEVAM EDİYOR**, sonraki genel fazlar **BEKLEMEDE** kalır.

**28 Kasım hero/menü doğrulaması — yayın hazırlığından önce:** Hero arka planı sadeleştirildi ve telefon navigasyonu hamburger olarak güncellendi. Yeni 53/53 test, tip/lint, production build, sekiz genişlikte taşma kontrolü ve gerçek tarayıcıdaki menü/odak/bağlantı incelemesi geçti; dört masaüstü genişliğinde önceki Header ve hero içerik ölçüleri aynı kaldı. O teslimde bilinen Next.js güvenlik uyarısı sürüyor ve paket değişikliği yapılmamıştı. Bu sonuçlar yayın için hazırlanan yama sonrası testlerin yerine geçmez. Aşağıdaki 18–19 Kasım testleri de kendi tarihsel kapsamlarını korur.

**19 Kasım güncel kapsam:** Altı hizmetin kullanıcı teyidi ve WhatsApp kullanım onayı kaydedildi. Son kaynaklarla tip kontrolü, lint, 42 test, production build ve 13 HTTP rota/metadata kontrolü geçti. Tarayıcıda 320–1440 px düzen, hover, klavye odağı ve form hata durumları kontrol edildi. Sınırlar ve mevcut Next.js güvenlik uyarısı [görsel revizyon raporunda](docs/reports/FAZ-03-GORSEL-REVIZYON.md) kayıtlıdır. Aşağıdaki 18 Kasım sonuçları kendi kaynak/tarih kapsamlarını korur. İçerik kabulü ve faz kapanışı açık olduğundan Faz 3 **DEVAM EDİYOR**; Faz 4/Faz 5 genel geçiş onayı verilmedi.

**18 Kasım ara doğrulama:** 31 otomatik test, tip kontrolü, lint, izole production build ve Chrome'da beş genişlikte ana sayfa/menü kontrolleri geçti; vergi takvimi 320/375/768/1440 px'te ayrıca kontrol edildi. TCMB ve GİB yanıtları gerçek ağ üzerinden doğrulandı. Hizmet kapsamı teyidi ve Faz 3'ün diğer tamamlanma kontrolleri sürüyor. Ayrıntılar: [Faz 3 ara durum](docs/reports/FAZ-03-ARA-DURUM.md).

**18 Kasım kurumsal/hizmet/SSS ara teslimi:** Hakkımızda, hizmet listesi, korumalı hizmet detayı, ayrı SSS, ortak iç sayfa/breadcrumb/telefon çağrısı ve 404 arayüzü hazır. F3-03'ün alanları ve sunumu kodlandı; gerçek kapsam/hedef kitle/süreç metinleri için hizmet teyidi henüz gelmediğinden bu görev kapatılmadı. F3-06 açık; görsel/klavye tarayıcı kontrolü erişim onayı zaman aşımı nedeniyle yapılamadı. 25 otomatik test, tip/lint ve 48 dosyalık izole kaynak kopyasında build; 22 production HTTP/HTML kontrolü geçti. Çalışma sırasında aynı klasörde ek menü/TCMB/GİB değişiklikleri görüldü ve korundu. Bu sonuçlar o eklemelerden önceki kayıtlı kaynak kopyasına aittir; güncel birleşik klasörün son kabulü sayılmaz. Ayrıntılı kapsam ve eksikler [Faz 3 raporundadır](docs/reports/FAZ-03-RAPOR.md). Faz 3 **DEVAM EDİYOR**; Faz 4'e geçilmez.

**Planlanan teslimatlar:** `src/app/hakkimizda/page.tsx`, `src/app/hizmetler/page.tsx`, `src/app/hizmetler/[slug]/page.tsx`, `src/app/sikca-sorulan-sorular/page.tsx`, `src/content/services.ts`, `src/content/faqs.ts`, ilgili bileşenler, `docs/reports/FAZ-03-RAPOR.md`.

**Kabul kriterleri:** Hizmetler gerçekten sunuluyor ve onaylı; veri/arayüz tutarlı; şehir adı değiştirerek çoğaltılmış metin yok; taslak içerik rota ve sitemap'e girmez.

**Test gereksinimleri:** Statik parametre üretimi, olmayan/taslak slug, iç bağlantı ve içerik doğrulama kontrolleri; build/tip kontrolü; erişilebilir başlık düzeni ve klavye incelemesi.

## FAZ 4 — Blog, Duyurular, Vergi Takvimi ve Döviz Verileri

**Hedef:** Dosyadan yönetilen bilgi içeriklerini ve kaynağı/tarihi görünen veri alanlarını kurmak.

**Durum:** BEKLEMEDE. **Bağımlılıklar:** Faz 3 kabulü ve açık geçiş onayı; içerik sorumlusu, resmî vergi kaynakları, kur kaynağı/kullanım koşulları ve barındırma yetenekleri kararı.

**Kapsam notu:** Kullanıcının 18 Kasım isteğiyle TCMB kur şeridi ve GİB takviminin ilk uygulaması Faz 3'e alınmıştır. Aşağıdaki Faz 4 maddeleri bu erken uygulamanın kalan gereksinimleri açısından değerlendirilecek; blog ve duyuru kapsamı için ayrıca Faz 4 onayı gerekecektir.

**Görevler, alt görevler ve tamamlanma kontrol listesi:**

- [ ] F4-01 — Markdown okuma, frontmatter ve güvenli içerik render katmanını kur; MDX ihtiyacını ayrıca değerlendir.
- [ ] F4-02 — Bilgi merkezi ve duyuru liste/detay sayfalarını; taslak, tarih ve ilgili hizmet ilişkilerini uygula.
- [ ] F4-03 — Vergi takvimini ayrı veri katmanından üret; mükellef kapsamı, resmî kaynak, son doğrulama ve uzatma kararlarını tut.
- [ ] F4-04 — Döviz için TCMB gibi değerlendirilen resmî kaynağın uygunluğunu kontrol et; parite, birim, alış/satış türü ve veri zamanını göster.
- [ ] F4-05 — İstek zaman aşımı, önbellek, son başarılı veri ve eskimiş/ulaşılamayan veri davranışını kur; değer uydurma ve canlılık iddiasından kaçın.
- [ ] F4-06 — Ana sayfa özetlerini gerçek yayımlanmış kayıtlara bağla; içerik güncelleme prosedürünü doğrula; raporla ve planı güncelle.

**Planlanan teslimatlar:** `src/app/bilgi-merkezi/*`, `src/app/duyurular/*`, `src/app/vergi-takvimi/page.tsx`, `content/articles/*.md`, `content/announcements/*.md`, `src/content/tax-calendar/*`, `src/lib/content/*`, `src/lib/data/*`, veri bileşenleri, `docs/reports/FAZ-04-RAPOR.md`. Sunucu veri rotası yalnız seçilen strateji gerektirirse oluşturulur.

**Kabul kriterleri:** Taslaklar yayımlanmaz; tarih/kaynak her veri alanında anlaşılır; hafta sonu/kapalı gün ve güncel olmayan kur doğru açıklanır; takvim eksikliği "yükümlülük yok" anlamına gelmez; mesleki içerik incelemesi tamamlanır.

**Test gereksinimleri:** Bozuk frontmatter, tekrar slug, geçersiz tarih/ilişki, boş liste, geciken/hatalı dış yanıt, eski veri ve tatil günü senaryoları; içerik üretimi/build/tip kontrolü.

## FAZ 5 — İletişim Formu, WhatsApp ve Harita

**Hedef:** Doğru işletmeye ulaşan, erişilebilir ve kişisel veri kapsamı tanımlanmış iletişim akışı kurmak.

**Durum:** BEKLEMEDE. **Bağımlılıklar:** Faz 4 kabulü ve geçiş onayı; teslimat e-postası/sağlayıcı, WhatsApp etkinliği, gerçek harita konumu, kişisel veri işleme ve saklama yaklaşımı onayı.

**Kapsam notu:** Kullanıcının 19 Kasım isteğiyle mevcut telefona WhatsApp mesaj taslağı açan form akışı Faz 3'e alınmıştır; bu akış için e-posta/SMTP veya sunucu gönderim servisi gerekmez. Faz 5'in genel kapsamı, harita ve diğer iletişim/veri işleme kararları açık geçiş onayını bekler. Aşağıdaki sunucu gönderimi işleri ancak ayrıca seçilen iletişim modeli gerektirirse uygulanır.

**Görevler, alt görevler ve tamamlanma kontrol listesi:**

- [ ] F5-01 — İletişim sayfasında doğrulanmış telefon/adres ve uygun yol tarifi bağlantısını kullan.
- [ ] F5-02 — Formu en az veriyle tasarla; dosya/kimlik/finansal belge yüklemesi ekleme; alan ve sunucu doğrulamalarını kur.
- [ ] F5-03 — Gönderim uç noktası/servisi, hız sınırı, spam önlemi ve sır yönetimini uygula; çift gönderimi ve hata durumunu ele al.
- [ ] F5-04 — Gerçek alıcıya teslimatı kontrollü test et; sağlayıcı kabulü ile kesin teslimatı aynı başarı gibi sunma.
- [ ] F5-05 — WhatsApp ve haritayı teyit edilmiş bilgilerle etkinleştir; haritayı isteğe bağlı yükleme/dış bağlantı yaklaşımıyla değerlendir.
- [ ] F5-06 — Gizlilik ve KVKK aydınlatma metinlerini uzman onaylı içerikle sun; formun hukuki dayanağı/açık rıza ayrımını kontrol ettir; raporla ve planı güncelle.

**Planlanan teslimatlar:** `src/app/iletisim/page.tsx`, `src/components/contact/*`, seçilen sunucu modelinde `src/app/api/contact/route.ts` veya karşılık gelen servis entegrasyonu, `src/app/gizlilik-politikasi/page.tsx`, `src/app/kvkk-aydinlatma-metni/page.tsx`, ortam değişkeni yönergeleri, `docs/reports/FAZ-05-RAPOR.md`.

**Kabul kriterleri:** Gerçek iletişim kanalları işler; doğrulanmamış e-posta/konum/WhatsApp yayına girmez; sunucu sırları istemciye çıkmaz; hata metinleri erişilebilirdir; hassas mesaj gövdeleri uygulama loguna yazılmaz.

**Test gereksinimleri:** Geçerli/geçersiz/boş form, tekrar gönderim, bot/hız sınırı, sağlayıcı hatası/zaman aşımı ve kontrollü teslimat; telefon/WhatsApp/harita hedefi ve klavye/ekran okuyucu geri bildirimi.

## FAZ 6 — SEO, Performans, Güvenlik ve Erişilebilirlik

**Hedef:** Gerçek içerik üzerinde teknik kaliteyi ve yerel keşfedilebilirliği tamamlamak.

**Durum:** BEKLEMEDE. **Bağımlılıklar:** Faz 5 kabulü ve açık geçiş onayı; bütün içerikler, üretim domaini/barındırma kararı ve doğrulanmış profil alanları.

**Görevler, alt görevler ve tamamlanma kontrol listesi:**

- [ ] F6-01 — Metadata, canonical, sitemap, robots, sosyal paylaşım görselleri ve 404/yönlendirmeleri tamamla.
- [ ] F6-02 — Doğrulanmış bilgilerle AccountingService ve uygun breadcrumb/article şemalarını kur; gerçek dışı yorum/puan ekleme.
- [ ] F6-03 — NAP tutarlılığını GBP üzerinde kullanıcı yetkisiyle değerlendir; Search Console/ölçüm kurulumu için erişim ve veri tercihlerini belirle.
- [ ] F6-04 — Görsel/font/JavaScript yükünü azalt; gerçek sayfalarda performansı ölç ve bulguları gider.
- [ ] F6-05 — Başlık politikası, form korumaları, bağımlılık ve sır sızıntısı kontrollerini barındırma modeline göre uygula.
- [ ] F6-06 — WCAG 2.2 AA hedefiyle otomatik ve manuel erişilebilirlik incelemesi yap; raporla ve planı güncelle.

**Planlanan teslimatlar:** `src/app/robots.ts`, `src/app/sitemap.ts`, `src/lib/seo/*`, metadata/şema ve performans düzeltmeleri, barındırma güvenlik yapılandırması, `docs/reports/FAZ-06-RAPOR.md`.

**Kabul kriterleri:** Üretim URL'leri canonical/sitemap'te tutarlı; taslaklar dışarıda; yapılandırılmış veri görünür bilgiyle uyumlu; kritik güvenlik/erişilebilirlik kusuru bulunmuyor. Laboratuvar hedefi mobil performans ≥90, erişilebilirlik/SEO ≥95; ölçüm ortamı raporda kayıtlı. Saha hedefi p75 LCP ≤2,5 sn, INP ≤200 ms, CLS ≤0,1; saha verisi yoksa hedefin karşılandığı iddia edilmez.

**Test gereksinimleri:** Rich Results/şema doğrulama, sitemap/canonical/robots kontrolü; Lighthouse, klavye/ekran okuyucu ve 200%/400% yakınlaştırma; güvenlik başlıkları, bağımlılık/sır kontrolü; hedefli build/tip ve ilgili davranış testleri.

## FAZ 7 — Test, Hata Düzeltmeleri ve Yayına Hazırlık

**Hedef:** Tüm kritik kullanıcı yollarını doğrulamak, yayın paketini ve işletim/devretme belgelerini hazırlamak.

**Durum:** BEKLEMEDE. **Bağımlılıklar:** Faz 6 kabulü ve geçiş onayı; içerik/mesleki-hukuki onaylar, gerçek kanal testleri, hosting/DNS erişimleri ve yayın kararı.

**Görevler, alt görevler ve tamamlanma kontrol listesi:**

- [ ] F7-01 — Telefon, menü, hizmet, içerik, takvim ve form kullanıcı yollarını tarayıcı/cihaz matrisinde doğrula.
- [ ] F7-02 — Kırık bağlantı, 404, responsive, kaynak/tarih, eksik içerik, NAP ve son güvenlik kontrollerini tamamla.
- [ ] F7-03 — Hataları önem sırasına göre düzelt; yalnızca etkilenen testleri ve gerekli build kontrollerini tekrarla.
- [ ] F7-04 — İçerik güncelleme, veri bakım sorumlusu, yedekleme/geri alma ve yayın kontrol listesini belgele.
- [ ] F7-05 — HTTPS, domain yönlendirmeleri ve üretim ortamı planını doğrula; kullanıcı açık yayın talimatı/onayı olmadan canlıya alma veya DNS değişikliği yapma.
- [ ] F7-06 — Nihai teslim/kabul raporunu ve kalan operasyonel işleri sun; planı güncelle ve faz sonunda dur.

**Planlanan teslimatlar:** Gerekli hata düzeltmeleri, `docs/TEST_CHECKLIST.md`, `docs/CONTENT_GUIDE.md`, `docs/DEPLOYMENT_GUIDE.md`, `docs/reports/FAZ-07-RAPOR.md`. Bunlar yalnız Faz 7 onayı sonrası oluşturulur.

**Kabul kriterleri:** Kritik/bloklayıcı hata yok; kalan düşük önemdeki işler ve sınırlı kontroller açık; temiz üretim build'i hazır; kullanıcı devretme/yayın bilgilerini inceleyebilir. Canlı yayın ayrı ve açıkça yetkilendirilmiş olmalı; faz kabulü otomatik DNS/yayın izni olarak varsayılmaz.

**Test gereksinimleri:** Güncel Chrome/Edge/Firefox/Safari ve Android/iOS erişilebildiği ölçüde; erişilemeyen cihazlar raporda; kritik akışlar, build/tip, regresyon ve yetkilendirilmiş yayın sonrası temel sağlık kontrolleri.

## Karar ve eksik bilgi takibi

| Konu | Durum / çözüm | İlgili faz |
| --- | --- | --- |
| Kurumsal renk yönü | Mavi + altın tasarım belgesi Faz 1 başlangıç onayıyla esas alındı; merkezi değişkenler, bileşen renkleri ve odak durumları uygulandı | 1 teslim edildi; kabul bekleniyor |
| Telefon ve adres | Kullanıcı 28 Ekim 2026 tarihli talimatında doğruladı; dış kaynak doğrulaması ayrı | 0; yayında 2/5/6 |
| E-posta, saatler, sosyal hesap, logo, gerçek fotoğraf | Bilinmiyor; uydurulmadan profil kontrol listesinde tutulur | 1–5 |
| Gerçek hizmetler, biyografi ve çevre ilçeler | Altı hizmet başlığı 18 Kasım K4 kaydıyla teyitli; özel alt kapsam ve ek biyografi/çevre ilçeler ayrıca netleştirilir | 3 |
| WhatsApp etkinliği ve harita pini | Mevcut telefona WhatsApp yönlendirmesi 19 Kasım K5 kullanım onayıyla etkin; bağımsız hesap kontrolü ve harita konumu doğrulaması yapılmış sayılmaz | 3 dar form kapsamı / 5 kalan işler |
| Next.js sürümleri ve çalışma ortamı | Sürümler package.json/package-lock.json içinde sabit; Node.js 24/npm 11, Next.js 16.4.3, React 19.3.1. TypeScript/ESLint araç uyumluluğu ve bakım notu Faz 1 raporunda | 1 |
| Statik sayfalar ile dinamik form/veri | Statik üretim öncelikli; sunucu ihtiyacı ayrı. Salt statik export zorunlu kılınmadı | 1/4/5 |
| Vergi ve döviz verisi | Kaynak, kapsam, kullanım, yenileme ve arıza davranışı kararı bekliyor | 4 |
| Kişisel veri ve mesleki içerik | Gerçek veri akışı ve güncel mesleki/hukuki inceleme ile tamamlanır | 3–7 |
| Domain sahipliği, hosting ve DNS | K7: Kullanıcı özel domaini satın almadı; mevcut Vercel yayını doğrulandı. Özel domain ancak ileride satın alınırsa ayrıca ele alınır, Faz 3 kapanış ön koşulu değildir | 3 dar yayın kapsamı / 7 kalan işler |

## Faz kapanış prosedürü

1. Mevcut fazın görevlerini ve kabul kriterlerini kontrol et; tamamlanmayan işi açık yaz.
2. Gerçekten yapılan testleri sonuç ve sınırlamalarıyla kaydet; yapılmayan testi başarılı gösterme.
3. `docs/reports/FAZ-XX-RAPOR.md` dosyasını zorunlu yedi içerik başlığıyla kaydet/güncelle.
4. Bu plandaki görevleri güncelle; fazı ONAY BEKLİYOR yap.
5. Raporu kullanıcıya sun, zorunlu onay sorusunu sor ve çalışmayı durdur.
6. Açık kabul/geçiş onayı geldiğinde mevcut fazı TAMAMLANDI, yetkilendirilen sonraki fazı DEVAM EDİYOR yap. Düzeltme istenirse yalnız mevcut fazı yeniden aç, raporu güncelle ve yeniden sun.
