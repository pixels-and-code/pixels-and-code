import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllCaseStudies } from "@/lib/content";
import {
  ScrollFadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ScrollFadeIn";
import { Label, Badge } from "@/components/ui";

export const metadata: Metadata = {
  title: "Writing | Pixels and Code",
  description:
    "Blog posts and case studies on frontend engineering, design systems, React, and building better user experiences.",
  alternates: {
    canonical: "/writing",
  },
};

interface WritingItem {
  href: string;
  type: string;
  title: string;
  excerpt: string;
  date: string;
  dateFormat: Intl.DateTimeFormatOptions;
  readingTime: string;
  tags: string[];
}

export default function WritingPage() {
  const posts: WritingItem[] = getAllPosts().map((post) => ({
    href: `/blog/${post.slug}`,
    type: "Blog post",
    title: post.frontmatter.title,
    excerpt: post.frontmatter.excerpt,
    date: post.frontmatter.date,
    dateFormat: { day: "numeric", month: "short", year: "numeric" },
    readingTime: post.readingTime,
    tags: post.frontmatter.tags ?? [],
  }));

  // Case study dates mark the end of a project, so they show month and year only
  const caseStudies: WritingItem[] = getAllCaseStudies()
    .filter((study) => study.frontmatter.linked)
    .map((study) => ({
      href: `/work/${study.slug}`,
      type: `Case study · ${study.frontmatter.company}`,
      title: study.frontmatter.title,
      excerpt: study.frontmatter.excerpt,
      date: study.frontmatter.date,
      dateFormat: { month: "short", year: "numeric" },
      readingTime: study.readingTime,
      tags: study.frontmatter.tags,
    }));

  const items = [...posts, ...caseStudies].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <section className="min-h-[60vh] px-7 pb-[130px] pt-[150px]">
      <ScrollFadeIn>
        <Label>Blog & case studies</Label>
        <h1 className="mt-6 font-display text-[clamp(3rem,8vw,7.5rem)] uppercase leading-[0.92] tracking-hero text-ink">
          Writing
        </h1>
        <p className="mt-8 max-w-[540px] text-lg leading-[1.6] text-muted">
          Blog posts and case studies on frontend engineering, design systems,
          and building better user experiences.
        </p>
      </ScrollFadeIn>

      {items.length === 0 ? (
        <ScrollFadeIn delay={0.15}>
          <p className="mt-20 text-lg text-muted">
            Nothing here yet. Check back soon.
          </p>
        </ScrollFadeIn>
      ) : (
        <StaggerContainer className="mt-20 flex flex-col gap-5" staggerDelay={0.15}>
          {items.map((item) => (
            <StaggerItem key={item.href}>
              <Link href={item.href} className="group block">
                <article className="grid items-center gap-6 rounded border border-line bg-card p-8 transition-all duration-[250ms] group-hover:-translate-y-1 group-hover:border-accent md:grid-cols-[180px,1fr,60px] md:gap-10 md:p-11">
                  <div>
                    <Label>{item.type}</Label>
                    <time
                      dateTime={item.date}
                      className="mt-3 block font-mono text-[13px] text-muted"
                    >
                      {new Date(item.date).toLocaleDateString("en-GB", item.dateFormat)}
                    </time>
                    <p className="mt-2 font-mono text-[13px] text-muted">
                      {item.readingTime}
                    </p>
                  </div>

                  <div>
                    <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] uppercase leading-[1.05] tracking-[-0.01em] text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-4 max-w-[640px] text-base leading-[1.65] text-muted">
                      {item.excerpt}
                    </p>
                    {item.tags.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className="font-display text-4xl text-accent md:justify-self-end"
                  >
                    ↗
                  </span>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </section>
  );
}
