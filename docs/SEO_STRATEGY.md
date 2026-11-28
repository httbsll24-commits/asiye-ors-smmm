# Asiye Örs SMMM — SEO Stratejisi

Belge tarihi: **28 Ekim 2026** · Kapsam: **Faz 0 planı; uygulama ve yayın yapılmadı**

## Hedef ve öncelik

Birincil hedef, Seydişehir'de mali müşavir arayan işletmelere hizmet kapsamını ve doğru iletişim bilgilerini sunmaktır. İkinci öncelik, işletmenin gerçekten hizmet verdiğini doğruladığı çevre ilçelerdir. Konya geneli sonraki büyüme hedefidir. Kullanıcının hedeflediği konumlar, otomatik olarak doğrulanmış hizmet bölgesi sayılmaz.

Google yerel sonuçları alaka, mesafe ve bilinirlik gibi etkenlerle açıklar; bu nedenle plan sıralama garantisi içermez. Doğru işletme bilgisi, yararlı içerik ve kullanıcı deneyimi birlikte ele alınacaktır. [Google yerel sıralama rehberi](https://support.google.com/business/answer/7091?hl=tr)

Bu fazda anahtar kelime hacmi, zorluk puanı, rakip trafik tahmini veya mevcut sıralama ölçülmemiştir. Aşağıdaki eşleme kullanıcı brifindeki arama niyetlerine dayanır.

## Arama niyeti ve sayfa eşlemesi

| Öncelik | Arama niyeti / örnek sorgu | Planlanan ana sayfa | İçerik ve yayın koşulu |
| --- | --- | --- | --- |
| P0 | Seydişehir mali müşavir, Seydişehir muhasebeci, Seydişehir SMMM | `/` | Kimlik, yerel hizmet özeti, onaylı iletişim bilgileri; ana ticari niyet tek sayfada toplanır |
| P0 | Asiye Örs, Asiye Örs SMMM | `/hakkimizda` ve `/iletisim` | Gerçek biyografi, mesleki unvan, adres ve iletişim; deneyim proje sahibi beyanı olarak kontrol edilir |
| P1 | Seydişehir muhasebe bürosu, muhasebe hizmetleri | `/hizmetler` ve ilgili `/hizmetler/[slug]` | Hizmetlerin somut kapsamı, kimlere uygun olduğu ve iletişim adımı; kesin hizmet listesi onaylanacak |
| P1 | Seydişehir vergi danışmanlığı | `/hizmetler/vergi-danismanligi` adayı | İşletme bu hizmeti verdiğini onaylarsa açılır; kişiye özel vergi sonucu veya tasarruf garantisi verilmez |
| P1 | Seydişehir şirket kuruluşu | `/hizmetler/sirket-kurulusu` adayı | Hizmet onayı ve uzman incelemesi sonrası; süreç özeti, değişebilen bilgilerde tarih ve resmî kaynak |
| P1 | Seydişehir e-fatura danışmanlığı | `/hizmetler/e-fatura-ve-e-donusum` adayı | Kesin kapsam onayı sonrası; güncel teknik ve mali koşullar resmî kaynakla kontrol edilir |
| P1 | Vergi takvimi, beyan ve ödeme tarihleri | `/vergi-takvimi` | Dönem, kaynak, son kontrol tarihi, güncelleme ve uzatma yönetimi; doğrulanmamış tarih yayınlanmaz |
| P1 | Muhasebe ve işletme süreçlerine ilişkin bilgilendirici sorular | `/bilgi-merkezi/[slug]` | Her yazı tek soruyu yanıtlar; uzman kontrolü, kaynak ve güncelleme tarihi bulunur |
| P1 | Güncel işletme duyuruları / resmî gelişmelerin açıklaması | `/duyurular/[slug]` | Özgün özet, kaynağa bağlantı, yayın/geçerlilik tarihi; eski duyurular açıkça tarihlenir |
| P1 | İlk görüşme, çalışma biçimi ve iletişim hakkında ortak sorular | `/sikca-sorulan-sorular` | Gerçek işletme süreçleri onaylandıktan sonra; hizmet sayfalarıyla bağlantılı, kısa yanıtlar |
| P2 | Teyit edilen çevre ilçelerde hizmet arayanlar | Önce mevcut hizmet/iletişim içeriği | İlçe adı listesi teyit edilmeden eklenmez. Ayrı sayfa ancak özgün, gerçek yerel fayda ve içerik varsa ayrıca değerlendirilir |
| P2 | Konya mali müşavir, Konya muhasebe hizmetleri | Önce `/hizmetler` ve `/hakkimizda` | Seydişehir/Konya ilişkisi doğal biçimde açıklanır; Konya merkez ofisi veya doğrulanmamış kapsam iddiası kurulmaz |

Slug'lar taslak öneridir; nihai sayfa envanteri [SITE_ARCHITECTURE.md](SITE_ARCHITECTURE.md) ile eşleştirilir. Henüz onaylanmamış hizmetlere ait sayfalar, boş şablonlar ve taslak yazılar yayına veya sitemap'e eklenmez.

`/gizlilik-politikasi` ve `/kvkk-aydinlatma-metni`, arama trafiği için hizmet sayfası olarak kullanılmaz; gerçek veri işleme sürecine göre uzman tarafından incelenmiş bilgi sunar. İndeksleme tercihleri yayın kapsamıyla birlikte Faz 6'da kararlaştırılır.

## Yerel içerik ilkeleri

- İlçe adı değiştirerek aynı metni çoğaltma, alakasız konum listeleri ve anahtar kelime yığma yapılmaz. Google'ın geçiş sayfası ve anahtar kelime doldurma politikaları bu yaklaşımın dayanağıdır. [Google spam politikaları](https://developers.google.com/search/docs/essentials/spam-policies)
- Bir hizmet sayfası; gerçek hizmet kapsamı, izlenen genel süreç, gerekli ilk bilgiler, ilgili sorular ve iletişim adımıyla hazırlanır. Vergi oranı, eşik ve süre gibi değişken bilgiler kaynaksız yazılmaz.
- Bilgi merkezi için aday konular: “İlk mali müşavir görüşmesine nasıl hazırlanılır?”, “Şirket kuruluşunda mali müşavirle hangi konular görüşülür?”, “E-belge süreçlerinde işletmenin hazırlaması gereken bilgiler”. Bunlar içerik önerisidir; bu fazda yayın metni hazırlanmaz.
- Her bilgilendirici içerikte yazar veya inceleyen, kaynak, yayın tarihi ve gerçek değişiklik varsa güncelleme tarihi bulunur. Uzmanlık ve başarı iddiaları kanıtlanır. Kullanıcıya yararlı, özgün ve uzman kontrolünden geçen içerik tercih edilir. [Google yararlı içerik rehberi](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Yorumlar, puanlar, müşteri logoları ve vaka örnekleri gerçeklik ve kullanım izni olmadan eklenmez. Referans sitenin içerikleri yeniden kullanılmaz.
- Mesleki tanıtım dili, kişisel veri metinleri ve mali içerikler yayından önce güncel kurallara göre yetkin kişi tarafından kontrol edilir. Bu belge hukuk veya vergi danışmanlığı içermez.

## İşletme profili ve NAP uyumu

Ad, adres ve telefonun ana kaydı [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md) olacaktır:

| Alan | Kullanılacak değer | Durum |
| --- | --- | --- |
| Ad | Asiye Örs SMMM | Proje sahibi beyanı; tabela/GBP eşleşmesi ayrıca kontrol edilecek |
| Telefon | 0530 976 20 90; teknik biçim `+905309762090` | **Kullanıcı tarafından doğrulandı — 28 Ekim 2026** |
| Adres | Hacıseyitali Mahallesi, 153066. Sokak No:8/6, Seydişehir/Konya | **Kullanıcı tarafından doğrulandı — 28 Ekim 2026** |

Google İşletme Profili URL'si, sahipliği, Google doğrulama durumu, harita pini ve çalışma saatleri henüz doğrulanmamıştır. Telefon ve adres için verilen kullanıcı onayı bu eksik alanları doğrulamaz.

İlgili fazda web sitesi ile profilin adı, adresi, telefonu, alan adı, çalışma saatleri ve hizmet bilgileri karşılaştırılacaktır. İşletme adına sırf arama hedeflemek için konum veya hizmet kelimeleri eklenmeyecektir. Profilde işletmenin gerçek konumu ve hizmet modeli esas alınacaktır. [Google'da işletmeyi temsil etme kuralları](https://support.google.com/business/answer/3038177?hl=tr)

Faz 0 kapsamında Google profilinde değişiklik, yorum talebi veya hesap işlemi yapılmamıştır. Dış hesap güncellemesi ayrıca yetkilendirilmiş ilgili iş kapsamında ele alınacaktır.

## Yapılandırılmış veri planı

Muhasebe işletmesi için `AccountingService` en uygun aday türdür; Schema.org hiyerarşisinde `LocalBusiness` altındadır. Gelecekte ana sayfa/iletişim sayfasındaki aynı işletme sabit `@id` ile temsil edilecektir. [Schema.org AccountingService](https://schema.org/AccountingService)

| Alan / tür | Planlanan yaklaşım |
| --- | --- |
| `@type`, `@id`, `name`, `url` | `AccountingService`, ana domaine bağlı sabit işletme kimliği, gerçek işletme adı ve çalışan canonical URL |
| `telephone`, `address` | Yalnızca kullanıcı tarafından doğrulanmış telefon ve adres; ülke `TR`, ilçe Seydişehir, il Konya |
| `areaServed` | Önce beyan edilen Seydişehir; çevre ilçeler ve Konya kapsamı gerçekten hizmet verildiği teyit edilirse |
| `geo`, `openingHoursSpecification`, `email`, `logo`, `sameAs` | İlgili bilgi doğrulanmadan eklenmez; boş veya tahminî değer yayınlanmaz |
| `Service`, `BreadcrumbList`, `Article` | Gerçek sayfa içeriğiyle eşleştiği yerlerde; hizmet sağlayıcısı aynı işletme kimliğine bağlanır |
| `review`, `aggregateRating` | İşletmenin kendisine yönelik yorumlarından zengin sonuç elde etme planı kurulmaz; sahte puan eklenmez |
| SSS | Kullanıcı ihtiyacını karşılayan görünür içerik olarak planlanır; Google'da SSS zengin sonucu vaat edilmez |

Google'ın yönergesine göre görünür sayfa ile işaretleme tutarlı tutulacak, uygun alanlar Rich Results Test ile ve tür sözlüğü Schema.org doğrulayıcısıyla denetlenecektir. İşaretleme gösterim veya sıralama garantisi değildir. [Google LocalBusiness rehberi](https://developers.google.com/search/docs/appearance/structured-data/local-business)

## Teknik SEO gereksinimleri

1. **Tarama ve sunum:** İçerik ağırlıklı sayfaları önceden oluştur; anlamlı HTML başlıkları, `lang="tr"`, açıklayıcı bağlantılar ve erişilebilir navigasyon kullan. Temel içerik yalnızca tarayıcıdaki JavaScript'e bağlı kalmasın.
2. **Metadata:** Her indekslenebilir sayfa için özgün başlık, açıklama, canonical ve uygun paylaşım verisi planla. Taslak ana sayfa başlığı: “Seydişehir Mali Müşavir | Asiye Örs SMMM”. Başlık uzunlukları editoryal rehber olarak kullanılacak; sabit karakter sayısı sıralama kuralı sayılmayacak.
3. **Tek URL politikası:** HTTPS ve `https://asiyeorssmm.com.tr` ana adresi hedefle; www, HTTP ve sondaki eğik çizgi davranışını barındırmada tutarlı belirle. Yönlendirme, canonical ve sitemap çelişmesin. [Google canonical rehberi](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
4. **Sitemap ve robots:** Yalnızca yayımlanan, 200 yanıtlı ve canonical içerikler sitemap'e girsin. Gerçek içerik değişikliğine dayalı `lastmod` kullan. API, taslak ve sonuç sayfaları sitemap'e girmez. Hazırlık ortamı erişim korumasıyla sınırlandırılır; yalnızca robots engeli indeks gizliliği yöntemi sayılmaz.
5. **Hata davranışı:** Olmayan slug 404; kalıcı taşınan içerik uygun kalıcı yönlendirme; boş içerikle 200 dönen sayfalar oluşturulmaz. İç bağlantı ve yönlendirme zincirleri kontrol edilir.
6. **Görseller:** Kullanım izinli görseller, anlamlı alternatif metin, ayrılmış boyutlar, uygun sıkıştırma ve ekran boyutuna göre sunum. İlk ekran dışındaki ağır medya ertelenir.
7. **Performans:** Saha verisinde mobil ve masaüstü için 75. yüzdelikte hedefler: LCP ≤2,5 saniye, INP ≤200 ms, CLS ≤0,1. Yayın öncesi laboratuvar ölçümleriyle iyileştirme yapılır; Lighthouse puanı gerçek kullanıcı INP ölçümü yerine geçmez. [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals), [ölçüm eşikleri](https://web.dev/articles/defining-core-web-vitals-thresholds)
8. **Dinamik veriler:** Kurların kaynak/zaman ve hata durumu, takvimin dönem/doğrulama tarihi görünür olacak; bozuk dış veri ana içeriği engellemeyecek. Sık yenilenen bileşenler gereksiz sayfa çoğaltmayacak.
9. **Güvenlik ve mahremiyet:** Form, harita ve ölçüm araçları ilgili fazda veri minimizasyonu ve uzman tarafından incelenmiş aydınlatma/tercih yaklaşımıyla uygulanacak. İletişim formu mesajları veya telefon numaraları analiz olaylarına gönderilmeyecek.

## Ölçüm planı ve fazlara dağılım

| Faz | SEO çalışması | Kanıt / kabul ölçütü |
| --- | --- | --- |
| 1 | Metadata temeli, URL politikası, içerik doğrulama yapısı | Onaylanan mimariyle tutarlı yapı; sürümler kurulum sırasında güncel resmî belgelerden seçilir |
| 2 | Ana sayfa kimliği, yerel niyet, telefon ve adres tutarlılığı | Görünür NAP kaydı işletme profiliyle aynı; anlamlı başlık hiyerarşisi |
| 3 | Onaylı hizmet içerikleri, kurumsal sayfa ve iç bağlantılar | Her hizmet gerçek kapsamı anlatır; doğrulanmamış başarı/bölge iddiası yok |
| 4 | Bilgi merkezi/duyurular, tarih-kaynak disiplini, takvim | Taslaklar dışarı kapalı; güncel resmî kaynak ve son kontrol tarihi kayıtlı |
| 5 | İletişim dönüşümleri ve doğrulanmış harita/WhatsApp | Yanlış hedef yok; form başarı olayı yalnızca gerçek kabul sonrası; kişisel içerik ölçüme dahil değil |
| 6 | Metadata, canonical, schema, sitemap, robots, performans denetimi | 200/404/yönlendirme ve işaretleme kontrolü; sayfa şablonlarında erişilebilirlik ve laboratuvar raporu |
| 7 | Yayın kontrolü ve Search Console hazırlığı | Yayında `noindex` kalmaması; HTTPS/DNS, sitemap ve gerçek canonical testleri; sahiplik erişimi kullanıcı tarafından sağlanır |

Yayın sonrasında yetkili erişim sağlanırsa Search Console sorgu/sayfa performansı ve indeksleme durumu izlenir. Telefon tıklaması, doğrulanmış WhatsApp tıklaması ve başarılı form gönderimi ayrı olay olarak değerlendirilebilir; tıklama gerçek müşteri veya tamamlanan görüşme sayılmaz. Ölçüm sağlayıcısı henüz seçilmemiştir. İlk dönem için sayısal trafik/müşteri vaadi verilmez; gerçek başlangıç verisi toplandıktan sonra hedefler belirlenir. Yeni takip sistemi bu fazda kurulmaz.

## Yayın öncesi kontrol listesi

- [ ] Hizmet ve bölge iddiaları işletme sahibi tarafından doğrulandı.
- [ ] Telefon ve adres tüm görünür alanlarda tek kaynaktan geliyor.
- [ ] Google profil URL'si, saatler, pin ve hesap durumu ilgili kayıtlarla kontrol edildi.
- [ ] Her sayfanın arama niyeti, başlığı, açıklaması ve canonical adresi uygun.
- [ ] Yapılandırılmış veri görünür içerikle aynı; tahminî alan ve sahte değerlendirme yok.
- [ ] Sitemap yalnızca yayınlanmış canonical URL'leri içeriyor; hazırlık ayarları yayına taşınmadı.
- [ ] Mali içerikler uzman kontrolünden geçti; kaynak ve güncellik bilgisi var.
- [ ] Mobil gezinme, gerçek bağlantılar, 404 ve form durumları doğrulandı.
- [ ] Laboratuvar performans raporu alındı; saha verisinin bulunabilirliği ayrıca raporlandı.

Bu kontrol listesi gelecekteki uygulama/yayın kabul koşullarını tanımlar. Faz 0 sonunda uygulanmış veya test edilmiş sayılmaz.

## Araştırma kapsamı

Kaynaklar 28 Ekim 2026 tarihinde incelenmiştir. Resmî Google ve Schema.org belgeleri strateji için kullanılmıştır. İşletme araştırmasındaki oda erişimi ve Google profilini eşleştirme sınırları [BUSINESS_PROFILE.md](BUSINESS_PROFILE.md) içinde kaydedilmiştir. Gerçek site, Search Console, Google profil hesabı ve sıralama verileri bu fazda denetlenmemiştir.
