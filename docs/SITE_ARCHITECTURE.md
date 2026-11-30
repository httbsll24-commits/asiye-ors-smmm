# Site Mimarisi

Tarih: 28 Ekim 2026. Kapsam: Faz 0 mimari önerisi; uygulama ve barındırma kurulumu yapılmadı. Geçiş kuralları: [PROJECT_PLAN](../PROJECT_PLAN.md).

## Güncel mimari eki — 30 Kasım 2026

Bu ek, kullanıcının ana sayfayı sadeleştirme ve GİB/SGK duyurularını otomatik güncel tutma talimatını kaydeder. Aşağıdaki Faz 0 kararları tarihsel bağlamlarını korur; ana sayfa akışı ve duyuru kaynağı için bu tarihli ek esas alınır. Çalışma mevcut Faz 3'ün dar kapsamıdır; genel Faz 4/Faz 5 başlangıcı değildir. Uygulama tamamlandı; ilk birleşik kontroller geçti, son tekrar/periyot kontrolleri [revizyon raporunda](reports/FAZ-03-ANASAYFA-DUYURU-REVIZYON.md) izlenir.

Ana sayfa işletme/hizmetler hakkında kısa bir genel bakış sunar: hero, mevcut kur şeridi, sınırlı hizmet/kurumsal özeti, az sayıda son duyuru ve iletişim çağrısı. Ayrıntılı takvim, uzun SSS, çalışma süreci ve tam iletişim formu ana sayfada yinelenmez.

| Rota | Güncel sorumluluk |
| --- | --- |
| `/hakkimizda` | Mesleki kimlik ve kurumsal ayrıntılar |
| `/hizmetler` ve `/hizmetler/[slug]` | Teyitli hizmetlerin listesi ve kapsamları |
| `/neden-biz` | Mevcut çalışma yaklaşımı ve ilk görüşme süreci |
| `/bilgi-merkezi` | Gerçek SSS, vergi takvimi, duyurular ve resmî kaynaklara ulaşım; uydurma makale arşivi yok |
| `/duyurular` | GİB ve SGK kaynaklarından alınan tarihli başlıklar ve doğrudan resmî detay bağlantıları |
| `/vergi-takvimi` | Yaklaşan ve ileri tarihli yükümlülükler; mevcut tarih/filtre davranışı korunur |
| `/sikca-sorulan-sorular` | Ortak katalogdaki yayımlanmış sorular |
| `/iletisim` | Mevcut doğrulanmış kanallar ve WhatsApp mesaj taslağı formu |

Menü ve sayfa içi eylemler uygun gerçek rotayı açar; kaldırılmış ana sayfa bölümlerine yönlenmez. Telefon hamburger menüsü, masaüstü navigasyonu ve mevcut mavi/altın tasarım sistemi korunur. Teyitsiz e-posta, çalışma saati, coğrafi koordinat veya hizmet iddiası eklenmez.

Duyuru akışı sunucu adaptörü → normalize edilmiş `/api/duyurular` sonucu → liste/özet bileşeni şeklindedir. Başlık, kaynak kimliği, geçerli yayın tarihi ve doğrulanmış resmî detay URL'si taşınır; dış kaynağın HTML'i çalıştırılmaz. GİB ve SGK birbirinden bağımsız başarısız olabilir; birindeki hata diğerinin gerçek verisini gizlemez. Sunucu kaynak başına beş dakika önbellek, başarısız denemeden sonra 60 saniyelik tekrar aralığı ve eşzamanlı istek birleştirmesi uygular. API yanıtı `no-store` kullanır. Görünür açık sayfa beş dakikalık aralıkla, ilk açılışta ve görünürlük/odak dönüşünde kontrol eder; otomatik kontroller en az 60 saniye aralıklıdır. Kullanıcı ayrıca “Yenile” düğmesiyle kontrol başlatabilir. Bu, dış kaynakta yayımlanan her bilginin anında veya kesintisiz görüleceği garantisi değildir.

Kaynaklara yeni veri için erişim başarısızsa kontrol zamanı, kaynak hatası ve varsa son başarılı veri açıkça ayrılır. Sunucu instance'ı ve açık tarayıcı son başarılı kopyayı en çok 24 saat korur; süresi dolan veri gösterilmez. Sunucu belleğinin süreç/instance ömrünü aşan kalıcılığı veya instance'lar arasında ortak olması varsayılmaz. Soğuk başlangıçta geçmiş kopya yoksa kaynağa erişilemediği gösterilir. Kaynak ve yayın zamanı uydurulmaz.

## Temel kararlar

- Next.js App Router, React, TypeScript, Tailwind CSS ve ihtiyaç kadar Lucide React; kesin sürümler Faz 1'de seçilecek.
- Kurumsal sayfalar, hizmetler ve yazılar dosyadan okunarak önceden üretilecek. İçerik değişikliği kontrollü yeni build/yayın gerektirecek.
- Sayfa ve layout'lar ağırlıkla Server Component; menü, filtre, form geri bildirimi gibi etkileşimler küçük Client Component sınırlarında tutulacak. Bu ayrım [Next.js resmî rehberindeki](https://nextjs.org/docs/app/getting-started/server-and-client-components) çalışma modeline dayanır.
- Yönetim paneli, kullanıcı hesabı ve içerik veritabanı yok. Formun servis veya sunucu üzerinden gönderilmesi içerik yönetimini veritabanına bağlamaz.
- Telefon/adres merkezi kaynaktan gösterilecek; görünür metin, footer, iletişim ve yapılandırılmış veride ayrı kopyalar tutulmayacak.
- İçerik kaynağı, doğrulama ve yayın durumu veri katmanında korunacak; ayrıntı: [CONTENT_MODEL](CONTENT_MODEL.md).
- Tasarım ve içerik kullanıcı onayına sunulan öneridir; doğrulanmamış hizmetler/iddialar yayınlanmayacak.

## Site haritası ve URL sözleşmesi

Türkçe görünen başlıklar, küçük harfli ASCII ve tireli URL'ler önerilir. Son eğik çizgi politikası Faz 1'de tek seçeneğe sabitlenir; canonical ve yönlendirmeler aynı sözleşmeyi kullanır. Taslak/boş sayfalar sitemap'e girmez.

| Rota | İçerik ve ziyaretçi amacı | Kaynak | Uygulama fazı |
| --- | --- | --- | --- |
| `/` | İşletme, hizmetler ve iletişim yoluna genel bakış | Merkezi profil + onaylı bölüm içerikleri | 2 |
| `/hakkimizda` | Asiye Örs'ün mesleki kimliği ve çalışma yaklaşımı | Onaylı biyografi, varsa izinli fotoğraf | 3 |
| `/hizmetler` | Gerçek hizmetleri karşılaştırma ve keşif | Yayımlanmış hizmet verisi | 3 |
| `/hizmetler/[slug]` | Bir hizmetin kapsamı, süreci ve ilgili sorular | Merkezi hizmet kaydı | 3 |
| `/sikca-sorulan-sorular` | Genel ve hizmete bağlı sorular | Onaylı FAQ verisi | 3 |
| `/bilgi-merkezi` | Bilgilendirici makaleler/blog listesi | Markdown yazılar | 4 |
| `/bilgi-merkezi/[slug]` | Tarihli, kaynaklı mesleki bilgi | Onaylı Markdown içerik | 4 |
| `/duyurular` | Güncel duyurular listesi | Markdown duyurular | 4 |
| `/duyurular/[slug]` | Kaynak ve geçerlilik tarihi görünen duyuru | Onaylı Markdown içerik | 4 |
| `/vergi-takvimi` | Dönem/kapsam ve resmî kaynağıyla yükümlülükler | Ayrı doğrulanmış takvim veri katmanı | 4 |
| `/iletisim` | Telefon, adres, form ve doğrulanmış diğer kanallar | Merkezi profil + sunucu/servis | 5 |
| `/gizlilik-politikasi` | Gerçek veri işleme ve üçüncü taraflar | İncelenmiş hukuk/işletme metni | 5 |
| `/kvkk-aydinlatma-metni` | Form/iletişim kapsamındaki aydınlatma | Gerçek veri akışına uygun onaylı metin | 5 |
| `/sitemap.xml`, `/robots.txt` | Tarama ve indeksleme rehberi | Yalnız yayımlanmış kayıtlar | 6 |

`/blog` yerine tek bilgi merkezi rotası kullanılır; aynı yazı iki ayrı URL'de çoğaltılmaz. Ayrı bir döviz sayfası şu aşamada gerekli görülmedi; kaynaklı bir bilgi bileşeni planlandı. İlçe adı değiştirilerek oluşturulan yerel giriş sayfaları yok.

### Hizmet sayfası adayları

İşletmenin sunduğu hizmetler teyit edilince etkinleştirilebilecek adaylar: `muhasebe-ve-mali-musavirlik`, `vergi-danismanligi`, `sirket-kurulusu`, `e-fatura-ve-e-donusum`. Bunlar kesin hizmet beyanı değildir. Henüz onaylanmayan slug için sayfa, kart veya schema üretilmez.

## Ana sayfa bölüm akışı

Referanstan doğrulanabilen genel organizasyon [REFERENCE_ANALYSIS](REFERENCE_ANALYSIS.md) içinde kayıtlıdır. Aşağıdaki sıra yeni proje için öneridir; gerçek içerik sayısına göre sadeleştirilir:

1. Header: işletme kimliği, ana navigasyon ve telefon.
2. Hero: Seydişehir odağı, mesleki unvan ve anlaşılır iletişim eylemi.
3. Onaylı hizmetlere genel bakış.
4. Kurumsal özet ve çalışma yaklaşımı; gerçek bir biyografi bağlantısı.
5. Tercih nedenleri: doğrulanabilir süreç nitelikleri; başarı/puan sayaçları yok.
6. Çalışma süreci: ilk görüşme, ihtiyaç değerlendirme, belgelerin düzenlenmesi ve takip; kesin akış işletmeyle teyit edilir.
7. Vergi takvimi özeti; kapsam/kaynak/güncellik bilgisiyle.
8. Duyurular ve bilgi merkezinden yayımlanmış son içerikler.
9. SSS özeti ve iletişim alanı.
10. Footer: tutarlı NAP, navigasyon ve hukuk metinleri. Döviz bilgi alanı ancak Faz 4'te veri kararı olumluysa, ana görevi gölgelemeyen konumda.

Bir bölümün kaydı yoksa boş vitrin, örnek mükellef yorumu veya sahte duyuru gösterilmez. Gelecek fazın bölümleri mevcut fazda çalışırmış gibi sunulmaz.

## Bileşen mimarisi

| Katman | Sorumluluk | Önerilen öğeler |
| --- | --- | --- |
| `app` | Rota, layout, metadata, not-found ve hata sınırları | İnce sayfa dosyaları; veri ve sunumun birleştirilmesi |
| `components/layout` | Site genelindeki yapı | `SiteHeader`, `MobileNavigation`, `SiteFooter`, `SkipLink` |
| `components/ui` | Tekrar kullanılan görsel temel | `Button`, `Container`, `Card`, `FormField`, `StatusMessage` |
| `components/sections` | Sayfa bölüm düzenleri | `Hero`, `ServiceOverview`, `ProcessSteps`, `ContactSummary` |
| `components/content` | Yazı ve liste sunumu | `ArticleCard`, `ContentBody`, `Breadcrumbs`, `FaqList` |
| `components/data` | Kaynaklı zaman duyarlı bilgi | `TaxCalendarSummary`, `ExchangeRates`, `DataFreshness` |
| `components/contact` | Form ve kanal etkileşimleri | `ContactForm`, `ContactLinks`, isteğe bağlı `MapPanel` |
| `config` ve `content` | Gerçek işletme/içerik kayıtları | Profil, hizmet, FAQ, takvim |
| `lib/content` | Okuma, sıralama ve doğrulama | Slug, tarih, şema, yayın durumu ve ilişkiler |
| `lib/data` | Dış kaynaktan veri sınırı | TCMB/takvim adaptörleri, önbellek ve güncellik |
| `lib/seo` | Tutarlı metadata ve schema | URL üretimi, AccountingService, breadcrumb |

Sayfalar doğrudan dış veri sağlayıcısına bağlanmaz; adaptörlerin normalize ettiği veri biçimini kullanır. Böylece kaynak değişikliği içerik şemasını ve görünümü yeniden yazmayı gerektirmez.

## Planlanan dosya organizasyonu

**Aşağıdaki ağaç yalnızca planlamadır. Faz 0'da bu uygulama dosyaları veya klasörleri oluşturulmaz.** Gerekli dosya, ilgili fazın açık onayından sonra eklenir.

```text
PROJECT_PLAN.md
docs/
  REFERENCE_ANALYSIS.md
  BUSINESS_PROFILE.md
  SEO_STRATEGY.md
  DESIGN_SYSTEM.md
  SITE_ARCHITECTURE.md
  CONTENT_MODEL.md
  reports/FAZ-XX-RAPOR.md
src/
  app/
    layout.tsx
    globals.css
    page.tsx
    hakkimizda/page.tsx
    hizmetler/page.tsx
    hizmetler/[slug]/page.tsx
    sikca-sorulan-sorular/page.tsx
    bilgi-merkezi/page.tsx
    bilgi-merkezi/[slug]/page.tsx
    duyurular/page.tsx
    duyurular/[slug]/page.tsx
    vergi-takvimi/page.tsx
    iletisim/page.tsx
    gizlilik-politikasi/page.tsx
    kvkk-aydinlatma-metni/page.tsx
    not-found.tsx
    robots.ts
    sitemap.ts
  components/
    layout/
    ui/
    sections/home/
    content/
    data/
    contact/
  config/business.ts
  content/
    services.ts
    faqs.ts
    tax-calendar/
  lib/
    content/
    data/
    seo/
content/
  articles/
  announcements/
public/
  images/
  fonts/
```

Paket/yapılandırma dosyalarının kesin adları seçilecek sürümlere göre Faz 1'de belirlenir. İletişim API rotası yalnız sunucu çalışma modeli seçilirse Faz 5'te eklenir. Gereksiz yardımcı katmanlar/soyutlamalar baştan üretilmez.

## Statik üretim ve dinamik işlevlerin ayrımı

**Öneri:** Statik içeriklerin build sırasında üretildiği, ihtiyaç duyulan form/veri uç noktalarını destekleyen Next.js çalışma modeli. Statik sayfa üretimi bütün projenin zorunlu olarak `output: export` kullanacağı anlamına gelmez.

Tam statik export'ta istek anında çalışan sunucu yetenekleri sınırlıdır; formun ayrı hizmete taşınması ve kur güncellemeleri için farklı yenileme akışı gerekir. Bu nedenle form/veri ihtiyacı ve hosting kararı netleşmeden export modu seçilmez. Dayanak: [Next.js static export kılavuzu ve desteklenmeyen özellikler](https://nextjs.org/docs/app/guides/static-exports).

| İşlev | Önerilen üretim/yenileme | Arıza veya eksik veri davranışı |
| --- | --- | --- |
| Profil/hizmet/SSS | Onaylı dosyalar → build → statik sayfa | Kritik kimlik/format hatası build kontrolünde durur; opsiyonel eksik alan gösterilmez |
| Yazı/duyuru | Yalnız yayınlanabilir kayıtlar için parametre üretimi | Taslak/gelecek tarih/olmayan slug 404; listelerde görünmez |
| Vergi takvimi | Dosya tabanlı doğrulanmış kayıt; uzatma sonrası yeniden build | Son kontrol ve kapsam görünür; eksiklikte resmî kaynağa yönlendirme |
| Döviz | Faz 4'te seçilecek sunucu adaptörü ve sınırlı önbellek ya da tarihli dosya | Son başarılı tarihli veri; eskiyse uyarı; veri yoksa değer gösterilmez |
| Form | Faz 5'te sunucu uç noktası veya seçilen dış servis | Hata/yeniden deneme; başarılı işlem teyidi olmadan başarı mesajı yok |
| Harita/WhatsApp | Doğrulanmış konum/kanal ile dış bağlantı; gömme opsiyonel | Teyit yoksa ilgili özellik etkinleştirilmez; telefon/adres kullanılabilir |

Önbellek süresi, veri tazeliği eşiği ve sağlayıcı limitleri Faz 4'te gerçek kaynağa göre kararlaştırılır; otomatik güncelleme kurulmuş gibi varsayılmaz. Vergi tarihleri kaynaktan alındıktan sonra mesleki kontrol olmadan otomatik doğru ilan edilmez.

## Metadata, hata ve yayın kuralları

Metadata her sayfada benzersiz başlık/açıklama, onaylı canonical ve uygun sosyal paylaşım bilgisi içerecek. Statik metadata ve veri temelli `generateMetadata`, [Next.js Metadata API](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) temelinde planlanır. Detaylar: [SEO_STRATEGY](SEO_STRATEGY.md).

- Yayımlanmış slug listesi sayfa üretimi, sitemap ve iç bağlantılar için tek kaynaktan türetilecek.
- 404 sayfası gerçek 404 yanıtı verecek; geçersiz slug ana sayfaya sessizce yönlendirilmeyecek.
- Arşivlenmiş yazıda tarih ve geçerlilik bağlamı korunacak; kaldırmada uygun 404/410 veya gerçek karşılığa yönlendirme değerlendirilecek.
- Önizleme/test ortamları indekslenmeyecek; üretim robot kuralları yayın kontrol listesinde ayrı doğrulanacak.
- Analytics, çerez, gömülü harita veya başka üçüncü taraf hizmetler kendiliğinden eklenmeyecek; gerçek ihtiyaca ve veri tercihlerine göre karar verilecek.
- Sunucu sırları yalnız sunucuda; form/vergi kaydı için kimlik bilgisi veya hassas müşteri verisi içerik deposuna yazılmayacak.

## Faz 1 öncesi açık kararlar

1. Tasarım sistemi ve renk/font önerisinin kabulü.
2. Next.js destekli barındırma veya tam statik + ayrı servis modeli; maliyet/çalışma gereksinimleri Faz 1'de değerlendirilecek.
3. Node.js, paket yöneticisi ve güncel uyumlu sürümler; bu belgede sürüm sabitlenmedi.
4. Gerçek profil varlıkları, sunulan hizmetler ve içerik sorumlusu. Bunlar ilgili sonraki fazdan önce tamamlanabilir; eksik olması Faz 0'da uydurma veri üretme gerekçesi değildir.

## Kaynak ve doğrulama kapsamı

Üç Next.js resmî sayfası 28 Ekim 2026 tarihinde okundu. Kaynaklar çalışma modeli önerisini destekler; yerel uygulama kurulmadığından çalışma zamanı/build uyumluluğu bu fazda test edilmedi. Referansın tarayıcı veya mobil görünümüne ilişkin kanıt bu belge tarafından üretilmedi; ilgili erişim sınırları referans analizinde belirtilir.
