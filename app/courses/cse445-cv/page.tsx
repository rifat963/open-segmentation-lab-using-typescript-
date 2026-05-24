import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import ModuleZone from "@/components/ModuleZone";
import { cse445CourseInfo, cse445Modules } from "@/data/courses";

export const metadata: Metadata = {
  title: "CSE445 Computer Vision",
  description:
    "CSE445 Computer Vision course page at East West University, covering feature detection, camera geometry, stereo vision, motion analysis, object detection, tracking, and advances in computer vision.",
};

export default function CSE445Page() {
  const { objective, outcomes, assessment } = cse445CourseInfo;

  return (
    <>
      <PageHero
        eyebrow="Undergraduate Course"
        title="CSE445 Computer Vision"
        description="A 4-credit undergraduate course on deep learning for visual understanding — classification, detection, segmentation, vision transformers, and self-supervised representation learning."
      />

      {/* ─── Course Snapshot ─────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title="Course Snapshot"
            subtitle="From the Department of Computer Science and Engineering, East West University."
          />
          <div className="course-snapshot">
            <div className="snapshot-card">
              <span>Credits</span>
              <strong>3 + 1</strong>
              <p>Theory plus laboratory, 4 credits total.</p>
            </div>
            <div className="snapshot-card">
              <span>Contact</span>
              <strong>5 hrs/week</strong>
              <p>3 hours theory and 2 hours lab per week.</p>
            </div>
            <div className="snapshot-card">
              <span>Prerequisite</span>
              <strong>CSE246</strong>
              <p>Algorithms course required.</p>
            </div>
            <div className="snapshot-card">
              <span>Instructor</span>
              <strong>Dr. Rifat</strong>
              <p>Dr. Mohammad Rifat Ahmmad Rashid.</p>
            </div>
          </div>

          <div className="course-outline-panel">
            <h3>Course Objective</h3>
            <p>{objective}</p>
            <div className="grid two" style={{ marginTop: "20px" }}>
              <div>
                <h3>Course Outcomes</h3>
                <ul className="topic-list">
                  {outcomes.map((co) => (
                    <li key={co}>
                      <strong>{co.split(":")[0]}:</strong>
                      {co.split(":").slice(1).join(":")}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Assessment Map</h3>
                <ul className="topic-list">
                  {assessment.map((a) => (
                    <li key={a.item}>
                      {a.item}: {a.marks} marks
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Modules ─────────────────────────────────────────── */}
      <section className="section compact section-teal" id="modules">
        <div className="container">
          <SectionTitle
            title="Course Modules"
            subtitle="Module 8 is not included in the official course outline. Numbering is preserved as-is."
          />
          <div className="module-zone-list">
            {cse445Modules.map((mod, i) => {
              const next = cse445Modules[i + 1];
              return (
                <ModuleZone
                  key={mod.slug}
                  number={mod.number}
                  title={mod.title}
                  summary={mod.summary}
                  badges={mod.badges}
                  moduleHref={`/courses/cse445-cv/${mod.slug}`}
                  nextHref={next ? `#module-${next.number}` : undefined}
                  nextLabel="Next Zone"
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Teaching Resources ──────────────────────────────── */}
      <section className="section" id="resources">
        <div className="container">
          <SectionTitle
            title="Teaching Materials"
            subtitle="References and software used in CSE445."
          />
          <div className="course-outline-panel">
            <h3>Mini Project</h3>
            <p>
              Students design and implement a complete computer vision system mapped to
              CO4. The project includes a proposal, implementation report, and
              demonstration. Topics can include detection, segmentation, tracking, or
              multimodal vision.
            </p>
            <h3>Software and Frameworks</h3>
            <p>
              <strong>Primary tools:</strong> Python, PyTorch, torchvision, OpenCV,
              Hugging Face Transformers.
            </p>
            <p>
              <strong>Cloud compute:</strong> Google Colab, Kaggle Notebooks, or
              institutional GPU clusters for training runs.
            </p>
            <h3>Connection to Open Segmentation Lab</h3>
            <p>
              The topic pages on this site (semantic, instance, panoptic, object
              detection, tracking, SSL segmentation) directly support CSE445 modules.
              Each topic page links to relevant datasets, metrics, and research paper
              reading guides.
            </p>
            <div style={{ marginTop: "16px" }}>
              <Link className="btn btn-primary" href="/semantic">
                Segmentation Tutorials
              </Link>{" "}
              <Link className="btn btn-outline" href="/metrics">
                Evaluation Metrics
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
