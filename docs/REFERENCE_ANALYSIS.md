# Referans Site Analizi

- Proje: Asiye Örs SMMM
- Faz: 0 — Analiz ve Planlama
- İnceleme tarihi: 28 Ekim 2026 (Europe/Istanbul)
- Referans: [malimusavirkonya.com](https://malimusavirkonya.com/)
- Bu belge analiz ve öneri içerir; uygulama, içerik aktarımı veya tasarım onayı değildir.

## 1. Yöntem, kaynaklar ve erişim sınırları

Yalnızca herkese açık sayfalar salt okunur yöntemlerle incelendi. Web okuma aracının metin çıktısı kullanıldı. Dört sayfada araç önbellek hatası verince standart HTTP GET ile alınan herkese açık HTML'nin metni okundu. Form gönderilmedi; telefon ve WhatsApp bağlantıları etkinleştirilmedi; yönetim alanı, kimlik doğrulama, sunucu veya veritabanı erişimi denenmedi. Site klonlanmadı, görselleri indirilmedi.

HTML metin incelemesi bilgi mimarisini ve görünen içerik türlerini değerlendirmeye yeterlidir. Gerçek masaüstü/mobil tarayıcı renderı, ekran görüntüsü, dokunmatik kullanım, renkler, fontlar, görsel yerleşim, animasyon, odak sırası, performans ve form teslimi doğrulanmadı. Bu alanlarda aşağıdaki kararlar yeni proje için öneridir.

Web aracının bazı sayfaları önbellekten sunması nedeniyle tüm metinlerin aynı anlık sürüme ait olduğu garanti edilmez. İnceleme tarihleri; vergi tarihlerinin, döviz değerlerinin veya mesleki iddiaların doğrulandığı anlamına gelmez.

| Sayfa / URL | Erişim ve inceleme durumu | İncelenen kapsam |
| --- | --- | --- |
| [Ana sayfa](https://malimusavirkonya.com/) | Web aracı; içerik okundu | Bölüm sırası, gezinme, kartlar, çağrılar ve ortak alt alanlar |
| [Hakkımızda](https://malimusavirkonya.com/hakkimizda) | Web aracı; içerik okundu | Tanıtım, mesleki yolculuk, çalışma ilkeleri |
| [Hizmetler](https://malimusavirkonya.com/hizmetler) | Web aracı; içerik okundu | Altı grupta sunulan hizmet envanteri |
| [Neden biz](https://malimusavirkonya.com/neden-biz) | Web aracı başarısız; HTTP 200, HTML metni okundu | Çalışma yaklaşımı ve fayda anlatımı |
| [Bilgi merkezi](https://malimusavirkonya.com/bilgi-merkezi) | Web aracı başarısız; HTTP 200, HTML metni okundu | Kategoriler, yazı kartları, tarih ve okuma süresi |
| [Duyurular](https://malimusavirkonya.com/duyurular) | Web aracı; içerik okundu | Tarihli liste ve detay bağlantıları |
| [Vergi takvimi](https://malimusavirkonya.com/vergi-takvimi) | Web aracı; içerik okundu | Gün/ay görünümü, tür ve durum filtreleri, kaynak bağlantıları |
| [SSS](https://malimusavirkonya.com/sss) | Web aracı başarısız; HTTP 200, HTML metni okundu | Dört soru grubu ve yanıt metinleri |
| [İletişim](https://malimusavirkonya.com/iletisim) | Web aracı başarısız; HTTP 200, HTML metni okundu | Form varlığı, iletişim kanalları, konum bağlantısı |
| [Örnek bilgi merkezi detayı](https://malimusavirkonya.com/bilgi-merkezi/genc-girisimci-destegi) | Web aracında Cache miss; içerik okunamadı | Bağlantının ana sayfada bulunması görüldü; detay incelenmedi |
| [Örnek duyuru detayı](https://malimusavirkonya.com/duyurular/anonim-ve-limited-sirketlerin-yeni-asgari-sermaye-tutarlarina-uyum-saglamasi-hakkinda) | Web aracında Cache miss; içerik okunamadı | Bağlantı görüldü; detay incelenmedi |
| [KVKK aydınlatma metni](https://malimusavirkonya.com/kvkk-aydinlatma-metni) | Web aracında Cache miss; içerik okunamadı | Yalnızca bağlantı varlığı görüldü |
| [Gizlilik politikası](https://malimusavirkonya.com/gizlilik-politikasi) | Web aracında Cache miss; içerik okunamadı | Yalnızca bağlantı varlığı görüldü |
| [Çerez politikası](https://malimusavirkonya.com/cerez-politikasi) | Web aracında Cache miss; içerik okunamadı | Yalnızca bağlantı varlığı görüldü |
| Mobil görünüm | Gerçek cihaz veya tarayıcı renderı yapılmadı | Mobil davranış doğrulanamadı |

Cache miss, sayfanın kapalı veya bozuk olduğunun kanıtı değildir. Dört sayfadaki başarılı HTTP yedeği de bu ayrımı destekler. Erişilemeyen detay ve politika içeriklerinden sonuç çıkarılmadı.

## 2. Gözlenen bilgi mimarisi

Ana sayfa; tanıtım, güncel bilgi, hizmetler, çalışma yaklaşımı ve iletişim akışını bir araya getiriyor. [Kaynak: ana sayfa](https://malimusavirkonya.com/).

Bu akış yeni projede korunabilir. Asiye Örs SMMM için içerik uzunluğu azaltılmalı; Seydişehir odağı, doğrulanmış işletme bilgileri ve onaylanan hizmetler üzerinden özgün içerik yazılmalı. Detayları ayrı sayfalara dağıtmak ana sayfanın okunmasını kolaylaştırır.

Öncelikler: **P0** temel kurumsal deneyim; **P1** içerik ve karar desteği; **P2** dinamik yardımcı veriler. Bunlar faz geçiş izni değildir; uygulama sırası [proje planına](../PROJECT_PLAN.md) tabidir.

## 3. Bölüm değerlendirmeleri

### 3.1 Ana sayfa — P0 / Faz 2

- **Mevcut yapı:** Çok sayıda tanıtım, güncel bilgi ve iletişim bölümü aynı sayfada toplanıyor. [Kaynak](https://malimusavirkonya.com/).
- **Kullanıcı faydası:** Hizmet ve iletişim seçeneklerine tek noktadan erişim.
- **Yeni projede gerekli mi?** Evet; temel giriş ve yönlendirme sayfası.
- **İyileştirme:** Bölüm organizasyonunu sürdür; uzun listeleri özetle. Her bölümde tek açık amaç ve ilgili detay sayfasına anlaşılır bağlantı kullan.
- **Teknik gereksinim:** Statik üretim, anlamlı başlık sırası, merkezi içerik verileri; dinamik yardımcı alanlar birbirinden bağımsız çalışmalı.

### 3.2 Header ve navigasyon — P0 / Faz 2

- **Mevcut yapı:** Yardımcı üst bağlantılar, ana menü ve iletişim çağrısı var. [Kaynak](https://malimusavirkonya.com/).
- **Kullanıcı faydası:** Temel sayfalar ve iletişim kanallarına hızlı ulaşım.
- **Yeni projede gerekli mi?** Evet.
- **İyileştirme:** Ana menüyü sadeleştir; bilgi merkezi, duyurular ve takvimi anlaşılır gruplandır. Telefon erişimini görünür tut. Mobil menü davranışını ayrıca tasarla ve test et.
- **Teknik gereksinim:** Semantik `nav`, aktif sayfa işareti, klavye erişimi, açılır menüde `aria-expanded`, odak yönetimi ve Escape ile kapanış.

### 3.3 Hero — P0 / Faz 2

- **Mevcut yapı:** Konum ve mesleğe odaklı ana başlık, iki çağrı, özet göstergeler bulunuyor. [Kaynak](https://malimusavirkonya.com/).
- **Kullanıcı faydası:** Hizmetin ne olduğunu ve ilk adımı anlatır.
- **Yeni projede gerekli mi?** Evet.
- **İyileştirme:** Seydişehir ve Asiye Örs kimliğini açık yaz; arama ve hizmet inceleme çağrılarını önceliklendir. Kanıtlanmamış sayaç veya başarı oranı kullanma.
- **Teknik gereksinim:** Tek sayfa H1'i, dar ekranda doğal metin akışı; özgün görsel kullanılacaksa uygun boyut ve yükleme önceliği. Görsel kimliği [tasarım önerisinde](DESIGN_SYSTEM.md) kararlaştırılmalı.

### 3.4 Hizmet kartları — P0 / Faz 2–3

- **Mevcut yapı:** Ana sayfada örnek hizmetler; ayrı sayfada gruplanmış kapsam sunuluyor. [Kaynak: hizmetler](https://malimusavirkonya.com/hizmetler).
- **Kullanıcı faydası:** İhtiyaçla hizmeti eşleştirmeyi kolaylaştırır.
- **Yeni projede gerekli mi?** Evet; hizmet kapsamı kullanıcı tarafından onaylandıkça.
- **İyileştirme:** Referansın hizmet envanterini otomatik aktarma. Başlık, kısa fayda, kapsam ve ilgili detay bağlantısı kullan; benzer kartlar arasında tekrarları azalt.
- **Teknik gereksinim:** Merkezi hizmet veri modeli, benzersiz slug, statik detay sayfaları ve tutarlı kart bileşeni.

### 3.5 Kurumsal / hakkımızda — P0 / Faz 3

- **Mevcut yapı:** Tanıtım, mesleki gelişim anlatısı ve çalışma ilkeleri birlikte sunuluyor. [Kaynak: hakkımızda](https://malimusavirkonya.com/hakkimizda).
- **Kullanıcı faydası:** Hizmeti sunan kişiyi ve çalışma yaklaşımını tanıtır.
- **Yeni projede gerekli mi?** Evet.
- **İyileştirme:** Yalnızca Asiye Örs'e ait doğrulanmış bilgi kullan. Beş yıllık deneyimi kullanıcı beyanı olarak izle; başlangıç yılı veya ruhsat ayrıntısı türetme. Onaylı özgeçmiş ve fotoğraf bekleyen alanları yayıma açma.
- **Teknik gereksinim:** Merkezi işletme profili, görsel izin kaydı ve kaynak/doğrulama durumu takibi.

### 3.6 Neden biz — P1 / Faz 2–3

- **Mevcut yapı:** İletişim, takip ve bilgilendirme yaklaşımı ayrı fayda gruplarıyla anlatılıyor. [Kaynak: neden biz](https://malimusavirkonya.com/neden-biz).
- **Kullanıcı faydası:** Hizmet ilişkisinden ne beklenebileceğini açıklar.
- **Yeni projede gerekli mi?** Ana sayfada kısa çalışma ilkeleri alanı gerekli; ayrı sayfa, özgün içerik yeterliyse düşünülebilir.
- **İyileştirme:** Somut çalışma biçimini anlat; kesin sonuç, riskin tamamen kalkması veya doğrulanmamış üstünlük vaatleri verme. Ayrı sayfa gerekmiyorsa ilgili içerikleri hakkımızdaya yerleştir.
- **Teknik gereksinim:** Doğrulanmış iddialar için içerik onayı; ana sayfa ve kurumsal sayfada ortak veri kullanımı.

### 3.7 Mali süreç gösterimi — P1 / Faz 2

- **Mevcut yapı:** Ana sayfada mali takip özeti ve dört adımlı çalışma akışı var. [Kaynak](https://malimusavirkonya.com/).
- **Kullanıcı faydası:** İlk görüşmeden düzenli çalışmaya geçişi anlaşılır hale getirir.
- **Yeni projede gerekli mi?** Evet; sade süreç açıklaması yeterli.
- **İyileştirme:** Temsili grafiği gerçek müşteri durumu gibi sunma. Onaylanan işleyişi kısa adımlarla anlat; portal izlenimi yaratma.
- **Teknik gereksinim:** Sıralı liste, metinle anlaşılabilir adımlar, hareket azaltma tercihine uyum; arka uç veri bağlantısı gerektirmez.

### 3.8 Döviz kurları — P2 / Faz 4

- **Mevcut yapı:** TCMB bağlantılı, tarihli alış/satış özeti yer alıyor. [Kaynak](https://malimusavirkonya.com/).
- **Kullanıcı faydası:** Yardımcı güncel veri sunar.
- **Yeni projede gerekli mi?** İkincil; referanstaki yardımcı işlev olarak planlanır, ana iletişim akışını gölgelememeli.
- **İyileştirme:** Kaynak tarihi, son kontrol zamanı ve eski veri durumu göster; veri yoksa uydurulmuş değer yerine açıklama kullan. Gösterge niteliğini açıkla. Referanstaki değerleri taşıma.
- **Teknik gereksinim:** Sunucu tarafında resmî kaynağı okuma, önbellek, zaman aşımı, veri biçimi kontrolü ve hata durumunda bölümün bağımsız kapanabilmesi. Kaynak erişimi Faz 4'te ayrıca doğrulanmalı.

### 3.9 Vergi takvimi — P1 / Faz 4

- **Mevcut yapı:** Tarih, yükümlülük ve vergi türü filtreleri; günlük/aylık seçim ve resmî kaynak bağlantıları bulunuyor. [Kaynak: vergi takvimi](https://malimusavirkonya.com/vergi-takvimi).
- **Kullanıcı faydası:** İlgili yükümlülükleri bulmayı kolaylaştırır.
- **Yeni projede gerekli mi?** Evet; kaynağı ve güncelleme sorumluluğu belirlenerek.
- **İyileştirme:** Mobilde okunabilir listeyi önceliklendir; ana sayfada birkaç yaklaşan kaydı göster. Süre uzatımları ve son kontrol bilgisi izlenmeli. Bu inceleme hiçbir vergi tarihini doğrulamaz.
- **Teknik gereksinim:** Ayrı dosya tabanlı veri katmanı, resmî kaynak URL'si, kontrol tarihi, mükerrer kayıt denetimi ve `Europe/Istanbul` ile hesaplanan durumlar. GİB verisinin düzenli gözden geçirilmesi planlanmalı; doğrulanmamış otomatik API varsayılmamalı.

### 3.10 Duyurular — P1 / Faz 4

- **Mevcut yapı:** Tarih, kısa özet ve detay bağlantılı liste bulunuyor. [Kaynak: duyurular](https://malimusavirkonya.com/duyurular).
- **Kullanıcı faydası:** Güncel ofis ve mevzuat haberlerini bulmayı sağlar.
- **Yeni projede gerekli mi?** Evet; içerik sağlandıkça.
- **İyileştirme:** Ofis duyurularını mevzuat özetlerinden ayır; kaynak ve güncelleme tarihi ekle. Eski duyuruları güncel yükümlülük gibi göstermemek için arşivleme yaklaşımı belirle.
- **Teknik gereksinim:** Markdown/MDX frontmatter, taslak/yayın durumu, detay sayfası ve geçerlilik kontrolü. Referans detay sayfası incelenmedi.

### 3.11 Bilgi merkezi — P1 / Faz 4

- **Mevcut yapı:** Konu kategorileri, tarihli yazı kartları ve okuma süreleri var. [Kaynak: bilgi merkezi](https://malimusavirkonya.com/bilgi-merkezi).
- **Kullanıcı faydası:** Genel sorulara rehber niteliğinde yanıt sunar.
- **Yeni projede gerekli mi?** Evet; özgün ve mesleki olarak kontrol edilmiş içerikle.
- **İyileştirme:** Seydişehir'deki işletmelerin gerçek ihtiyaçlarına göre yaz; kaynak, son inceleme tarihi ve hizmet sayfasına ilgili bağlantı ekle. Referansın sayısal mevzuat açıklamalarını doğrulanmış kabul etme.
- **Teknik gereksinim:** Dosya tabanlı kategori ve yazı modeli, statik detay sayfaları; sınırlı içerik için arama motoru veya veritabanı gerekmez. Referans makale detay tasarımı incelenmedi.

### 3.12 SSS — P1 / Faz 2–3

- **Mevcut yapı:** Ayrı sayfada dört konu grubu; ana sayfada seçilmiş sorular bulunuyor. [Kaynak: SSS](https://malimusavirkonya.com/sss).
- **Kullanıcı faydası:** İlk görüşme öncesi belirsizliği azaltır.
- **Yeni projede gerekli mi?** Evet; çalışma biçimi kullanıcıyla doğrulanarak.
- **İyileştirme:** Kısa, kapsamı belli yanıtlar yaz; aynı soruyu tek kaynaktan yönet. Genel bilgilendirmeyi kişiye özel yönlendirmeyle karıştırma.
- **Teknik gereksinim:** Merkezi SSS verisi, kategori ve sayfa ilişkisi; erişilebilir aç/kapat yapısı veya doğal `details/summary`. Zengin sonuç gösterimi vaat edilmemeli.

### 3.13 İletişim — P0 / Faz 5

- **Mevcut yapı:** Form, telefon/WhatsApp/e-posta ve konum yönlendirmesi bir arada sunuluyor. [Kaynak: iletişim](https://malimusavirkonya.com/iletisim).
- **Kullanıcı faydası:** Ziyaretçinin tercih ettiği kanaldan ulaşmasını sağlar.
- **Yeni projede gerekli mi?** Evet.
- **İyileştirme:** Kullanıcı tarafından doğrulanan telefon/adresi kullan; e-posta, WhatsApp etkinliği ve çalışma saatlerini ayrıca doğrula. Form alanlarını gerekli bilgilerle sınırla; hata ve başarı mesajlarını açık yaz.
- **Teknik gereksinim:** Sunucu doğrulaması, kötüye kullanım sınırı, teslim servisi, gizli anahtarların sunucuda tutulması; harita hedefinin elle kontrolü. Referansa form gönderilmedi; teslim mekanizması ve güvenliği doğrulanmadı. Yeni projenin veri işleme metni kendi akışına göre hazırlanmalı.

### 3.14 Footer — P0 / Faz 2

- **Mevcut yapı:** Kurumsal özet, hizmetler, rehberler, iletişim ve politika bağlantıları bulunuyor. [Kaynak](https://malimusavirkonya.com/).
- **Kullanıcı faydası:** Sayfa sonunda alternatif yönlendirme sunar.
- **Yeni projede gerekli mi?** Evet.
- **İyileştirme:** Tekrarlayan çağrıları azalt; doğrulanmış işletme bilgileriyle tutarlı içerik kullan. Hazır olmayan hukuk sayfalarını boş bağlantıyla sunma.
- **Teknik gereksinim:** Ortak bileşen, merkezi iletişim verisi, doğru bağlantılar ve anlamlı bağlantı adları; hukuk metinlerinin ayrı hazırlık/onay süreci.

### 3.15 Mobil görünüm — P0 / Faz 1–7 boyunca kontrol

- **Mevcut yapı:** Gerçek render ve etkileşim incelenmedi; menü, kaydırma, kart sütunu ve sabit çağrı davranışı doğrulanamadı.
- **Kullanıcı faydası:** Telefonda hizmete ve iletişime kolay erişim.
- **Yeni projede gerekli mi?** Evet; temel kabul kriteri.
- **İyileştirme:** Tek sütunla başla; tablo yerine takvim listesi kullan. Sabit bir iletişim kontrolü seçilirse içeriği ve klavye odağını örtmemeli.
- **Teknik gereksinim:** 320–1440 CSS px aralığında yerleşim kontrolleri; 200% yakınlaştırma, klavye kullanımı, yeterli dokunma alanı, yatay taşma ve odak görünürlüğü testi. Bunlar yeni proje için planlanan testlerdir; bu fazda yapılmış test sayılmaz.

## 4. Yeni projeye aktarılmayacak riskler

1. **Tutarsız iddialar:** Ana sayfa ve hakkımızda metinlerinde farklı deneyim büyüklükleri görülüyor. Önbellek farkı olasılığı vardır; yeni projede deneyim bilgisi tek kaynaktan yönetilmeli. [Ana sayfa](https://malimusavirkonya.com/), [hakkımızda](https://malimusavirkonya.com/hakkimizda).
2. **Metin çıktısında sayaç ve tekrarlar:** Bazı sayaçlar başlangıç değerleriyle, döviz satırları tekrarlarla çıkıyor. Render hatası doğrulanmadı. Yeni projede önemli bilgiler JavaScript beklemeden anlaşılır olmalı. [Ana sayfa](https://malimusavirkonya.com/).
3. **Uzun ve tekrarlı iletişim akışı:** Kısa içerik özetleri ve belirli aralıklarda çağrılar planlanmalı. Her alt bölümde yeni bir form göstermek gerekli değil. [Ana sayfa](https://malimusavirkonya.com/).
4. **Zamana bağlı veri riski:** Referansın takvim veya duyuru metinlerini kopyalamak yerine resmî kaynaktan kontrol edilmiş kayıtlar kullanılmalı. Eski içerik ve uzatma duyuruları için sorumlu ve kontrol tarihi belirlenmeli. [Takvim](https://malimusavirkonya.com/vergi-takvimi), [duyurular](https://malimusavirkonya.com/duyurular).
5. **Hizmet kapsamının yanlış aktarılması:** Referansın hizmetleri, başarı iddiaları, müşteri sayıları, belgeleri, iletişim bilgileri ve hizmet bölgeleri Asiye Örs SMMM'ye ait kabul edilmez. Yeni projenin tek işletme kaynağı [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md) olmalı.

## 5. Faz 0 sonucu ve sonraki kontroller

Genel bölüm organizasyonu planlama için yeterince incelendi. Görsel tasarımın ölçüleri ve renkleri referanstan doğrulanamadı; [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) özgün tasarım önerisi olarak değerlendirilmelidir. Ana kullanıcı yolculuğu: ihtiyacı anlama → onaylanan hizmeti inceleme → işletmeyi tanıma → telefon veya iletişim talebi.

- [x] Ana sayfa ve sekiz temel alt sayfanın metin tabanlı incelemesi yapıldı.
- [x] İstenen 15 alan için gözlem, fayda, gereklilik, iyileştirme, teknik ihtiyaç ve öncelik kaydedildi.
- [x] Erişim sorunları, önbellek ve mobil inceleme sınırları açıklandı.
- [x] Özgün içerik ve doğrulanmış işletme bilgisi gerekliliği belirtildi.
- [ ] Gerçek mobil/masaüstü görsel inceleme yapılmadı; tasarım uygulaması sırasında yeni proje üzerinde test edilecek.
- [ ] Referansın makale, duyuru ve hukuk metni detayları incelenmedi; bunlar yeni içerik üretimi için kaynak kabul edilmeyecek.

Bu belge Faz 1'e geçiş izni vermez. Faz sonu onay kuralı [PROJECT_PLAN.md](../PROJECT_PLAN.md) içinde geçerlidir.
