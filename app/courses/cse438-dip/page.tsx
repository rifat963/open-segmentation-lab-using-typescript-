import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import ModuleZone from "@/components/ModuleZone";
import NotebookCard from "@/components/NotebookCard";
import { cse438CourseInfo, cse438Modules } from "@/data/courses";
import { cse438Notebooks } from "@/data/notebooks";

export const metadata: Metadata = {
  title: "CSE438 Digital Image Processing",
  description:
    "CSE438 Digital Image Processing course outline for Summer 2026 at East West University, with module pages for image representation, gray-level enhancement, spatial filtering, frequency processing, restoration, segmentation, and morphology.",
};

export default function CSE438Page() {
  const { objective, outcomes, assessment } = cse438CourseInfo;

  return (
    <>
      <PageHero
        eyebrow="Summer 2026 Course Outline"
        title="CSE438 Digital Image Processing"
        description="A 4-credit undergraduate course on how digital images are formed, represented, enhanced, filtered, restored, segmented, and analyzed for real-life engineering problems."
      />

      {/* ─── Course Snapshot ─────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title="Course Snapshot"
            subtitle="Based on the CSE438 Summer 2026 course outline from the Department of Computer Science and Engineering, East West University."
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
              <p>3 hours theory and 2 hours lab across 13 weeks.</p>
            </div>
            <div className="snapshot-card">
              <span>Instructor</span>
              <strong>Dr. Rifat</strong>
              <p>Dr. Mohammad Rifat Ahmmad Rashid, Room 646.</p>
            </div>
            <div className="snapshot-card">
              <span>Tools</span>
              <strong>Python</strong>
              <p>NumPy, OpenCV, SciPy, scikit-image, PyWavelets, Matplotlib.</p>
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
            subtitle="Each module occupies a full zone and opens into a dedicated page with lecture focus, an infographic section, and scenario-driven exploration."
          />
          <div className="module-zone-list">
            {cse438Modules.map((mod, i) => {
              const next = cse438Modules[i + 1];
              return (
                <ModuleZone
                  key={mod.slug}
                  number={mod.number}
                  title={mod.title}
                  summary={mod.summary}
                  badges={mod.badges}
                  moduleHref={`/courses/cse438-dip/${mod.slug}`}
                  nextHref={next ? `#module-${next.number}` : "#labs"}
                  nextLabel={next ? "Next Zone" : "Lab Track"}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Lab Track ───────────────────────────────────────── */}
      <section className="section" id="labs">
        <div className="container">
          <SectionTitle
            title="Laboratory Track"
            subtitle="The lab component runs in parallel with the lectures. Each lab asks students to implement, analyze results, and submit a report with source code, outputs, and discussion."
          />
          <div className="grid two">
            <div className="card">
              <h3>Labs 1-6: Representation, Enhancement and Filtering</h3>
              <ul className="topic-list">
                <li>Python tools, image I/O, color channels, histograms</li>
                <li>Sampling, quantization, pixel relationships, operations</li>
                <li>Point operations and gray-level transformations</li>
                <li>Histogram equalization and matching</li>
                <li>Smoothing filters with convolution and order-statistics</li>
                <li>Sharpening, unsharp masking, and high boost filtering</li>
              </ul>
            </div>
            <div className="card">
              <h3>Labs 7-12: Edges, Frequency, Restoration and Regions</h3>
              <ul className="topic-list">
                <li>Derivative filters and edge detection</li>
                <li>DFT and frequency domain filters</li>
                <li>DCT, wavelets, compression artifacts, Hough transform</li>
                <li>Noise modeling and restoration filters</li>
                <li>Thresholding and region-based segmentation</li>
                <li>Morphological operations and shape descriptors</li>
              </ul>
            </div>
          </div>

          <div className="course-outline-panel" style={{ marginTop: "24px" }}>
            <h3>Term Project</h3>
            <p>
              The course includes a proposal, report, presentation, and project
              demonstration mapped to CO4. Expected sections include abstract,
              background, problem statement, objectives, research questions, related
              work, materials and methods, results and discussion, conclusion,
              limitations, and future work.
            </p>
            <h3>Teaching Materials and Software</h3>
            <p>
              <strong>Primary text:</strong> R. C. Gonzalez and R. E. Woods,{" "}
              <em>Digital Image Processing</em>, Prentice-Hall.
            </p>
            <p>
              <strong>References:</strong> A. K. Jain,{" "}
              <em>Fundamentals of Digital Image Processing</em>; T. Acharya and A. K.
              Ray, <em>Image Processing: Principles and Applications</em>.
            </p>
            <p>
              <strong>Software:</strong> Python with NumPy, OpenCV, SciPy,
              scikit-image, PyWavelets, and Matplotlib.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Lab Notebooks ───────────────────────────────────── */}
      <section className="section compact section-teal" id="lab-notebooks">
        <div className="container">
          <SectionTitle
            title="Lab Notebooks"
            subtitle="Practical iPython notebooks for CSE438. Each notebook can be read as HTML and used as a starting point for lab practice."
          />
          <div className="grid auto">
            {cse438Notebooks.map((nb) => (
              <NotebookCard key={nb.title} {...nb} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
