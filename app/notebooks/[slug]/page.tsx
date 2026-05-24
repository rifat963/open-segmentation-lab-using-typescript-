import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { cse438Notebooks } from "@/data/notebooks";

type Props = { params: Promise<{ slug: string }> };

const slugMap: Record<string, number> = {
  "cse438-unet-crack-segmentation": 0,
  "cse438-deeplabv3-crack-segmentation": 1,
  "cse438-segformer-crack-segmentation": 2,
};

export function generateStaticParams() {
  return Object.keys(slugMap).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const idx = slugMap[slug];
  if (idx === undefined) return {};
  const nb = cse438Notebooks[idx];
  return { title: nb.title, description: nb.description };
}

export default async function NotebookPage({ params }: Props) {
  const { slug } = await params;
  const idx = slugMap[slug];
  if (idx === undefined) notFound();
  const nb = cse438Notebooks[idx];

  return (
    <>
      <PageHero
        eyebrow="Lab Notebook"
        title={nb.title}
        description={nb.description}
      />
      <section className="section">
        <div className="container">
          <div className="grid two">
            <div>
              <div className="badge-row" style={{ marginBottom: "16px" }}>
                {nb.topBadges.map((b) => (
                  <span key={b} className="badge">{b}</span>
                ))}
              </div>
              <div className="badge-row" style={{ marginBottom: "24px" }}>
                {nb.bottomBadges.map((b) => (
                  <span key={b} className="badge badge-primary">{b}</span>
                ))}
              </div>
              <div className="callout">
                This notebook is available as an interactive Kaggle notebook. Click
                &ldquo;Run on Kaggle&rdquo; to fork and run it with a free GPU.
              </div>
              <div style={{ marginTop: "20px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {nb.kaggleHref && (
                  <a
                    className="btn btn-primary"
                    href={nb.kaggleHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Run on Kaggle
                  </a>
                )}
                <Link className="btn btn-outline" href="/courses/cse438-dip#lab-notebooks">
                  ← All Notebooks
                </Link>
              </div>
            </div>
            <div className="card">
              <h3>What You Will Learn</h3>
              <ul className="topic-list">
                <li>Dataset loading and preprocessing pipeline</li>
                <li>Model architecture setup and configuration</li>
                <li>Training loop with mixed-precision support</li>
                <li>IoU and Dice metric evaluation</li>
                <li>Prediction visualization and overlay analysis</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
