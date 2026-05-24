import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Open Segmentation Lab — a free academic learning platform for computer vision and image processing, created by Dr. Mohammad Rifat Ahmmad Rashid at East West University.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Open Segmentation Lab"
        description="A free academic learning platform for computer vision and image processing, supporting students and researchers worldwide."
      />

      <section className="section">
        <div className="container about-grid">
          <div>
            <SectionTitle title="Project Mission" />
            <p style={{ color: "var(--color-muted)", lineHeight: 1.72, marginBottom: "20px" }}>
              Open Segmentation Lab was created to provide high-quality, free educational
              content for students learning computer vision and digital image processing.
              All tutorials, course pages, lab notebooks, and resource guides are freely
              accessible — no login, subscription, or backend account required.
            </p>
            <p style={{ color: "var(--color-muted)", lineHeight: 1.72, marginBottom: "20px" }}>
              The platform directly supports two undergraduate courses at the Department
              of Computer Science and Engineering, East West University:
            </p>
            <ul className="topic-list" style={{ marginBottom: "24px" }}>
              <li>
                <strong>CSE438 Digital Image Processing</strong> — fundamentals of image
                formation, enhancement, filtering, restoration, segmentation, and
                morphology
              </li>
              <li>
                <strong>CSE445 Computer Vision</strong> — deep learning for visual
                understanding including detection, segmentation, tracking, and
                self-supervised learning
              </li>
            </ul>
            <p style={{ color: "var(--color-muted)", lineHeight: 1.72, marginBottom: "20px" }}>
              Beyond course support, the site is a structured reference for researchers
              who want organized segmentation, detection, tracking, and image processing
              resources in one place — including evaluation metrics, dataset overviews,
              paper reading guides, and interactive tools.
            </p>

            <div className="callout accent">
              <strong>Free forever:</strong> This site will remain free with no tracking
              database, login walls, or paywalled content. If you find it useful, share
              it with other students and researchers.
            </div>

            <div style={{ marginTop: "32px" }}>
              <SectionTitle title="Contributing" />
              <p style={{ color: "var(--color-muted)", lineHeight: 1.72 }}>
                Error corrections, additional content suggestions, and improvements to
                the course material are welcome. Contact the instructor directly using
                the details below or raise an issue on the project repository.
              </p>
              <div style={{ marginTop: "16px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link className="btn btn-primary" href="/courses/cse438-dip">
                  CSE438 Course Page
                </Link>
                <Link className="btn btn-outline" href="/courses/cse445-cv">
                  CSE445 Course Page
                </Link>
              </div>
            </div>
          </div>

          <div>
            <div className="instructor-card">
              <h3>Instructor</h3>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "1.3rem",
                  marginBottom: "12px",
                }}
                aria-hidden="true"
              >
                MR
              </div>
              <p style={{ fontWeight: 700, color: "var(--color-primary-dark)", margin: "0 0 4px" }}>
                Mohammad Rifat Ahmmad Rashid
              </p>
              <p style={{ fontSize: "0.85rem", color: "var(--color-muted)", margin: "0 0 16px", lineHeight: 1.6 }}>
                Computer Vision Researcher | Associate Professor
                <br />
                Dept. of Computer Science and Engineering
                <br />
                East West University, Dhaka 1212, Bangladesh
              </p>

              <ul className="topic-list" style={{ marginBottom: "16px" }}>
                <li>Computer vision and image processing</li>
                <li>Deep learning for medical imaging</li>
                <li>Segmentation, detection, and tracking</li>
                <li>Self-supervised representation learning</li>
              </ul>

              <address
                style={{
                  fontStyle: "normal",
                  fontSize: "0.82rem",
                  color: "var(--color-muted)",
                  lineHeight: 1.65,
                  borderTop: "1px solid var(--color-border)",
                  paddingTop: "12px",
                }}
              >
                <a
                  href="mailto:rifat.rashid@ewubd.edu"
                  style={{ color: "var(--color-accent)", fontWeight: 600 }}
                >
                  rifat.rashid@ewubd.edu
                </a>
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
