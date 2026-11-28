"use client";

import { useState } from "react";
import { Check, CircleAlert, Info } from "lucide-react";
import { Button, Card, FormField, SectionHeading } from "@/components/ui";
import styles from "@/app/preview.module.css";

export function ComponentPreview() {
  const [activated, setActivated] = useState(false);

  return (
    <>
      <section aria-labelledby="components-heading" className={styles.section}>
        <SectionHeading
          id="components-heading"
          eyebrow="02 / ETKİLEŞİM"
          description="Düğme, kart, alan ve durum örnekleri. Tab tuşuyla odak sırasını inceleyebilirsiniz."
        >
          Temel bileşenler
        </SectionHeading>

        <div className={styles.buttonRow}>
          <Button
            id="preview-action"
            onClick={() => setActivated(true)}
            icon={<Check size={18} />}
          >
            Durumu göster
          </Button>
          <Button variant="secondary">İkincil düğme</Button>
          <Button variant="accent">Altın vurgu</Button>
          <Button disabled>Devre dışı</Button>
          <Button loading>Yükleme örneği</Button>
        </div>

        <p
          id="preview-status"
          className={`ui-status ui-status--${activated ? "success" : "info"}`}
          role="status"
          aria-live="polite"
        >
          {activated ? <Check aria-hidden="true" /> : <Info aria-hidden="true" />}
          <span>
            {activated
              ? "Önizleme durumu güncellendi."
              : "Bu düğmeler yalnızca bileşen davranışını gösterir."}
          </span>
        </p>

        <div className={styles.grid}>
          <Card className={styles.stack}>
            <h3>Alan durumları</h3>
            <FormField
              id="preview-name"
              label="Örnek metin"
              hint="Türkçe karakterlerle yazmayı deneyebilirsiniz. Veri gönderilmez."
              placeholder="Örs, Seydişehir…"
              autoComplete="off"
            />
            <FormField
              id="preview-error"
              type="email"
              label="Hatalı alan örneği"
              hint="Hata ve açıklama alanla ilişkilendirilir."
              defaultValue="örnek"
              error="Geçerli bir e-posta biçimi kullanın."
              autoComplete="off"
              required
            />
            <FormField
              id="preview-notes"
              as="textarea"
              label="Çok satırlı alan"
              rows={3}
              placeholder="Yalnızca yerel bileşen önizlemesi."
            />
            <FormField label="Devre dışı alan" disabled defaultValue="Örnek" />
          </Card>

          <div className={styles.stack}>
            <Card tone="blue">
              <h3 className={styles.cardTitle}>Açık mavi yüzey</h3>
              <p>Koyu metin, okunabilir açıklamalar ve dengeli boşluklar.</p>
            </Card>
            <Card tone="accent">
              <h3 className={styles.cardTitle}>Sıcak vurgu</h3>
              <p>Altın vurgu, koyu metinle birlikte ve sınırlı alanlarda kullanılır.</p>
            </Card>
            <Card data-surface="dark" className={styles.darkSample}>
              <h3>Koyu yüzeyde odak</h3>
              <p>Klavye odağı beyaz ve altın bantlarla görünür kalır.</p>
              <Button variant="secondary" id="dark-focus-button">
                Odak örneği
              </Button>
            </Card>
            <p className="ui-status ui-status--warning">
              <CircleAlert aria-hidden="true" />
              <span>Bu ekran bir iletişim formu içermez; hiçbir veri göndermez.</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
