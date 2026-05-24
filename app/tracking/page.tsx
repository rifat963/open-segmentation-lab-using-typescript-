import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Object Tracking",
  description:
    "Learn object tracking — follow objects across video frames using Kalman filter, IoU association, SORT, DeepSORT, and ByteTrack.",
};

export default function TrackingPage() {
  return (
    <>
      <PageHero
        eyebrow="Computer Vision Tutorial"
        title="Object Tracking"
        description="Follow objects across video frames by combining detections, motion models, appearance features, and identity association."
      />

      <section className="section">
        <div className="container">
          <div className="grid two">
            <div>
              <SectionTitle title="Tracking-by-Detection" />
              <p style={{ color: "var(--color-muted)", lineHeight: 1.72 }}>
                Modern multi-object tracking uses a detect-then-track paradigm. A
                detector runs on each frame independently. A tracker maintains a set of
                active tracklets and associates new detections to existing tracks using
                motion prediction and appearance matching.
              </p>
              <div className="callout">
                <strong>Key challenge:</strong> Identity switches during occlusion.
                When an object disappears behind another and reappears, the tracker must
                decide whether to assign the original identity or a new one.
              </div>
            </div>
            <div className="card">
              <h3>Tracker Components</h3>
              <ul className="topic-list">
                <li>Motion model: Kalman filter predicts next position</li>
                <li>Association: Hungarian algorithm + IoU cost matrix</li>
                <li>Appearance: Re-ID embedding for long-range matching</li>
                <li>Track lifecycle: new, active, occluded, deleted</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section compact section-teal">
        <div className="container">
          <SectionTitle title="Tracking Pipeline" />
          <div className="module-infograph">
            {[
              { node: "1", title: "Detect", desc: "A per-frame detector produces bounding boxes and class scores." },
              { node: "2", title: "Predict", desc: "Kalman filter predicts each active track's state in the new frame." },
              { node: "3", title: "Associate", desc: "Hungarian algorithm matches predicted tracks to detections by IoU or appearance cost." },
              { node: "4", title: "Update", desc: "Matched tracks are updated with new measurements; unmatched tracks age toward deletion." },
            ].map((s) => (
              <div className="infograph-step" key={s.node}>
                <span className="node">{s.node}</span>
                <div><h3>{s.title}</h3><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle title="Key Trackers" />
          <div className="metrics-grid">
            {[
              { name: "SORT", year: "2016", desc: "Simple Online and Realtime Tracking. Kalman filter + IoU assignment. Fast but no appearance model." },
              { name: "DeepSORT", year: "2017", desc: "Adds a deep appearance descriptor (ReID) to SORT for better identity retention during occlusion." },
              { name: "ByteTrack", year: "2022", desc: "Recovers low-score detections by associating them to unmatched tracks. Reduces missed detections significantly." },
              { name: "BoT-SORT", year: "2022", desc: "Combines camera motion compensation, IoU and ReID matching in a strong multi-stage association framework." },
              { name: "StrongSORT", year: "2022", desc: "Enhanced SORT with improved Kalman state, EMA appearance update, and global linear assignment." },
            ].map((m) => (
              <div className="metric-card" key={m.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <h3 style={{ margin: 0 }}>{m.name}</h3>
                  <span className="badge">{m.year}</span>
                </div>
                <p style={{ color: "var(--color-muted)", fontSize: "0.88rem", margin: 0 }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="container">
          <div className="card">
            <h3>MOT Metrics</h3>
            <ul className="topic-list">
              <li><strong>MOTA</strong> — Multi-Object Tracking Accuracy: combines FP, FN, and ID switches</li>
              <li><strong>IDF1</strong> — ID F1 score: measures identity consistency over time</li>
              <li><strong>HOTA</strong> — Higher Order Tracking Accuracy: balances detection and association quality</li>
              <li><strong>IDS</strong> — Identity Switches: counts how often track identity changes</li>
            </ul>
          </div>
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <Link className="btn btn-primary" href="/metrics">
              Full Metrics Reference
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
