import classNames from "classnames";

import { baseURL } from "@/app/resources";
import { home, person, social } from "@/app/resources/content";
import { ArrowRight, Download } from "@/components/home/Icons";
import styles from "@/components/contact/Contact.module.scss";

export async function generateMetadata() {
  const title = "Contato — Lucas Olivato";
  const description =
    "Fale com Lucas Olivato por WhatsApp, e-mail, LinkedIn ou GitHub para vagas de QA Automation, Quality Engineering e desenvolvimento de IA.";
  const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "pt_BR",
      siteName: person.name,
      url: `https://${baseURL}/contact`,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

const linkOf = (name: string) => social.find((item) => item.name === name)?.link ?? "";

export default function Contact() {
  const whatsappLink = linkOf("WhatsApp");

  const channels = [
    {
      name: "E-mail",
      value: "lucasolivato@gmail.com",
      href: linkOf("Email"),
      external: false,
    },
    {
      name: "LinkedIn",
      value: "linkedin.com/in/lucas-olivato",
      href: linkOf("LinkedIn"),
      external: true,
    },
    {
      name: "GitHub",
      value: "github.com/LucasOlivato",
      href: linkOf("GitHub"),
      external: true,
    },
  ].filter((channel) => Boolean(channel.href));

  return (
    <div className={styles.page}>
      <section className={styles.intro} aria-labelledby="contact-page-title">
        <h1 id="contact-page-title" className={styles.title}>
          Vamos conversar
        </h1>
        <p className={styles.description}>
          Para oportunidades em QA Automation, Quality Engineering ou desenvolvimento de aplicações com IA. Respondo mais rápido pelo WhatsApp ou por e-mail.
        </p>
        <p className={styles.meta}>
          {home.location} · {home.availability}
        </p>
        <div className={styles.actions}>
          {whatsappLink && (
            <a
              className={classNames(styles.button, styles.buttonAccent)}
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              Falar no WhatsApp
              <ArrowRight />
            </a>
          )}
          <a className={styles.cvLink} href={person.cv} download>
            <Download />
            Baixar currículo (PDF)
          </a>
        </div>
      </section>

      <section className={styles.channelsSection} aria-labelledby="channels-title">
        <h2 id="channels-title" className={styles.channelsHeading}>
          Canais diretos
        </h2>
        <ul className={styles.channelsList}>
          {channels.map((channel) => (
            <li key={channel.name} className={styles.channelItem}>
              <a
                className={styles.channelLink}
                href={channel.href}
                {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <span className={styles.channelInfo}>
                  <span className={styles.channelName}>{channel.name}</span>
                  <span className={styles.channelValue}>{channel.value}</span>
                </span>
                <span className={styles.channelArrow} aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
