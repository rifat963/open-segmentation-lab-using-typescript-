import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SiteTrail from "@/components/SiteTrail";
import { cse445Modules } from "@/data/courses";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return cse445Modules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mod = cse445Modules.find((m) => m.slug === slug);
  if (!mod) return {};
  return {
    title: `Module ${mod.number} ${mod.title} | CSE445`,
    description: mod.summary,
  };
}

export default async function CSE445ModulePage({ params }: Props) {
  const { slug } = await params;
  const mod = cse445Modules.find((m) => m.slug === slug);
  if (!mod) notFound();

  const idx = cse445Modules.findIndex((m) => m.slug === slug);
  const next = cse445Modules[idx + 1];

  const trailBadges = next
    ? [{ label: `Next: Module ${next.number}`, href: `/courses/cse445-cv/${next.slug}` }]
    : [];

  return (
    <>
      <SiteTrail
        courseCode="445"
        courseLabel="CSE445"
        courseHref="/courses/cse445-cv"
        currentLabel={`Module ${mod.number}`}
        badges={trailBadges}
      />

      <PageHero
        eyebrow={`Module ${mod.number}`}
        title={mod.title}
        description={mod.summary}
      />

      <section className="section">
        <div className="container module-page-grid">
          <article>
            {/* ─── Lecture Focus ─── */}
            <div className="section-title" style={{ textAlign: "left" }}>
              <h2>Lecture Focus</h2>
              <p>Mapped to {mod.outcomes.join(", ")} from the CSE445 course outline.</p>
            </div>

            <div className="lecture-list">
              {mod.lectures.map((lec) => (
                <div className="lecture-item" key={lec.title}>
                  <h3>{lec.title}</h3>
                  <p>{lec.description}</p>
                </div>
              ))}
            </div>

            {/* ─── Infograph ─── */}
            <section className="section compact">
              <div className="section-title" style={{ textAlign: "left" }}>
                <h2>Infographic</h2>
                <p>Key stages and concepts for this module.</p>
              </div>
              <div className="module-infograph">
                {mod.infograph.map((step) => (
                  <div className="infograph-step" key={step.node}>
                    <span className="node">{step.node}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ─── Scenarios ─── */}
            <section className="section compact section-teal">
              <div className="section-title" style={{ textAlign: "left" }}>
                <h2>Scenario Driven Exploration</h2>
              </div>
              <div className="scenario-grid">
                {mod.scenarios.map((sc) => (
                  <div className="scenario-card" key={sc.title}>
                    <h3>{sc.title}</h3>
                    <p>{sc.prompt}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* ─── Sidebar ─── */}
          <aside className="module-sidebar">
            <div className="card">
              <h3>Key Terms</h3>
              <ul className="topic-list">
                {mod.keyTerms.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="card" style={{ marginTop: "16px" }}>
              <h3>Navigation</h3>
              <ul className="topic-list">
                <li>
                  <Link href="/courses/cse445-cv">← Back to CSE445</Link>
                </li>
                {next && (
                  <li>
                    <Link href={`/courses/cse445-cv/${next.slug}`}>
                      Next: Module {next.number} →
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
