import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { baseURL } from "@/app/resources";
import { person } from "@/app/resources/content";
import { formatDate } from "@/app/utils/formatDate";
import { getPosts } from "@/app/utils/utils";
import { CustomMDX } from "@/components/mdx";
import ScrollToHash from "@/components/ScrollToHash";
import styles from "@/components/work/CaseStudy.module.scss";

interface WorkParams {
  // No Next.js 15, os parâmetros de rota chegam como Promise.
  params: Promise<{
    slug: string;
  }>;
}

// Os estudos de caso são arquivos MDX conhecidos no build; qualquer outro slug é 404 de verdade.
export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: WorkParams) {
  const { slug } = await params;
  const post = getPosts(["src", "app", "work", "projects"]).find((item) => item.slug === slug);

  if (!post) {
    return;
  }

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;
  const ogImage = image
    ? `https://${baseURL}${image}`
    : `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      locale: "pt_BR",
      siteName: person.name,
      publishedTime,
      url: `https://${baseURL}/work/${post.slug}`,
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

export default async function Project({ params }: WorkParams) {
  const { slug } = await params;
  const post = getPosts(["src", "app", "work", "projects"]).find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const authorLine = post.metadata.team?.[0]
    ? `${post.metadata.team[0].name} · ${post.metadata.team[0].role}`
    : person.name;

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `https://${baseURL}${post.metadata.image}`
              : `https://${baseURL}/og?title=${encodeURIComponent(post.metadata.title)}`,
            url: `https://${baseURL}/work/${post.slug}`,
            author: {
              "@type": "Person",
              name: person.name,
            },
          }),
        }}
      />

      <div className={styles.container}>
        <Link href="/work" className={styles.backLink}>
          ← Projetos
        </Link>

        <header className={styles.header}>
          <h1 className={styles.title}>{post.metadata.title}</h1>
          <div className={styles.meta}>
            {post.metadata.publishedAt && (
              <time dateTime={post.metadata.publishedAt}>{formatDate(post.metadata.publishedAt)}</time>
            )}
            <span>{authorLine}</span>
          </div>
          {post.metadata.summary && <p className={styles.summary}>{post.metadata.summary}</p>}
        </header>

        {post.metadata.images.length > 0 && (
          <figure className={styles.heroMedia}>
            <Image
              priority
              width={1280}
              height={720}
              alt={post.metadata.title}
              src={post.metadata.images[0]}
              className={styles.heroImage}
            />
          </figure>
        )}

        <article className={styles.article}>
          <CustomMDX source={post.content} />
        </article>
      </div>

      <ScrollToHash />
    </div>
  );
}
