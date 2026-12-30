import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/app/guides/articles";
import Calculator, { OddsChart } from "@/components/site/Calculator";
import { EndBand, Faq, JsonLd, Top } from "@/components/site/bits";
import { CoverDefs } from "@/components/site/Cover";
import { GuideCard } from "@/components/site/GuideCard";
import SitePage from "@/components/site/SitePage";
import { ToolCard } from "@/components/site/ToolCard";
import { TOOL_META } from "@/data/toolMeta";
import { defaults, getTool, readForm, TOOLS } from "@/lib/calculators";
import { pageMeta } from "@/lib/pageMeta";

type Props = { params: Promise<{ slug: string }> };

// Only the calculators we have. Any other address is a real "not found" page.
export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = TOOL_META[slug];
  if (!meta) return { title: "Free Betting Calculators & Tools" };
  // The page title stays exactly as Google knows it, without the "| SharpMoney" the layout adds.
  return pageMeta(`/tools/${slug}`, meta.title, meta.description, { title: { absolute: meta.title }, keywords: meta.keywords });
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  const guides = ARTICLES.filter((a) => a.relatedTools.some((t) => t.slug === slug)).slice(-3);
  const others = TOOLS.filter((t) => t !== tool);
  const more = [...others.filter((t) => t.group === tool.group), ...others.filter((t) => t.group !== tool.group)].slice(0, 3);

  return (
    <SitePage look="page" current="Tools">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Tools", item: "https://www.betsharpmoney.com/tools" },
                { "@type": "ListItem", position: 2, name: tool.name, item: `https://www.betsharpmoney.com/tools/${slug}` },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: tool.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
            },
          ],
        }}
      />
      <CoverDefs />
      <div className="wrap">
        <Top
          crumb={[["Home", "/"], ["Tools", "/tools"], [tool.name]]}
          title={
            <>
              {tool.name}
              {tool.isNew && (
                <>
                  {" "}
                  <span className="new" style={{ verticalAlign: "middle" }}>
                    New
                  </span>
                </>
              )}
            </>
          }
          lead={tool.answer}
        />
        {tool.chart ? <OddsChart /> : <Calculator slug={slug} first={readForm(tool, defaults(tool)).result} />}
        <section className="sec hx">
          <div>
            <h2>How it works</h2>
            <ol>
              {tool.how.map((x) => (
                <li className="fx" key={x}>
                  {x}
                </li>
              ))}
            </ol>
          </div>
          <div className="t1">
            <h2>Example</h2>
            <p>{tool.example}</p>
          </div>
        </section>
        <section className="sec">
          <h2>Questions</h2>
          <Faq items={tool.faq} />
        </section>
        {guides.length > 0 && (
          <section className="sec">
            <h2>Learn the idea</h2>
            <div className="g3">
              {guides.map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </section>
        )}
        <section className="sec">
          <h2>More calculators</h2>
          <div className="tg">
            {more.map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            <Link href="/tools">All {TOOLS.length} calculators →</Link>
          </p>
        </section>
        <EndBand />
      </div>
    </SitePage>
  );
}
