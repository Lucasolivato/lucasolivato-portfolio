import "@/once-ui/styles/index.scss";
import "@/once-ui/tokens/index.scss";
import "@/app/globals.css";

import classNames from "classnames";

import { Footer, Header } from "@/components";
import { AmbientBackground } from "@/components/AmbientBackground";
import { baseURL, style } from "@/app/resources";

import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import { person, home } from "@/app/resources/content";
import { Column, Flex, ToastProvider } from "@/once-ui/components";

export async function generateMetadata() {
  return {
    metadataBase: new URL(`https://${baseURL}`),
    title: home.title,
    description: home.description,
    icons: {
      // O /favicon.ico já é declarado pelo Next a partir de src/app/favicon.ico.
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      title: home.title,
      description: home.description,
      url: `https://${baseURL}`,
      siteName: person.name,
      locale: "pt_BR",
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <Flex
      as="html"
      lang="pt-BR"
      background="page"
      data-neutral={style.neutral}
      data-brand={style.brand}
      data-accent={style.accent}
      data-solid={style.solid}
      data-solid-style={style.solidStyle}
      data-theme={style.theme}
      data-border={style.border}
      data-surface={style.surface}
      data-transition={style.transition}
      className={classNames(GeistSans.variable, GeistMono.variable)}
    >
      <ToastProvider>
        <Column style={{ minHeight: "100vh" }} as="body" fillWidth margin="0" padding="0">
          <AmbientBackground />
          <Flex fillWidth minHeight="16"></Flex>
          <Header />
          <Flex
            as="main"
            position="relative"
            zIndex={0}
            fillWidth
            paddingY="l"
            paddingX="l"
            horizontal="center"
            flex={1}
          >
            <Flex horizontal="center" fillWidth minHeight="0">
              {children}
            </Flex>
          </Flex>
          <Footer />
        </Column>
      </ToastProvider>
    </Flex>
  );
}
