# Faz 3 ara durum — menü, kur ve vergi takvimi

Tarih: 18 Kasım 2026 · Durum: **DEVAM EDİYOR**

Kullanıcının isteğiyle bu işler Faz 3'e alındı. Bu belge faz sonu raporu değildir; hizmet kapsamı teyidi ve diğer Faz 3 kontrolleri beklemektedir. Faz 4'e genel geçiş onayı verilmemiştir.

- Başlık yapışkandır. Mobilde masaüstü menü bağlantıları yatay kaydırılabilen bir satırda görünür; hamburger düğmesi kullanılmaz.
- Ana sayfa, TCMB'nin son günlük gösterge bültenindeki USD, EUR ve GBP alış/satış kurlarını ve bülten tarihini gösterir. Bunlar anlık piyasa fiyatları değildir. Kaynak: https://www.tcmb.gov.tr/kurlar/today.xml. Sunucu erişemez veya belge doğrulanamazsa açıklamalı boş durum gösterilir.
- `/vergi-takvimi`, GİB verilerini ay ve arama ölçütleriyle gösterir; geçmiş kayıtlar seçilerek görülebilir. Ana sayfa yaklaşan kayıtlardan bir özet gösterir. Sorgulama zamanı ve resmî takvim bağlantısı vardır. Kaynağa erişilemezse veya kayıtlar doğrulanamazsa durum açıklanır. GİB'in kullanılan uç noktası kamuya açık sayfasının veri servisi olup bağımsız bir API sözleşmesi doğrulanmadığından değişebilir; liste özel mükellef durumları için eksiksiz kabul edilmemelidir.
- TCMB'nin gerçek XML yanıtındaki stil işleme talimatı nedeniyle ilk ayrıştırma başarısız oldu; düzeltildi ve test örneğine eklendi. GİB verisindeki uzun vergi adları için KDV araması desteklendi.

Kontroller: TypeScript, lint, **31/31 otomatik test**, izole kopyada production build, Chrome 157'de 320/375/768/1024/1440 px ana sayfa ve menü, 320/375/768/1440 px takvim kontrolleri geçti. Gerçek TCMB/GİB yanıtı ve KDV araması ayrıca doğrulandı. Gerçek mobil cihaz, Safari ve ekran okuyucu sesli çıktısı test edilmedi. İzole build çoklu lock dosyası nedeniyle çalışma kökü uyarısı verdi.

18 Kasım `npm audit --omit=dev`, kurulu Next.js için bir orta önem dereceli bağımlılık bulgusu bildirdi; düzeltme için 16.4.6 önerildi. Sürüm yükseltilmedi ve bu bulgunun uygulamada sömürülüp sömürülmediği ayrıca doğrulanmadı. Ayrıntılar: https://github.com/advisories/GHSA-mfr8-8qww-v76h ve https://github.com/advisories/GHSA-vc7v-qv4w-wrv8.

Hizmetler için kullanıcı teyidi beklenir; doğrulanmamış hizmetler yayınlanmaz. Duyurular, form, WhatsApp ve harita henüz etkin değildir.
