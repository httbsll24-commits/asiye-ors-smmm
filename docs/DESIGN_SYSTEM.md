# Asiye Örs SMMM — Tasarım Sistemi Önerisi

Tarih: 28.10.2026 · Faz: 0 · Revizyon: 1 — Mavi + altın · Durum: ONAY BEKLİYOR

Bu belge uygulanmış bir tasarımı tarif etmez. Onaylanan kararlar Faz 1'de tasarım değişkenlerine ve temel bileşenlere dönüştürülecektir. Faz geçişleri [proje planındaki](../PROJECT_PLAN.md) açık kullanıcı onayı kuralına tabidir.

Kurumsal renk yönü kullanıcı kararıyla **mavi tonları + sıcak altın / amber** olarak belirlenmiştir. Aşağıdaki kesin HEX değerleri, kullanım dağılımı ve bileşen durumları bu yöne uygun öneridir. Bu karar Faz 0 kabulü veya Faz 1'e geçiş onayı değildir.

## 1. Tasarım yönü

Hedef, Seydişehir'de mali müşavir arayan ziyaretçinin mesleki kimliği, hizmet kapsamını ve iletişim yolunu kolayca anlamasıdır. Koyu kurumsal mavi ana kimliği taşır; açık mavi yardımcı yüzeyler bölümleri ayırır. Sıcak altın / amber sınırlı vurgu alanlarında kullanılır. Açık arka plan, okunaklı koyu metin, güçlü tipografi ve ölçülü çizgiler kurumsal görünümü destekler. Her bölüm ziyaretçinin farklı bir sorusunu yanıtlar; aynı tanıtım metni farklı kartlarda tekrarlanmaz.

- Mobilde tek sütunlu okuma ve görünür telefon bağlantısı önceliklidir.
- Referansın bölüm organizasyonu, [referans analizinin](REFERENCE_ANALYSIS.md) doğrulanabilen bulgularıyla değerlendirilir. Bu belgede referansın görsel ölçüleri veya mobil davranışı hakkında gözlem iddiası yoktur.
- Yorum, başarı sayacı, sertifika, müşteri logosu ve üstünlük iddiaları yalnızca doğrulanmış içerik varsa kullanılır.
- Google Stitch bu aşamada kullanılmayacaktır.
- Logo gelene kadar gerçek işletme adından oluşan sade metin işareti önerilir; yeni bir logo hazırlanmış kabul edilmez.

## 2. Renk değişkenleri

| Değişken | Renk | Kullanım |
| --- | --- | --- |
| `brand.primary` | `#163A70` | Koyu kurumsal mavi; başlık, bağlantı, birincil düğme ve footer |
| `brand.hover` | `#214D8A` | Birincil düğme ve bağlantı üzerine gelme durumu |
| `brand.active` | `#102C55` | Birincil düğmenin basılı/etkin durumu |
| `background.page` | `#F7FAFC` | Genel açık sayfa zemini |
| `background.surface` | `#FFFFFF` | Kart, form ve içerik yüzeyi |
| `background.blue` | `#EAF2FB` | Hizmet, süreç ve bilgi alanları için açık yardımcı mavi yüzey |
| `background.disabled` | `#E2E8F0` | Devre dışı kontrol dolgusu; açıklama metniyle birlikte |
| `text.primary` | `#1F2D3D` | Gövde metni; altın dolgu üzerindeki metin |
| `text.secondary` | `#526477` | İkincil açıklamalar ve tarih |
| `border.subtle` | `#D7E2EF` | Dekoratif ayırıcı; gerekli kontrol sınırı olarak kullanılmaz |
| `border.control` | `#64748B` | Beyaz/açık mavi zeminde form kontrol sınırı |
| `accent.primary` | `#C89B3C` | Sıcak altın / amber; dekoratif vurgu veya koyu metinli dolgu |
| `accent.hover` | `#D4AC55` | Altın dolgulu etkileşimli öğenin hover durumu; metin `text.primary` |
| `accent.surface` | `#FFF6E2` | Küçük vurgu ve bilgi alanlarında açık altın yüzey |
| `accent.text` | `#805A13` | Açık zeminde normal metne uygun koyu amber |
| `focus.ring` | `#1D5FCC` | Beyaz, açık sayfa ve yardımcı mavi yüzeylerde odak halkası |
| `focus.onDark` | `#FFFFFF` | Koyu mavi yüzeylerde odak göstergesinin iç bandı |
| `status.error` | `#B42318` | Hata metni ve simgesi |
| `status.success` | `#163A70` | Açık mavi yüzeyde başarı simgesi ve açıklayıcı başarı metni |

Mavi ana hiyerarşiyi, altın ikincil vurguyu taşır. Altın geniş gövde metnine veya bütün bağlantılara yayılmaz. Başarı, bilgi ve uyarı mesajları açık metin/simgeyle ayrılır; aynı mavi tonun kullanılması anlamı yalnız renge bağlamaz.

### Önerilen erişilebilir eşleşmeler

Değerler sRGB bağıl parlaklık formülüyle hesaplanmış yaklaşık oranlardır; aşağıdaki eşleşmeler opak, düz renkler içindir. Görsel, şeffaflık, gölge veya durum değişikliği eklendiğinde tekrar ölçülecektir.

| Ön plan / arka plan | Yaklaşık kontrast | Kullanım kararı |
| --- | --- | --- |
| `#163A70` / `#FFFFFF` | 11,21:1 | Başlık ve beyaz yazılı birincil düğme için uygun |
| `#163A70` / `#F7FAFC` | 10,69:1 | Sayfa zemininde başlık ve bağlantı için uygun |
| `#163A70` / `#EAF2FB` | 9,92:1 | Yardımcı mavi yüzeyde metin için uygun |
| `#FFFFFF` / `#214D8A` | 8,42:1 | Birincil düğme hover durumu için uygun |
| `#FFFFFF` / `#102C55` | 13,88:1 | Birincil düğme active durumu için uygun |
| `#1F2D3D` / `#FFFFFF` | 13,99:1 | Kart ve form gövde metni için uygun |
| `#1F2D3D` / `#F7FAFC` | 13,35:1 | Sayfa gövde metni için uygun |
| `#526477` / `#F7FAFC` | 5,81:1 | İkincil normal metin için uygun |
| `#526477` / `#EAF2FB` | 5,39:1 | Mavi yardımcı yüzeyde ikincil metin için uygun |
| `#1F2D3D` / `#C89B3C` | 5,47:1 | Altın dolgu üzerinde normal metin için uygun |
| `#1F2D3D` / `#D4AC55` | 6,55:1 | Altın dolgunun hover durumunda normal metin için uygun |
| `#805A13` / `#F7FAFC` | 5,91:1 | Açık zeminde koyu amber vurgu metni için uygun |
| `#805A13` / `#FFF6E2` | 5,76:1 | Açık altın yüzeyde vurgu metni için uygun |
| `#C89B3C` / `#FFFFFF` | 2,56:1 | Açık zeminde metin, anlamlı simge veya tek kontrol sınırı olarak kullanılmaz |
| `#163A70` / `#C89B3C` | 4,38:1 | Normal metin için yetersiz; kontrol sınırı için uygun. Altın simge/koyu mavi zemin eşleşmesi de 3:1'i aşar |
| `#64748B` / `#FFFFFF` | 4,76:1 | Form kontrol sınırı için uygun |
| `#64748B` / `#EAF2FB` | 4,21:1 | Mavi yüzeyde form kontrol sınırı için uygun |
| `#1D5FCC` / `#F7FAFC` | 5,63:1 | Açık sayfa zemininde odak göstergesi için uygun |
| `#1D5FCC` / `#EAF2FB` | 5,22:1 | Yardımcı mavi yüzeyde odak göstergesi için uygun |
| `#B42318` / `#F7FAFC` | 6,27:1 | Hata metni için uygun |
| `#EAF2FB` / `#FFFFFF` | 1,13:1 | Yalnız yüzey ayrımı; gerekli kontrol sınırı veya durum göstergesi olarak tek başına kullanılmaz |

Normal metin için en az 4,5:1, büyük metin için en az 3:1 hedeflenecektir. Büyük metin, WCAG tanımındaki 18 punto veya 14 punto kalın metin eşiğine göre değerlendirilir. [W3C: Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

Kontrolü veya durumunu anlamak için gerekli sınır, simge ve odak göstergesinde bitişik renge karşı en az 3:1 hedeflenir. [W3C: Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

Altın `#C89B3C`, beyazda 2,56:1 ve sayfa zemininde yaklaşık 2,44:1 verir; bu zeminlerde büyük metin ve anlam taşıyan tek simge/sınır için de yetersizdir. Altın üzerinde beyaz yazı kullanılmaz. Altın dolgunun metni `#1F2D3D`, açık zemindeki vurgu metni `#805A13` olur. Etkileşimli altın öğe gerekirse koyu mavi sınırla tanımlanır. Açık mavi yüzey ile beyazın düşük kontrastı, bir alanın zorunlu sınırını veya seçili durumunu tek başına anlatamaz.

## 3. Tipografi

Öneri: Başlık ve gövdede tek aile olarak Inter. Türkçe karakterleri kapsayan WOFF2 dosyası yerelden sunulacak; 400, 500 ve 600 ağırlıklarıyla başlanacaktır. Lisans dosyası font dosyasıyla birlikte korunacak; seçilen dosyanın lisansı Faz 1'de yeniden kontrol edilecektir. Inter'ın resmî deposunda SIL Open Font License 1.1 yer alır. [Inter lisansı](https://github.com/rsms/inter/blob/master/LICENSE.txt).

Yedek sıra: `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `sans-serif`. Font indirilene kadar metin görünür kalacak; dış font CDN isteği planlanmıyor. Gövde ve başlık için iki ayrı aile indirmek başlangıç kapsamına alınmıyor.

| Rol | Mobil | Geniş ekran | Satır yüksekliği / ağırlık |
| --- | --- | --- | --- |
| Ana başlık | 34–40 px | 48–56 px | 1,15 / 600 |
| Bölüm başlığı | 28 px | 36–40 px | 1,2 / 600 |
| Alt başlık | 22 px | 24–28 px | 1,3 / 600 |
| Gövde | 16 px | 18 px | 1,65 / 400 |
| Etiket / meta | 14 px | 14 px | 1,5 / 500 |
| Düğme | 16 px | 16 px | 1,25 / 600 |

Boyutlar `rem` ve akışkan aralıklarla uygulanacak; kullanıcı metin büyütme tercihleri korunacaktır. Uzun metin satırı yaklaşık 65–75 karakterle sınırlanır. Başlıkların tamamı büyük harf yapılmaz. Telefon, tarih ve kur değerleri okunabilir hizaya sahip olur.

## 4. Yerleşim, boşluk ve kırılımlar

Boşluk ölçeği: 4, 8, 12, 16, 24, 32, 48, 64, 80 ve 96 px karşılığı değişkenler. Mobil yan boşluk 20 px, 640 px ve üzerinde 24 px, geniş ekranda en az 32 px önerilir. Ana içerik azami 1200 px; makale alanı yaklaşık 760 px olacaktır.

| Görünüm aralığı | Önerilen davranış |
| --- | --- |
| 320–639 px | Tek sütun, kompakt üst alan, açılır mobil menü, tam genişlikte ana eylem |
| 640–767 px | Uygun bölümlerde iki sütun; yazı uzunluğu tek sütunda kalır |
| 768–1023 px | Hizmetler iki sütun; hero dengeli iki sütuna geçebilir |
| 1024–1279 px | Tam navigasyon yalnızca bağlantılar rahat sığıyorsa; hizmetlerde üç sütun |
| 1280 px ve üzeri | Ortalanmış azami genişlik; içerik gereksiz yere uzatılmaz |

Kırılımlar cihaz adına göre sabitlenmez; gerçek içerikle taşma ölçülerek ayarlanır. Mobil bölüm aralığı 48–64 px, geniş ekranda 72–96 px önerilir. Kart iç boşluğu 24 px; köşe yarıçapı 12 px; düğme ve alanlarda 8 px. Güçlü gölgeler yerine açık sınırlar kullanılır.

## 5. Bileşen sözleşmeleri

| Bileşen | Görsel ve davranış önerisi | Planlanan faz |
| --- | --- | --- |
| Düğme / bağlantı | Birincil koyu mavi dolgu ve beyaz yazı; hover `#214D8A`, active `#102C55`. İkincil düğme beyaz/açık mavi zeminde mavi sınır ve metin. Bağlantılar mavi ve metin içinde altı çizili | 1 |
| Altın vurgu | Kısa etiket/dekoratif ayırıcı veya koyu metinli altın dolgu; etkileşimliyse mavi sınır, `#D4AC55` hover ve aynı koyu yazı. Açık zeminde vurgu metni koyu amber | 1 |
| Header | Açık zemin, koyu mavi işletme adı/navigasyon ve mavi telefon eylemi; etkin sayfa renk yanında çizgi/işaretle tanımlanır | 2 |
| Hero | Tek koyu mavi H1, açık sayfa/mavi yardımcı yüzey, mavi ana eylem ve sınırlı altın vurgu; uygun lisanslı veya işletmeye ait görsel | 2 |
| Hizmet kartı | Beyaz yüzey, mavi başlık/simge, koyu gövde ve tek açıklayıcı bağlantı; metin uzunlukları zorla eşitlenmez | 2–3 |
| Süreç bölümü | Açık mavi yüzeyde koyu mavi numara ve kullanıcı onaylı adımlar; altın ayırıcı dekoratiftir, başarı vaadi yok | 2 |
| Bilgi kartı | Beyaz yüzeyde mavi başlık, okunabilir tarih/özet; kısa vurgu etiketi koyu amber veya koyu metinli altın dolgu | 4 |
| Vergi takvimi | Dönem/tarih/kaynak, açık mavi grup yüzeyleri ve koyu metin; yaklaşan/eski kayıtlar metin/simgeyle ayrılır, dar ekranda liste | 4 |
| Kur tablosu | Mavi başlık ve açık yüzey, koyu sayısal değerler; kaynak/zaman ve eski veri etiketi renk yanında metinle verilir | 4 |
| SSS | Mavi soru başlığı, görünür odak ve açık mavi açılan yanıt; açılma durumu simge ve erişilebilir durum bilgisiyle belirtilir | 2–3 |
| İletişim formu | Beyaz alan, `border.control` sınırı, mavi odak; kırmızı hata metni/simgesi, mavi başarı metni/simgesi ve açık mavi başarı yüzeyi | 5 |
| Footer | Koyu mavi yüzeyde beyaz metin ve altı çizili bağlantılar; sınırlı altın simge/ayırıcı. Doğrulanmış iletişim bilgileri; eksik saat/e-posta gizlenir | 2 |

Telefon ve adres [işletme profilindeki](BUSINESS_PROFILE.md) kullanıcı doğrulamasıyla kullanılabilir. WhatsApp bağlantısının gösterimi, hattın WhatsApp kullanımının ayrıca teyidine bağlıdır. Gerçek dış hizmet bağlantısı olmayan bir eylem çalışıyormuş gibi gösterilmez.

### Etkileşim durumları

- `default`, `hover`, `active`, `focus-visible`, `disabled` ve `loading` durumları tanımlanacaktır. Hover zorunlu bir bilgiye erişimin tek yolu olmayacaktır.
- Açık yüzeylerde beyaz ayırıcıyla en az 2 px `focus.ring` dış halka önerilir. Koyu mavi yüzeyde 2 px beyaz iç halka ve 2 px altın dış halka kullanımı önerilir; beyaz/koyu mavi 11,21:1, altın/koyu mavi 4,38:1 verir. Mavi odak rengi koyu mavi zeminde tek başına kullanılmaz. Bunlar bu palet için ölçülmüş çözümlerdir; her zemin üzerinde aynı sonucu vereceği varsayılmaz.
- Odak alanı kesilmemeli; gerçek bitişik renkler, hover/active ve yüksek kontrast/forced-colors modları uygulama fazında test edilmelidir. Sistem odak çizgisi korunur; gösterge yalnızca box-shadow'a bağlanmaz.
- Altın dolgulu öğede metin `text.primary` olarak sabit kalır; hover dolgusu `accent.hover` olur. Disabled durumunda açık gri-mavi dolgu ve açıklayıcı metin kullanılır; gerekli bilgi düşük opaklığa saklanmaz.
- Klavye odağı görünür ve sabit üst/alt öğelerin arkasında kalmayacak. Mobil menüde açma/kapama durumu, Escape ve odağın açan düğmeye dönmesi planlanacaktır.
- Proje dokunma hedefi 44 × 44 px'tir. Bu, WCAG 2.2 AA kapsamındaki 24 × 24 CSS px asgari hedef ve istisna kurallarının üzerinde bir kullanılabilirlik tercihidir. [W3C: Target Size Minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- Hata ve başarı yalnızca renkle anlatılmaz; metin ve gerekirse simge eklenir. Alan hatası ilgili alanla ilişkilendirilir. Gönderim sonucunun ekran okuyucuya bildirilmesi Faz 5'te doğrulanır.
- Odak görünürlüğü AA gereksinimidir. 2 px alan/3:1 odak görünümü ölçütü AAA rehberinden yararlanan bir tasarım hedefidir; bu öneri tek başına AAA uyumu iddiası değildir. [W3C: Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html).

## 6. Form ve veri durumları

Form alan yüksekliği en az 48 px; metin alanı başlangıçta yaklaşık 144 px önerilir. Etiket alanın üzerinde kalır; placeholder etikete dönüşmez. Zorunlu alanlar açıkça belirtilir. Hata halinde girilen veri korunur. Çift gönderim engellenir; başarı mesajı yalnızca sunucu başarılı yanıt verdiyse gösterilir. Başarı mavi simge ve açık başarı metniyle, hata kırmızı simge ve hata metniyle açıklanır. Uyarıda açık altın yüzey ve koyu amber metin kullanılır.

İçerik listesinde boş durum, veri servisi hatasında erişilememe durumu, son veride ise eski veri uyarısı ayrı tasarlanır. Yükleme iskeleti son yerleşime yakın boyut taşır. Kur veya takvim verisi yoksa örnek rakamlar gerçek veri gibi gösterilmez.

## 7. Görseller ve hareket

- Öncelik, kullanım izni alınmış gerçek ofis ve yetkili fotoğraflarıdır. Bu görseller henüz sağlanmış kabul edilmez.
- Geçici stok görsel kullanılacaksa ticari kullanım lisansı ve kaynak kaydı tutulur. Görsel, gerçek ofis veya ekip olarak sunulmaz. Referansın görselleri ve logosu alınmaz.
- Yapay görsel üretimi bu fazın kapsamı değildir. Sonraki fazda seçilirse gerçek kişi, gerçek ofis veya belge izlenimi verecek yanıltıcı sunum yapılmaz.
- Anlamlı görselin alternatif metni yazılır; dekoratif görsel boş alternatif metin taşır. Görsellerin boyutları belirtilir; mobil uygun boyut ve modern formatlar planlanır.
- Lucide simgeleri tutarlı 20/24 px ölçekte önerilir; yalnız simge içeren kontrollerin erişilebilir adı olur.
- Düğme ve açılır alanlarda 120–180 ms geçiş yeterlidir. Otomatik kayan hero, parallax ve sürekli dekoratif animasyon planlanmaz. Azaltılmış hareket tercihi uygulanır.
- Mobil sabit iletişim eylemi kullanılacaksa metin ve formu kapatmayacak alt boşluk ve güvenli alan bırakılır; birden çok yüzen eylem eklenmez.

## 8. Fazlara göre doğrulama

Faz 1: Renk değişkenleri, font yükleme davranışı, temel düğme/alan durumları ve Türkçe karakter kontrolü.

Faz 2–5: Gerçek içerikle 320, 375, 768, 1024 ve 1440 px görünüm; klavye, mobil menü, metin büyütme, hata/boş/eski veri durumları ve eylemlerin gerçek hedefleri.

Faz 6–7: WCAG 2.2 AA hedefi için otomatik tarama ile birlikte manuel klavye ve ekran okuyucu kontrolü; 200% yakınlaştırma ve 320 CSS px yeniden akış kontrolü. Otomatik skor tek başına erişilebilirlik kanıtı sayılmaz.

Bu Faz 0 revizyonunda tablodaki 21 renk eşleşmesi sRGB formülüyle hesaplandı; gerekli eşiklerin altında kalan altın/açık yüzey eşleşmelerinin kullanım sınırları açıklandı. Ekran, bileşen veya tarayıcı testi yapılmadı; uygulama henüz oluşturulmadı.

## 9. Kullanıcı kararı ve onay bekleyen ayrıntılar

- [x] Kurumsal renk yönü: mavi tonları + sıcak altın / amber — kullanıcı kararı, 28.10.2026.
- [ ] Bu belgede önerilen kesin HEX değerleri, vurgu dağılımı ve bileşen durumları.
- [ ] Tek font ailesi ve yerel Inter kullanımı.
- [ ] Metin işareti yaklaşımı ve ileride sağlanacak logo.
- [ ] Gerçek ofis/fotoğraf veya lisanslı görsel tercihi.
- [ ] Ana sayfa bölüm sırası ve mobil iletişim eyleminin yerleşimi.

Kaynak erişim tarihi ve revizyon tarihi: 28.10.2026. Öneriler güncellenen Faz 0 raporuyla birlikte değerlendirilir. **Faz 0 ONAY BEKLİYOR durumundadır; kullanıcı kabulü veya Faz 1'e geçiş onayı verilmemiştir.**
