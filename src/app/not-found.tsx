import Link from "next/link";
import styles from "@/components/not-found/NotFound.module.scss";

export default function NotFound() {
  return (
    <section className={styles.page} aria-labelledby="not-found-title">
      <p className={styles.code}>404</p>
      <h1 id="not-found-title" className={styles.title}>
        Página não encontrada
      </h1>
      <p className={styles.description}>
        A página que você procura não existe ou foi movida.
      </p>
      <Link href="/" className={styles.button}>
        Voltar ao início
      </Link>
    </section>
  );
}
