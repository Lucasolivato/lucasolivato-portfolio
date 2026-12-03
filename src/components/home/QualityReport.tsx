import Link from "next/link";
import styles from "./Home.module.scss";

type ReportItem = {
  context: string;
  result: string;
  detail: string;
  tone: string;
  href?: string;
};

// Resultados de suítes reais dos projetos. Não é um painel ao vivo: os números
// são fixos e vêm dos relatórios de cada repositório.
export const QualityReport = ({ items }: { items: ReportItem[] }) => (
  <section className={styles.report} aria-label="Resultados reais de testes">
    <div className={styles.reportHeader}>
      <span className={styles.label}>quality-report.txt</span>
      <span className={styles.reportTag}>resultados reais</span>
    </div>
    <ul className={styles.reportList}>
      {items.map((item) => {
        const content = (
          <>
            <span className={styles.reportBody}>
              <span className={styles.reportContext}>{item.context}</span>
              <span className={styles.reportResult}>
                <span className={item.tone === "pass" ? styles.pass : styles.info}>
                  {item.tone === "pass" ? "✓ " : ""}
                  {item.result}
                </span>
                {item.detail && ` · ${item.detail}`}
              </span>
            </span>
            {item.href && (
              <span className={styles.reportArrow} aria-hidden="true">
                →
              </span>
            )}
          </>
        );

        return (
          <li key={item.context} className={styles.reportItem}>
            {item.href ? (
              <Link href={item.href} className={styles.reportLink}>
                {content}
              </Link>
            ) : (
              <div className={styles.reportRow}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  </section>
);
