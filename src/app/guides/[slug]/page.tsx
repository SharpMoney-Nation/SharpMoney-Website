import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumb, EndBand, JoinLink, JsonLd } from "@/components/site/bits";
import { Cover, CoverDefs } from "@/components/site/Cover";
import { GuideCard } from "@/components/site/GuideCard";
import SitePage from "@/components/site/SitePage";
import Toc from "@/components/site/Toc";
import { renderArticle } from "@/lib/articleHtml";
import { ARTICLES, getArticleBySlug } from "../articles";

// ============================================================================
// Generate static params for all articles
// ============================================================================
export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

// ============================================================================
// Dynamic metadata for SEO
// ============================================================================
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Guide Not Found" };
  }

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    keywords: article.keywords,
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url: `https://www.betsharpmoney.com/guides/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: ["Robbie Peterson"],
    },
    twitter: {
      title: article.metaTitle,
      description: article.metaDescription,
    },
    alternates: {
      canonical: `https://www.betsharpmoney.com/guides/${article.slug}`,
    },
  };
}

// ============================================================================
// Article Page
// ============================================================================
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const url = `https://www.betsharpmoney.com/guides/${article.slug}`;
  const { html, toc } = renderArticle(article.content);
  const next = ARTICLES.filter((a) => a.slug !== article.slug && a.category === article.category).slice(-3);
  const updated = new Date(`${article.updatedAt}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

  return (
    <SitePage look="page" current="Guides">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: article.headline,
              description: article.description,
              datePublished: article.publishedAt,
              dateModified: article.updatedAt,
              author: { "@type": "Person", name: "Robbie Peterson", url: "https://www.betsharpmoney.com/about" },
              publisher: { "@type": "Organization", name: "SharpMoney", logo: "https://www.betsharpmoney.com/logo.jpg" },
              ...(article.video ? { image: `https://www.betsharpmoney.com/img/guides/${article.video}.webp` } : {}),
              mainEntityOfPage: url,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Guides", item: "https://www.betsharpmoney.com/guides" },
                { "@type": "ListItem", position: 2, name: article.title, item: url },
              ],
            },
          ],
        }}
      />
      <CoverDefs />
      <div className="wrap">
        <div className={article.video ? "top ah" : "top ah hc"}>
          {!article.video && <Cover slug={article.slug} />}
          <Crumb path={[["Home", "/"], ["Guides", "/guides"], [article.title]]} />
          <h1>{article.headline}</h1>
          <p className="lead">{article.description}</p>
          <div className="by">
            <img src="/img/brand/sm-logo.png" alt="" width={44} height={28} />
            <b>
              By <Link href="/about">Robbie Peterson</Link>
            </b>
            <span>Updated {updated}</span>
            <span>{article.readTime}</span>
          </div>
        </div>
        <div className="art">
          <article className="pr">
            {article.shortAnswer && (
              <div className="sa">
                <b>Short answer</b>
                <p>{article.shortAnswer}</p>
              </div>
            )}
            <div dangerouslySetInnerHTML={{ __html: html }} />
          </article>
          <aside className="rail">
            <Toc items={toc} />
            {article.relatedTools.length > 0 && (
              <div>
                <h4>Free calculators</h4>
                <nav aria-label="Free calculators">
                  {article.relatedTools.map((t) => (
                    <Link key={t.slug} href={`/tools/${t.slug}`}>
                      {t.name}
                    </Link>
                  ))}
                </nav>
              </div>
            )}
            <JoinLink />
          </aside>
        </div>
        <section className="sec">
          <h2>Read next</h2>
          <div className="g3">
            {next.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
        <EndBand />
      </div>
    </SitePage>
  );
}
