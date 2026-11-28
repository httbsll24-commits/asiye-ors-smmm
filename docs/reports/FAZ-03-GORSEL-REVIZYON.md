# FAZ 3 — Görsel revizyon ve WhatsApp iletişim kaydı

Tarih: **19 Kasım 2026 — Europe/Istanbul**  
Durum: **Bu revizyon tamamlandı; Faz 3 DEVAM EDİYOR.**

Bu kayıt [ana Faz 3 raporunun](FAZ-03-RAPOR.md) ekidir. Kullanıcının ana sayfa etkileşimleri, kayan döviz şeridi, formu etkinleştirme ve sağladığı iletişim görselini referans alma talebini kapsar. “whatsapa yönlendirsin” yanıtı mevcut işletme telefonuna WhatsApp taslağı açılması için kullanım onayıdır. Faz 4 veya Faz 5 için genel geçiş yapılmadı.

## 1. Tamamlanan görevler

- Yıllık mali takip paneline sayfa girişinde kademeli görünme geçişi eklendi. On bilgi/kart bağlantısının hover ve klavye odağı belirginleştirildi; etiketleri sürekli okunabilir kaldı. On iki ay temsili zaman çizelgesi olarak korundu.
- Büyük “TCMB GÖSTERGE KURLARI” başlığı kaldırıldı. Dolar, Euro ve Sterlin alış/satışları kesintisiz kayan şerit halinde sunuldu. Duraklat/oynat kontrolü eklendi; hover ve odakta akış durur. Bülten tarihi, kaynak ve günlük gösterge kuru açıklaması korundu.
- Ana sayfa ve hizmet listesi kartlarına daha belirgin mavi yüzeyler, koyu hover/focus durumları ve görünür eylem butonları uygulandı. Hakkımızda bağlantısı da belirgin bir butona dönüştürüldü. Kullanıcı Hakkımızda için ek içerik tarifi vermediğinden içeriği korunarak bu etkileşim iyileştirmesi uygulandı.
- “Mali süreçlerinizi birlikte konuşalım” bandı ile üst mali panel aynı kurumsal maviye (`#163A70`) getirildi.
- İletişim bölümü referansın iki sütunlu yönüne göre yenilendi: koyu mavi zemin, telefon/WhatsApp kartları, geniş adres kartı ve ayrı mavi form paneli. Mobilde tek sütuna geçer.
- Altın form butonu hover veya klavye odağında beyaz zemine ve koyu mavi metne dönüşür. Telefon/WhatsApp kartları açık altın yüzeyle belirginleşir.
- Form ad/mesaj zorunlu; telefon, işletme türü ve konu isteğe bağlıdır. Konular yayımlanmış altı hizmetten gelir. Hatalar alanlarla ilişkilendirilir; odak ilk hataya gider.
- Geçerli form, `0530 976 20 90` numarası için URL kodlaması yapılmış WhatsApp mesaj taslağı açar. Kullanıcı mesajı WhatsApp'ta kendisi gönderir; otomatik açılma gerçekleşmezse gerçek devam bağlantısı gösterilir. “Mesaj gönderildi” iddiası yoktur.
- JavaScript etkinleşene kadar form kontrolleri devre dışıdır; JavaScript olmadan telefon alternatifi sunulur. SMTP, e-posta servisi, sunucu gönderim uç noktası, veri kaydı veya yeni paket eklenmedi.
- İşletme profilinde WhatsApp kullanım onayı **K5 / 19 Kasım 2026** olarak kaydedildi. Telefon/adresin 28 Ekim teyidi ve altı hizmetin **K4 / 18 Kasım** teyidi korundu. Referansın kişi, numara, e-posta ve çalışma saatleri kullanılmadı.

## 2. Oluşturulan ve değiştirilen dosyalar

Yeni uygulama ve test dosyaları:

- `src/components/sections/home/financial-overview.module.css`
- `src/components/sections/home/currency-ticker.tsx`
- `src/components/sections/home/currency-ticker.module.css`
- `src/components/contact/contact-section.tsx`
- `src/components/contact/contact-section.module.css`
- `src/components/contact/contact-form.tsx`
- `src/components/contact/contact-form.module.css`
- `src/lib/contact/whatsapp.ts`
- `tests/contact.test.ts`

Değiştirilen uygulama, test ve belgeler:

- `src/app/globals.css`
- `src/components/sections/home/financial-overview.tsx`
- `src/components/sections/home/information-areas.tsx`
- `src/components/sections/home/home-sections.tsx`
- `src/components/sections/home/home.module.css`
- `src/components/content/service-content.tsx`
- `src/components/content/service-content.module.css`
- `src/config/business.ts`
- `tests/business.test.ts`
- `docs/BUSINESS_PROFILE.md`
- `PROJECT_PLAN.md`
- `README.md`
- `.env.example`
- `docs/reports/FAZ-03-RAPOR.md`

Bu rapor ve aşağıdaki ekran görüntüleri/JSON sonuçları da oluşturuldu. Kontrol için kullanılan geçici derleme kopyaları ve HTTP kontrol scripti `.cache/` altında, uygulama kaynaklarından ayrı tutuldu.

## 3. Geliştirmeler ve teknik kararlar

Onaylı 19 renk tokenı değişmedi; yeni yüzeyler aynı mavi + altın sistemini kullanır. Gövde ve form girişleri 16 px; temel eylemler en az 44 px yüksekliğindedir. Form butonu yaklaşık 52 px'dir. Form sütunları ekran genişliği yerine panelin iç genişliğine göre açılır; dar tablet panelinde tek sütun kullanılır.

Yıllık panel yalnız CSS ile geçiş yapar. Erken klavye odağı içeriği hemen görünür kılar. Kur şeridinin görsel kopyaları `aria-hidden` ile ekran okuyucudan gizlenir; JavaScript yoksa tek sabit liste görünür. `prefers-reduced-motion` kuralları panel geçişini kapatır ve dövizleri sabit listeye dönüştürür. Forced-colors kuralları da kaynakta bulunur.

WhatsApp bağlantısı [resmî Click to Chat biçimine](https://faq.whatsapp.com/5913398998672934) göre uluslararası rakamlı numara ve kodlanmış `text` parametresi kullanır. Bağlantı hazırlamak mesaj teslimi anlamına gelmez. Form siteye kişisel veri gönderen bir API çağrısı yapmaz ve yerel depolamaya kayıt yazmaz.

Sürümler korunmuştur: Next.js **16.4.3**, React/DOM **19.3.1**, TypeScript **6.0.3**, Tailwind CSS **4.3.3**, PostCSS **8.5.32**, Lucide React **1.63.0**, ESLint **9.39.5**. `package.json` ve `package-lock.json` başlangıç hashleriyle aynıdır. TCMB/GİB sağlayıcıları, hizmet ve SSS veri kaynakları değiştirilmedi.

## 4. Test sonuçları

| Kontrol | Sonuç ve sınır |
| --- | --- |
| `npm.cmd run typecheck -- --incremental false` | Geçti; son production build'in TypeScript aşaması da geçti |
| `npm.cmd run lint` | Geçti; son kodlarda sıfır hata/uyarı |
| `npm.cmd test` | **42/42 geçti**; 11 yeni iletişim testi dahil |
| Production build | **Geçti, çıkış 0.** Son 59 uygulama/yapılandırma/varlık dosyası ayrı klasöre hashleri eşleşerek kopyalandı; derleme sonrası kaynak değişikliği 0 |
| Production HTTP | **13/13 rota kontrolü geçti.** 11 mevcut rota 200, iki olmayan rota 404; Türkçe dil, H1 ve metadata mevcut; altı hizmetin başlık/açıklamaları benzersiz |
| Gerçek tarayıcı | IAB Chromium, `http://127.0.0.1:3000` geliştirme önizlemesi; production sunucusunda görsel tarayıcı testi yapılmadı |
| Responsive | 320, 375, 768, 820, 1024 ve 1440 px kontrol edildi; yatay sayfa taşması görülmedi. 820 ve 1024 px dar form paneli tek sütun; 768 px geniş mobil panel ve 1440 px masaüstü paneli iki sütun |
| Panel / kur şeridi | 10 panel bağlantısı ve 12 ay görüldü; giriş CSS animasyonu 0,64 sn. Kur akışının hareketi, duraklat/oynat, `aria-pressed` ve gerçek durma/çalışma durumları doğrulandı |
| Hover / klavye | Ana sayfa hizmet kartı koyu maviye geçti; eylem ve Hakkımızda/hizmet sayfası bağlantılarında görünür odak gözlendi. Form butonu odakta beyaz/mavi ve solid outline; yüksekliği yaklaşık 52 px |
| Form hata davranışı | Boş formda ad/mesaj hataları ve ilk alana odak; hatalı kısa telefonda telefon hatası ve telefon alanına odak gözlendi. Sayfa adresine form verisi eklenmedi |
| Taslak bağlantısı | Birim testlerinde doğru alıcı, Türkçe/özel karakter kodlaması, sınırlar, isteğe bağlı boş alanlar ve geçersiz girdiler doğrulandı. Gerçek WhatsApp açılışı/mesaj gönderimi yapılmadı |
| Konsol | Geliştirme sırasında geçici eksik import hatası düzeltildi. Son yeniden yükleme sonrası yeni error/warn kaydı yok |
| Azaltılmış hareket / forced-colors | CSS kaynak incelemesi yapıldı; tarayıcı tercih emülasyonu çalıştırılmadı |

Kontrastlar sRGB hesabıyla ayrıca kontrol edildi: beyaz/ana mavi **11,21:1**, beyaz/form mavisi **8,42:1**, açık mavi/form mavisi **7,46:1**, koyu metin/altın **5,47:1**, koyu altın/açık altın **5,76:1**, beyaz/koyu bölüm zemini **13,88:1**. Bu eşleşmeler normal metin için 4,5:1 eşiğini aşar. Bu kontrol tam WCAG uygunluk denetimi iddiası değildir.

Kanıtlar:

- [Tarayıcı ölçümleri ve sınırlar](assets/faz-03/ui-2026-11-19/browser-results.json)
- [Production rota ve metadata sonuçları](assets/faz-03/ui-2026-11-19/production-results.json)
- [Ana sayfa masaüstü](assets/faz-03/ui-2026-11-19/home-desktop.jpg)
- [Hizmet kartı hover](assets/faz-03/ui-2026-11-19/home-service-cards.jpg)
- [Hizmet bağlantısı odağı](assets/faz-03/ui-2026-11-19/home-service-focus.jpg)
- [Hizmetler sayfası](assets/faz-03/ui-2026-11-19/services-page.jpg)
- [İletişim masaüstü](assets/faz-03/ui-2026-11-19/contact-desktop.jpg)
- [İletişim butonu odağı](assets/faz-03/ui-2026-11-19/contact-button-focus.jpg)
- [İletişim tablet](assets/faz-03/ui-2026-11-19/contact-tablet.jpg)
- [İletişim mobil](assets/faz-03/ui-2026-11-19/contact-mobile.jpg)

## 5. Karşılaşılan sorunlar ve çözümleri

- 769–900 px aralığında ekran genişliğine bağlı form sütunları alanları daraltıyordu. Form paneli container yapıldı; iki sütun için en az 28 rem iç genişlik kullanıldı. 820 px'de alan genişliği yaklaşık 157 px'den **333 px**'e çıktı; 1024 px'de **416 px** tek alan genişliği ölçüldü.
- İlk izole sandbox derlemesinde Windows PostCSS/Turbopack işçi bağlantısı kurulamadı. Açık geliştirme sunucusuna müdahale edilmeden son kaynakların ayrı kopyasında izinli derleme çalıştırıldı ve tamamlandı.
- İzole kopya ana proje altında olduğu için Next.js birden çok lock dosyası/kök seçimi uyarısı verdi. Bu kontrol klasörüne bağlı uyarı için asıl yapılandırma değiştirilmedi.
- **Açık bakım konusu:** Derleme, mevcut Next.js sürümü için bilinen güvenlik açığı uyarısı verdi. İlk derleme hatırlatmada durdu; aynı komut tekrarlandığında çıkış 0 ile tamamlandı ve uyarı devam etti. Sürüm yükseltmesi bu görsel revizyonda uygulanmadı; yayın öncesi giderilip kontroller yeniden yapılmalıdır. Önceki kurulumun tarihsel “0 audit” kaydı güncel güvenlik sonucu sayılmaz.
- Geçici canlı geliştirme sırasında yeni iletişim bileşeni oluşmadan import eklenmesi bir modül hatası yarattı; bağlantı dosyalar hazır olduktan sonra kuruldu. Son build ve yeniden yükleme temizdir.

## 6. Eksik kalan işler

Bu revizyonun yerel uygulaması tamamlandı. Faz 3'ün ayrıntılı hizmet içeriği kabulü ve genel kapanışı açık kalır; yeni faza geçilmez. WhatsApp hesabının bağımsız uygunluğu ve gerçek uçtan uca mesaj teslimi test edilmedi. Safari, fiziksel telefon, sesli ekran okuyucu, 200% yakınlaştırma ve tarayıcıda azaltılmış hareket/forced-colors emülasyonu yapılmadı.

E-posta, çalışma saatleri, harita pini ve gerçek işletme fotoğrafı henüz doğrulanmış değildir; referanstan kopyalanmadı. Eski `check:ui` / `check-content.mjs` scriptleri yeni revizyonun kabul kanıtı olarak çalıştırılmadı; güncel kontroller yukarıda ayrı kaydedildi.

## 7. Devam ve sonraki faz

Yerel geliştirme önizlemesi **http://127.0.0.1:3000/#iletisim** adresinde açık bırakıldı. Yeniden başlatmak için proje klasöründe `npm.cmd run dev` çalıştırılır. Production kontrol sunucusu yalnız test için 3001 portunda açılıp durduruldu; yayın yapılmadı.

Sonraki çalışma mevcut Faz 3'te kullanıcı görsel/içerik geri bildirimlerini ele almaktır. Faz 3 bütünü kabul edilip kapanış raporu sunulmadan Faz 4 başlatılmaz. Gelecek fazın kodları, sayfaları veya paketleri oluşturulmadı.
