import Link from "next/link";
import { ArrowUpRight, BarChart3, CalendarDays, FileCheck2, MapPin, PieChart, UserRound, UsersRound, ClipboardList } from "lucide-react";
import { business } from "@/config/business";
import styles from "./home.module.css";
import interactionStyles from "./financial-overview.module.css";

const months = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

export function FinancialOverview() {
  const info = [
    { icon: MapPin, label: "Hizmet bölgesi", value: business.address.locality, href: "/iletisim", action: "Konum bilgisi" },
    { icon: UserRound, label: "Mesleki unvan", value: "SMMM", href: "/hakkimizda", action: "Mesleki kimlik" },
    { icon: CalendarDays, label: "Görüşme kapsamı", value: "Birlikte değerlendirme", href: "/hizmetler", action: "Hizmetleri incele" },
    { icon: PieChart, label: "İletişim", value: "Telefonla görüşme", href: `tel:${business.phone.e164}`, action: "Telefonla ulaş" },
  ];
  return (
    <aside id="financial-overview" data-illustrative="true" data-surface="dark" className={`${styles.overview} ${interactionStyles.panel}`} aria-labelledby="overview-heading">
      <div className={`${styles.overviewTop} ${interactionStyles.reveal} ${interactionStyles.revealTop}`}>
        <h2 id="overview-heading">Yıllık mali takip</h2>
        <p>Genel bilgilendirme görünümü</p>
      </div>
      <div className={`${styles.overviewInfo} ${interactionStyles.infoGrid} ${interactionStyles.reveal} ${interactionStyles.revealInfo}`}>
        {info.map(({ icon: Icon, label, value, href, action }) => {
          const ItemLink = href.startsWith("/") ? Link : "a";

          return (
            <div key={label} className={interactionStyles.infoCard}>
              <ItemLink href={href} className={interactionStyles.infoLink}>
                <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                <p>
                  <span>{label}</span>
                  <strong>{value}</strong>
                  <small className={interactionStyles.actionLabel}>{action}<ArrowUpRight size={11} aria-hidden="true" /></small>
                </p>
              </ItemLink>
            </div>
          );
        })}
      </div>
      <div className={`${styles.overviewHighlights} ${interactionStyles.highlightGrid} ${interactionStyles.reveal} ${interactionStyles.revealHighlights}`}>
        <div className={`${styles.goldHighlight} ${interactionStyles.highlightCard} ${interactionStyles.goldCard}`}>
          <Link href="/hakkimizda" className={interactionStyles.highlightLink}>
            <BarChart3 size={27} aria-hidden="true" />
            <p><strong>{business.experience.yearsReported} YIL</strong><span>Mesleki deneyim</span><small className={interactionStyles.actionLabel}>Deneyim bilgisi<ArrowUpRight size={11} aria-hidden="true" /></small></p>
          </Link>
        </div>
        <div className={interactionStyles.highlightCard}>
          <a href="/iletisim" className={interactionStyles.highlightLink}>
            <MapPin size={23} aria-hidden="true" />
            <p><strong>{business.address.locality}</strong><span>Yerel büro</span><small className={interactionStyles.actionLabel}>İletişim bilgisi<ArrowUpRight size={11} aria-hidden="true" /></small></p>
          </a>
        </div>
        <div className={interactionStyles.highlightCard}>
          <a href={`tel:${business.phone.e164}`} className={interactionStyles.highlightLink}>
            <UsersRound size={23} aria-hidden="true" />
            <p><strong>Doğrudan</strong><span>Görüşme</span><small className={interactionStyles.actionLabel}>Telefonla ulaş<ArrowUpRight size={11} aria-hidden="true" /></small></p>
          </a>
        </div>
      </div>
      <div className={`${interactionStyles.reveal} ${interactionStyles.revealTimeline}`}>
        <div className={styles.monthHeader}><p>12 aylık görünüm</p><span>Temsili zaman çizelgesi</span></div>
        <ol className={styles.months} aria-label="Yılın ayları, gerçek takip durumu göstermez">
          {months.map((month, index) => <li key={month} data-month={index + 1}><span>{month}</span><i aria-hidden="true" /></li>)}
        </ol>
      </div>
      <div className={`${styles.overviewRows} ${interactionStyles.rows} ${interactionStyles.reveal} ${interactionStyles.revealRows}`}>
        <h3>Görüşmede ele alınabilecek konular</h3>
        <div className={interactionStyles.row}><a href="/neden-biz#surec" className={interactionStyles.rowLink}><FileCheck2 size={15} aria-hidden="true" /><span>İhtiyaç ve öncelikler</span><em>Görüşme</em><small>Sorularınızı paylaşın</small></a></div>
        <div className={interactionStyles.row}><Link href="/hizmetler" className={interactionStyles.rowLink}><ClipboardList size={15} aria-hidden="true" /><span>Hizmetin kapsamı</span><em>Değerlendirme</em><small>Ayrıntıları görüşün</small></Link></div>
        <div className={interactionStyles.row}><a href="/iletisim" className={interactionStyles.rowLink}><PieChart size={15} aria-hidden="true" /><span>İletişim bilgileri</span><em>Telefon</em><small>{business.address.locality} / {business.address.region}</small></a></div>
      </div>
      <p className={`${styles.overviewNote} ${interactionStyles.reveal} ${interactionStyles.revealNote}`}>Temsili bilgi panelidir; kişisel mali kayıt veya canlı işlem durumu içermez.</p>
    </aside>
  );
}
