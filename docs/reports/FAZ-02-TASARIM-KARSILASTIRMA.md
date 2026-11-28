# Faz 2 — Onaylı tasarım ile uygulamanın karşılaştırılması

Tarih: **29 Ekim 2026 — Europe/Istanbul**  
Revizyon: **R2**  
Durum: **ONAY BEKLİYOR**

## Referans ve karşılaştırma yöntemi

Referans, kullanıcının son sohbet mesajında paylaştığı mavi + altın ana sayfa görselidir. İlk talimatta adı geçen `design-reference/faz2-approved.png` projede bulunmadı; kullanıcı daha sonra görseli doğrudan sağladı. Bu sohbet görseli açılarak incelendi; orijinal dosyanın yerelde bulunduğu varsayılmadı.

Karşılaştırma; referanstaki bölüm sırası, sütun oranları, görsel hiyerarşi, Header/Hero/panel, kart yoğunluğu ve Footer üzerinden yapıldı. Son production build'in masaüstü/mobil PNG'leri açılıp görsel olarak incelendi. Aynı kaynak dosyalar ve doğrulanmış içerikler bulunmadığından otomatik piksel farkı veya “%100 birebir” sonucu üretilmedi. Kullanıcının tasarım kabulü henüz alınmadı.

## Onaylı kompozisyon ve uygulanan bileşenler

| Sıra / alan | Referansın belirgin özelliği | R2 uygulaması ve kalan fark |
| --- | --- | --- |
| 1. Header | İnce lacivert üst bant; beyaz ana bar; marka, sekiz menü, altın CTA | Üst bant 26 px, ana bar en az 64 px; merkezi marka/unvan/telefon; sekiz çalışan hedef. Tam masaüstü menü ≥1280 px, dar ekranda dialog. Referanstaki açılır menü okları yerine doğrudan çalışan bölüm bağlantıları |
| 2. Hero | Solda üç satırlı yerel başlık, altın vurgu, iki CTA, üç küçük özellik; şehir/dağ atmosferi | Aynı iki sütunlu kompozisyon; birincil telefon, ikincil hizmet yaklaşımı hedefi. Altın metin erişilebilir koyu amber. Yeni temsili fotoğraf ve okunabilirlik için açık katman; referanstaki soluk geometrik parçalar birebir aktarılmadı |
| 3. Mali panel | Koyu mavi kutu, dört küçük kart, üç vurgu kartı, ay çizgisi, üç bilgi satırı | `FinancialOverview`: aynı blok sırası; 5 yıl, yerel büro ve doğrudan görüşme. “Genel bilgilendirme görünümü” ve temsili panel açıklaması. 12 ay eşit/nötr; yeşil tamamlandı veya canlı mali durum yok |
| 4. Döviz şeridi | TCMB / USD / EUR / GBP ve sağda tüm kurlar alanı | `ExchangeRatesStrip`: dekoratif bayraklar, para birimi kodları, em dash ve veri bekleme metni. Tüm kurlar düğmesi kapalı; rakam veya dış veri isteği yok |
| 5. Hızlı kartlar | Açık mavi yuvarlak ikonlu dört yatay kart | `QuickInformation`: aynı dört kartlı yerleşim; hizmet taahhüdü yerine görüşme/kimlik/iletişim bilgileri |
| 6. Güncel bilgiler | Ortak başlık, solda takvim ve sağda duyurular; ince sınırlar ve açık yüzeyler | `UpcomingInformation`: iki sütunlu kartlar, başlık ikonları ve boş durum alanları. Referanstaki XX tarih rozetleri/örnek haberler yerine açıklama ve dekoratif çizgiler. “Bilgi Merkezi” bu birleşik alana gider |
| 7. Hizmetler | Altı kart, 3 sütun × 2 satır; mavi ikon ve altın numara | `ServiceOverview`: altı şablon ve 3×2 CSS hazır. Merkezi hizmet kaydı `pending` olduğundan görünür kart **0**; genel görüşme çağrısı var. En büyük içerik farkıdır ve kullanıcının açık veri doğrulama kuralından kaynaklanır |
| 8. Hakkımızda | Solda kurumsal özet/özellikler, sağda belge fotoğrafı ve 5 yıl rozeti | `AboutSection`: yatay yerleşim, dört mikro özellik, yeni temsili belge/kalem fotoğrafı ve altın rozet. Gerçek büro veya portre kullanılmadı |
| 9. Neden Biz | Dört yatay kart; yuvarlak mavi ikonlar | `WhyUsSection`: dört kart; merkezi unvan, konum ve görüşme çağrısı. Doğrulanmamış rekabet üstünlüğü/süreç vaadi yerine somut iletişim metinleri |
| 10. Görüşme süreci | Dört yatay adım, altın numara/ikon ve bağlantı okları | `ProcessSection`: aynı dört adımlı düzen. Kesin iş kabulü/teslimat prosedürü yerine ilk görüşme önerileri. Mobilde tek sütun, oklar gizli |
| 11. İletişim şeridi | Tam genişlik lacivert, altın ikon/arama butonu, telefon | `ContactBand`: aynı hiyerarşi; merkezi telefon. Referanstaki sağdaki küçük dekoratif fotoğraf yok |
| 12. SSS | Başlık solda, iki sütunlu altı satır sağda | `FaqSection`: altı native `details/summary`, ok/plus ikonları. Teyitli kimlik/adres/telefon/deneyim ve genel görüşme soruları; gerçek klavye etkileşimi |
| 13. İletişim | Tanıtım, küçük form, ofis/adres ve harita alanı | `ContactSummary`: masaüstünde üç alan; ayrı `ContactFormPreview` devre dışı fieldset. Gönderim etkin değil açıklaması; map yerine “Harita henüz sunulmuyor”. Gerçek konum çizimi/iframe yok |
| 14. Footer | Koyu lacivert, dört sütun, ince alt satır | Merkezi işletme bilgileri ve iki altkolonlu kompakt menüler. Gerçek logo sağlanmadığından yazı temelli marka/dekoratif simge; doğrulanmamış hizmet, sosyal ve hukuk bağlantıları yok |

Bölüm sırası korunur. Önceki sade kemer illüstrasyonlu Hero ana sayfadan çıkarıldı; kaynak SVG dosyası silinmedi.

## Renk, tipografi, boşluk ve responsive kararları

- Mevcut `docs/DESIGN_SYSTEM.md` ve 19 merkezi CSS tokenı korunur: ana mavi `#163A70`, hover `#214D8A`, koyu panel/şerit `brand-active`, açık mavi `#EAF2FB`, altın `#C89B3C`, açık sayfa `#F7FAFC`.
- Açık yüzeylerde altın metin yerine kontrastı yeterli `accent-text`; altın düğmelerde koyu metin. Referanstaki beyaz/altın metin eşleşmeleri düşük kontrastla kopyalanmadı.
- Yerel Inter Variable kullanılır; Türkçe karakterler aynı dosyada. Ana başlık masaüstünde yaklaşık 42 px, bölüm başlıkları 20–24 px. Küçük kartlar, ince sınırlar ve ölçülü köşe yuvarlaklıkları referansın yoğunluğunu izler.
- Header/Hero iç alanı 1088 px, diğer genel alanlar en çok 1200 px. İlk tarayıcı görüntüsünde fazla yüksek kalan Footer yeniden sıkıştırıldı.
- Hero ≥768 px iki sütun; 320/375 px tek sütun ve panel metnin altında. Hızlı/Neden Biz/adım kartları ≥1024 px dört sütun; takvim/duyuru ve SSS ≥640 px iki sütun. Bekleyen hizmet şablonları ≥1024 px üç sütun.
- Mobile metin/odak ve dokunma alanları korunur. Bu nedenle referansın görselinde sıkıştırılmış bazı satırların yüksekliği aynı değildir. Hizmetler gizli ve açıklamalar farklı olduğundan toplam sayfa uzunluğu referansla eşit değildir.

## Ertelenen veri ve özellikler

| Konu | R2 durumu | Sonraki yetkili faz |
| --- | --- | --- |
| Gerçek hizmet kapsamı | Doğrulama bekliyor; altı kart gizli | Faz 3, kullanıcı teyidi ve geçiş onayıyla |
| Biyografi/hizmet/ayrı SSS sayfaları | Oluşturulmadı; mevcut bağlantılar fragment | Faz 3 |
| Kur, takvim, duyuru ve bilgi içerikleri | Açıklamalı boş durum; canlı entegrasyon yok | Faz 4 |
| Mesaj gönderimi | `form` veya uç nokta yok; devre dışı görsel önizleme | Faz 5 |
| Harita/WhatsApp/e-posta/saat | Konum/kanallar uydurulmadı; WhatsApp kapalı | Faz 5 ve gerçek veri teyidi |
| Yayın/SEO/performance kapsamlı denetimi | Yerel önizleme/noindex; yayın yapılmadı | Faz 6–7 |

Bunlar uygulama için yeni izin sayılmaz. Faz 3–7 **BEKLEMEDE**.

## Gerçek tarayıcı kanıtları ve sonuçlar

Son R2 kaynakları için TypeScript, sıfır uyarılı ESLint, production build ve mevcut **13/13** test geçti. Chrome **156.0.8078.73**, `http://127.0.0.1:3001` production sunucusunda kullanıldı.

- **320 / 375 / 768 / 1024 / 1440 CSS px:** taşma yok; doğru mobil/masaüstü menüsü ve görünür CTA hedefleri.
- **375×500 px:** kaydırılabilir menüde Tab/Shift+Tab ilk↔son sarma odağı görünür alanda; Escape ile açan düğmeye dönüş.
- Altı SSS'de Enter/Space; skip link/main odağı; bölüm hedefine odak ve masaüstüne geçerken menünün kapanması geçti.
- Tek H1/Header/main/Footer; tekrar ID, bozuk fragment, boş href ve olmayan yerel rota yok.
- Altı `tel:+905309762090` hedefi; merkezi adres eşleşiyor. Gerçek telefon araması başlatılmadı.
- Panelin temsili etiketi ve 12 ayı; finansal tutar/ilerleme yokluğu; veri boş durumları; pending hizmetlerin DOM'da bulunmaması; aktif form ve iframe olmaması geçti.
- Yerel font ve resimler; üçüncü taraf istek, hydration/konsol/çalışma zamanı hatası yok.
- Mevcut sRGB testleri 19 token ve 21 oranı doğrular. Bu kapsam tek başına tam WCAG sertifikası değildir.

Görsel incelemede önceki fazla yüksek Footer düzeltildi; Windows'ta harf görünen emoji bayraklar dekoratif SVG işaretlerine dönüştürüldü. Telefon CTA'sının sıkıştırma sonrası hedef yüksekliği yeniden 44 px'e çıkarıldı; son build ve UI testi tekrar geçti.

**Yapılmayanlar:** Nicel piksel kıyası, gerçek Android/iOS cihazı, Safari/Firefox, sesli ekran okuyucu, Lighthouse/saha ölçümü, gerçek veri entegrasyonu ve teslimat testleri. Tasarımın son kabulü kullanıcıya aittir.

### Kalıcı çıktılar

- [Masaüstü tam sayfa — 1440 px](assets/faz-02/desktop-1440.png), 1440×2535 px.
- [Mobil tam sayfa — 320 px](assets/faz-02/mobile-320.png), 320×6706 px.
- [Açık mobil menü — 375 px](assets/faz-02/mobile-menu-375.png).
- [Son R2 tarayıcı kontrol sonucu](assets/faz-02/r2-ui-results.json).

![Son R2 masaüstü](assets/faz-02/desktop-1440.png)

## Görsel varlık kaynakları ve üretim istemleri

İki görsel bu çalışma için **yerleşik imagegen aracı** ile üretildi; CLI/API kurulumu veya yeni npm paketi kullanılmadı. Referans siteden/başka işletmeden fotoğraf indirilmedi. Varlıklar kompozisyonu destekleyen özgün temsili görsellerdir; Asiye Örs'ün gerçek ofisi veya belirli bir Seydişehir manzarası olarak sunulmaz. İki çıktı da incelenip projeye kopyalandı; model adı araç çıktısında ayrıca bildirilmedi.

| Kaydedilen dosya | Ölçü / boyut | Kullanım |
| --- | --- | --- |
| [regional-landscape-r2.png](../../public/images/regional-landscape-r2.png) | 1774×887 px; 2.640.079 bayt | Dekoratif Hero, boş alt, görünür temsili görsel notu |
| [office-documents-r2.png](../../public/images/office-documents-r2.png) | 1774×887 px; 1.957.193 bayt | Hakkımızda; temsili olduğunu açıklayan alt ve görünür etiket |

### Hero için kullanılan tam istem

```text
Use case: photorealistic-natural. Asset type: wide photographic website hero backdrop, NOT a website mockup. Generate a new original representative Anatolian town and mountain landscape at warm sunset, inspired by the foothills of the Taurus mountains in southern Konya, Turkey. Red tile roofs and modest modern low-rise town buildings among green trees in the lower half; dramatic soft blue-gray mountains across the horizon; pale blue and peach lightly clouded sky in upper half. Distant elevated viewpoint. Natural editorial photography, quiet professional mood, realistic subtle textures, no hyper-saturated colors. Wide landscape composition approximately 2:1. The town and mountains occupy the center-right of the composition; the left quarter is pale airy sky and haze which can support a white fading overlay. This is an illustrative regional atmosphere, do not reproduce a specific landmark or claim a real address. No people, no text, no numbers, no logo, no UI, no chart, no watermark. Intended behind HTML copy and a navy information panel; return only the clean photo asset.
```

### Belge fotoğrafı için kullanılan tam istem

```text
Use case: photorealistic-natural. Asset type: wide horizontal photographic website about-section image, NOT a website mockup. A new original close-up editorial still-life photograph of neatly stacked white accounting papers and dark navy folders on a clean light gray desk, with a polished dark navy and silver pen lying diagonally on top. Focus on overlapping page edges and pen, soft natural daylight from a window, subtle shadows, restrained white, cool blue-gray, silver palette. The papers may have soft out-of-focus faint lines but no legible text, numbers, stamps, signatures or personal data. Landscape framing approximately 2:1, composition weighted to the right, a little empty paper/desk space to the left. Professional, premium but unpretentious. No people, no portrait, no company logos, no fake certificates, no office identity, no UI, no watermark. This is a generic representative still life and must not suggest it is the actual business office.
```

Teknik akış: HTML/CSS gerçek arayüzü üretir; görsellere metin/panel gömülmedi. Hero `Image fill + preload`, belge fotoğrafı `Image fill` ve varsayılan lazy loading; responsive `sizes` ile yerel optimizasyon. Görseller gerçek mali kayıt veya kişi içermez.

Yerel inceleme: `npm.cmd run dev -- --port 3001` → **http://127.0.0.1:3001**. Test sunucusu durduruldu; yayın yapılmadı.

**Faz 2 ONAY BEKLİYOR. Kullanıcı tasarımı görüp açık geçiş onayı vermeden Faz 3'e geçilmez.**
