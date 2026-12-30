import type { Metadata } from "next";
import { JoinBlock, Top } from "@/components/site/bits";
import Lessons from "@/components/site/Lessons";
import SitePage from "@/components/site/SitePage";
import { COURSE } from "@/data/course";

export const metadata: Metadata = {
  title: "Betting Academy — Free +EV Betting Course",
  description:
    "Learn +EV sports betting from scratch with the SharpMoney Betting Academy. 4 of 12 free lessons are ready, with short quizzes.",
  robots: {
    index: false,
    follow: false,
  },
  keywords: [
    "+EV betting course",
    "sports betting course",
    "learn sports betting",
    "expected value betting",
    "how to bet on sports",
    "profitable sports betting",
    "sports betting strategy",
    "betting academy",
    "free betting course",
    "plus EV betting tutorial",
    "sharp betting course",
    "line movement",
    "bankroll management",
  ],
  openGraph: {
    title: "Betting Academy — Free +EV Betting Course | SharpMoney",
    description:
      "Learn +EV sports betting from scratch. 4 of 12 free lessons are ready, with short quizzes.",
    url: "https://www.betsharpmoney.com/course",
  },
  twitter: {
    title: "Betting Academy — Free +EV Course | SharpMoney",
    description:
      "4 of 12 free lessons are ready, with short quizzes.",
  },
  alternates: {
    canonical: "https://www.betsharpmoney.com/course",
  },
};

export default function CoursePage() {
  const all = COURSE.flatMap((c) => c.lessons);
  return (
    <SitePage look="page">
      <div className="wrap">
        <Top
          title={
            <>
              Free betting <span className="c">course</span>
            </>
          }
          lead={`${all.filter((l) => l.video).length} of ${all.length} lessons are ready. More are coming.`}
        />
        <div style={{ maxWidth: 620 }}>
          <JoinBlock />
        </div>
        <section className="sec">
          <Lessons course={COURSE} />
        </section>
      </div>
    </SitePage>
  );
}
