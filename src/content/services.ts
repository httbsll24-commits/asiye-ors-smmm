import { business } from "../config/business.ts";
import type { Verification } from "../lib/content/validation.ts";

export type PublicationStatus = "draft" | "inReview" | "published" | "archived";

export type ServiceRecord = Readonly<{
  id: string;
  slug: string;
  title: string;
  summary: string;
  intro: string;
  audience: readonly string[];
  scopeItems: readonly string[];
  processSteps: readonly Readonly<{ title: string; description: string }>[];
  requiredDocuments: readonly string[];
  faqIds: readonly string[];
  relatedServiceIds: readonly string[];
  seo: Readonly<{ title: string; description: string }>;
  status: PublicationStatus;
  verification: Verification;
  publishedAt: string | null;
}>;

type ServiceEditorialContent = Pick<
  ServiceRecord,
  "summary" | "intro" | "audience" | "scopeItems" | "processSteps" | "faqIds"
>;

function confirmedService(id: string, title: string, content: ServiceEditorialContent): ServiceRecord {
  return {
    id,
    slug: id,
    title,
    ...content,
    requiredDocuments: [],
    relatedServiceIds: [],
    seo: { title: `${title} | ${business.name}`, description: content.summary },
    status: "published",
    verification: {
      status: "userConfirmed",
      source: "Kullanıcının 18 Kasım 2026 tarihli sohbette hizmet başlığını teyidi; alt kapsam ayrıca netleştirilecektir",
      confirmedAt: "2026-11-18",
    },
    publishedAt: "2026-11-18",
  };
}

/** K4 confirms the six titles; the 1 December editorial copy adds only general first-meeting guidance. */
export const serviceCatalog: readonly ServiceRecord[] = [
  confirmedService(
    "genel-muhasebe",
    "Genel Muhasebe",
    {
      "summary": "İşletmenizin mali kayıtlarıyla ilgili ihtiyaçlarınızı ve muhasebe hizmetinden beklentilerinizi görüşün.",
      "intro": "İşletmenizin faaliyetini ve mali kayıtlarının mevcut durumunu anlatarak muhasebe ihtiyaçlarınızı belirginleştirebilirsiniz. Düzenli destek aradığınız konuları ve öncelikli sorularınızı Asiye Örs ile paylaşın. Görüşülecek hizmetin ayrıntıları işletmenizin durumuna göre netleştirilir.",
      "audience": [
        "Muhasebe konusunda hangi desteğe ihtiyaç duyduğunu konuşmak isteyen işletmeler.",
        "Mevcut kayıt düzenini ve mali bilgiye ilişkin sorularını ilk görüşmede paylaşmak isteyenler."
      ],
      "scopeItems": [
        "İşletmenizin faaliyeti ve mevcut kayıtlarınız nasıl bir yapıda?",
        "Düzenli destek beklentiniz hangi konulara ilişkin?",
        "Öncelikle yanıtlanmasını istediğiniz muhasebe soruları neler?"
      ],
      "processSteps": [
        {
          "title": "Faaliyetinizi anlatın",
          "description": "İşletmenizin ne yaptığını ve muhasebe konusunda neden görüşmek istediğinizi özetleyin."
        },
        {
          "title": "Mevcut durumu paylaşın",
          "description": "Kayıt düzeniniz hakkında genel bilgi verin; varsa yaşadığınız güçlüğü açıklayın."
        },
        {
          "title": "Beklentilerinizi konuşun",
          "description": "İhtiyaç duyduğunuz desteğin kapsamını ve sonraki görüşmenin ayrıntılarını sorun."
        }
      ],
      "faqIds": [
        "ilk-gorusme",
        "hizmet-kapsami",
        "telefonla-iletisim"
      ]
    },
  ),
  confirmedService(
    "defter-tutma",
    "Defter Tutma",
    {
      "summary": "Mevcut defter ve kayıt düzeninizi paylaşarak ihtiyaç duyduğunuz desteğin kapsamını konuşun.",
      "intro": "Defter tutma konusunda görüşmeye, işletmenizin kayıtlarını bugün nasıl yürüttüğünü anlatarak başlayabilirsiniz. Kayıtların düzenlenmesi ve ilgili döneme ilişkin sorularınızı paylaşın. Uygulanabilecek hizmetin ayrıntıları, işletmenizin yapısı ve ihtiyacı görüşüldükten sonra belirlenir.",
      "audience": [
        "Defter ve kayıt düzeni hakkında destek arayan işletmeler.",
        "Mevcut uygulamasını veya kayıtlarla ilgili bir sorusunu mali müşavirle görüşmek isteyenler."
      ],
      "scopeItems": [
        "Hangi defter veya kayıt düzeni hakkında görüşmek istiyorsunuz?",
        "Sorunuz hangi dönem ve mevcut uygulamayla ilgili?",
        "Kayıtların hazırlanması ya da düzenlenmesi konusunda neye ihtiyaç duyuyorsunuz?"
      ],
      "processSteps": [
        {
          "title": "Kayıt düzeninizi özetleyin",
          "description": "Kullandığınız yöntem hakkında bildiklerinizi aktarın; emin olmadığınız noktaları belirtin."
        },
        {
          "title": "Sorunuzu belirleyin",
          "description": "Görüşmek istediğiniz dönemi ve kayıtla ilgili konuyu açıklayın."
        },
        {
          "title": "Destek kapsamını sorun",
          "description": "İhtiyacınız için sunulabilecek hizmeti ve görüşmenin devamını konuşun."
        }
      ],
      "faqIds": [
        "ilk-gorusme",
        "hizmet-kapsami"
      ]
    },
  ),
  confirmedService(
    "beyanname-islemleri",
    "Beyanname İşlemleri",
    {
      "summary": "İşletmenizin faaliyetini, ilgili dönemi ve beyanname konusundaki sorularınızı paylaşın.",
      "intro": "Beyanname işlemlerine ilişkin destek ihtiyacınızı konuşurken faaliyetiniz, görüşmek istediğiniz konu ve ilgili dönem hakkında bilgi verebilirsiniz. Hangi konuda yardım aradığınızı Asiye Örs ile paylaşın. İlgili beyanname türü ve sunulabilecek desteğin kapsamı ilk görüşmede netleştirilir.",
      "audience": [
        "Beyanname konusunda sorusu veya destek beklentisi bulunan işletmeler.",
        "Belirli bir dönem veya işlemle ilgili ihtiyacını görüşmek isteyenler."
      ],
      "scopeItems": [
        "Görüşmek istediğiniz beyanname veya işlem konusu nedir?",
        "Sorunuz hangi faaliyet veya döneme ilişkin?",
        "Mevcut bir kaydın açıklanmasını mı, farklı bir konuda destek kapsamını mı görüşmek istiyorsunuz?"
      ],
      "processSteps": [
        {
          "title": "Konuyu belirtin",
          "description": "Bildiğiniz beyanname adını veya işlemin genel konusunu paylaşın."
        },
        {
          "title": "Dönemi açıklayın",
          "description": "Görüşmek istediğiniz dönemi ve varsa mevcut başvurunuzun durumunu anlatın."
        },
        {
          "title": "Kapsamı netleştirin",
          "description": "İlgili işlem için verilebilecek desteği ve ihtiyaç duyulabilecek bilgileri sorun."
        }
      ],
      "faqIds": [
        "ilk-gorusme",
        "hizmet-kapsami",
        "telefonla-iletisim"
      ]
    },
  ),
  confirmedService(
    "vergi-surecleri",
    "Vergi Süreçleri",
    {
      "summary": "Faaliyetinizle ilgili vergi konularını ve yanıt aradığınız soruları görüşün.",
      "intro": "Vergiye ilişkin bir soruyu değerlendirirken işletmenizin faaliyeti ve işlemin bağlamı önem taşır. Görüşmek istediğiniz konuyu, ilgili dönemi ve varsa size iletilmiş bir bildirimin genel içeriğini paylaşabilirsiniz. İşletmenizin ihtiyacına ilişkin destek kapsamı doğrudan görüşmede belirlenir.",
      "audience": [
        "Faaliyetiyle bağlantılı vergi konularını mali müşavirle görüşmek isteyen işletmeler.",
        "Mevcut bir işlem veya bildirim hakkındaki sorularını açıklamak isteyenler."
      ],
      "scopeItems": [
        "Sorunuz hangi faaliyet veya işleme ilişkin?",
        "Konunun ilgili olduğu dönem ve mevcut durum nedir?",
        "Açıklığa kavuşturmak istediğiniz nokta ve destek beklentiniz nedir?"
      ],
      "processSteps": [
        {
          "title": "Sorunuzu çerçeveleyin",
          "description": "Konuyu işletmenizin faaliyetiyle birlikte kısaca anlatın."
        },
        {
          "title": "Bağlamı paylaşın",
          "description": "İlgili dönemi ve varsa resmî bildirimin genel konusunu belirtin."
        },
        {
          "title": "Sonraki görüşmeyi planlayın",
          "description": "İhtiyacınıza yönelik desteğin kapsamını ve hangi bilgilerin gerekli olabileceğini sorun."
        }
      ],
      "faqIds": [
        "ilk-gorusme",
        "hizmet-kapsami"
      ]
    },
  ),
  confirmedService(
    "sirket-islemleri",
    "Şirket İşlemleri",
    {
      "summary": "İş fikrinizi veya mevcut şirketinizle ilgili değişiklik planınızı anlatarak görüşmek istediğiniz konuyu belirleyin.",
      "intro": "Şirket işlemleri hakkında görüşmek için bir iş fikrinizi veya mevcut şirketinizle ilgili planınızı özetleyebilirsiniz. İşletmenizin bugünkü durumunu, düşündüğünüz değişikliği ve yanıt aradığınız soruları paylaşın. İlgili işlem için sunulabilecek hizmet ilk görüşmede ayrıca netleştirilir.",
      "audience": [
        "Yeni bir iş planıyla ilgili mali konuları görüşmek isteyenler.",
        "Mevcut şirketine ilişkin bir işlem veya değişiklik hakkında soru sormak isteyen işletmeler."
      ],
      "scopeItems": [
        "Yeni bir faaliyet mi planlıyorsunuz, mevcut şirketinizle ilgili bir işlemi mi görüşmek istiyorsunuz?",
        "Mevcut durumunuz ve düşündüğünüz değişiklik nedir?",
        "İşlemle ilgili hangi mali konuda desteğe ihtiyaç duyuyorsunuz?"
      ],
      "processSteps": [
        {
          "title": "Planınızı anlatın",
          "description": "Düşündüğünüz faaliyeti veya değişikliği özetleyin."
        },
        {
          "title": "Mevcut yapıyı açıklayın",
          "description": "Varsa mevcut şirketiniz hakkında genel bilgi ve görüşmek istediğiniz konuyu paylaşın."
        },
        {
          "title": "Hizmet ayrıntılarını sorun",
          "description": "İlgili işlemde sunulabilecek desteği ve sonraki görüşmenin kapsamını netleştirin."
        }
      ],
      "faqIds": [
        "ilk-gorusme",
        "hizmet-kapsami",
        "buro-adresi"
      ]
    },
  ),
  confirmedService(
    "e-donusum",
    "E-Dönüşüm",
    {
      "summary": "Elektronik belge ve kayıt ihtiyaçlarınızı, varsa kullandığınız araçları ve destek beklentinizi konuşun.",
      "intro": "Elektronik belge veya kayıt süreçlerinizle ilgili ihtiyacınızı görüşürken mevcut kullanımınızı ve karşılaştığınız soruyu anlatabilirsiniz. Henüz bir sistem kullanmıyorsanız görüşmek istediğiniz konuyu genel hatlarıyla aktarabilirsiniz. İlgili uygulama ve sunulabilecek mali desteğin kapsamı görüşmede netleştirilir.",
      "audience": [
        "Elektronik belge veya kayıt süreçleri hakkında sorusu bulunan işletmeler.",
        "Mevcut kullanımını veya bu konudaki destek beklentisini paylaşmak isteyenler."
      ],
      "scopeItems": [
        "Hangi elektronik belge veya kayıt konusunda görüşmek istiyorsunuz?",
        "Şu anda bir uygulama kullanıyor musunuz; varsa yaşadığınız güçlük nedir?",
        "Mali süreçlerle ilgili açıklığa kavuşturmak istediğiniz konu hangisi?"
      ],
      "processSteps": [
        {
          "title": "İhtiyacınızı tanımlayın",
          "description": "Görüşmek istediğiniz elektronik belge veya kayıt konusunu belirtin."
        },
        {
          "title": "Mevcut kullanımı anlatın",
          "description": "Varsa kullandığınız sistemin adını ve sorunuzun genel çerçevesini paylaşın."
        },
        {
          "title": "Destek sınırlarını konuşun",
          "description": "İlgili konu için sunulabilecek mali desteği ve varsa ayrı bir sağlayıcıyla görüşülmesi gereken noktaları sorun."
        }
      ],
      "faqIds": [
        "ilk-gorusme",
        "hizmet-kapsami",
        "telefonla-iletisim"
      ]
    },
  ),
];
