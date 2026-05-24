import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Object Detection",
  description:
    "Learn object detection — detect and localize objects using bounding boxes. Covers Faster R-CNN, YOLO, RetinaNet, DETR, and mAP evaluation.",
};

export default function ObjectDetectionPage() {
  return (
    <>
      <PageHero
        eyebrow="Computer Vision Tutorial"
        title="Object Detection"
        description="Detect and localize multiple objects in a single image using bounding boxes, class labels, and confidence scores."
      />

      <section className="section">
        <div className="container">
          <div className="grid two">
            <div>
              <SectionTitle title="Detection Paradigms" />
              <p style={{ color: "var(--color-muted)", lineHeight: 1.72 }}>
                Object detection has evolved from two-stage detectors (propose regions,
                then classify) to single-stage detectors (predict directly on a grid),
                and finally to transformer-based end-to-end detectors that use set
                prediction loss and bipartite matching.
              </p>
            </div>
            <div className="card">
              <h3>Output Format</h3>
              <ul className="topic-list">
                <li>Bounding box: (x, y, width, height)</li>
                <li>Class label: one of N categories</li>
                <li>Confidence score: 0–1</li>
                <li>Optional: keypoints, 3D box, rotation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section compact section-teal">
        <div className="container">
          <SectionTitle title="Detection Pipeline" />
          <div className="module-infograph">
            {[
              { node: "1", title: "Backbone", desc: "CNN or ViT extracts multi-scale feature maps from the input image." },
              { node: "2", title: "Neck", desc: "FPN or PANet aggregates features from multiple scales for small-to-large objects." },
              { node: "3", title: "Head", desc: "Classification and regression branches predict class probabilities and box deltas." },
              { node: "4", title: "NMS", desc: "Non-maximum suppression removes duplicate boxes for the same object." },
            ].map((s) => (
              <div className="infograph-step" key={s.node}>
                <span className="node">{s.node}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle title="Key Architectures" />
          <div className="metrics-grid">
            {[
              { name: "Faster R-CNN", year: "2015", desc: "Two-stage detector with Region Proposal Network. Strong accuracy baseline; slower than single-stage detectors." },
              { name: "RetinaNet", year: "2017", desc: "Single-stage with focal loss to address class imbalance. FPN backbone for multi-scale detection." },
              { name: "YOLOv8", year: "2023", desc: "Anchor-free YOLO variant with decoupled head. Fast and accurate for real-time applications." },
              { name: "SSD", year: "2016", desc: "Multi-box detection across multiple feature map scales. Balances speed and accuracy." },
              { name: "DETR", year: "2020", desc: "End-to-end transformer detector using bipartite set prediction. Eliminates NMS post-processing." },
              { name: "DINO", year: "2022", desc: "Improved DETR with DAB positional queries, contrastive denoising, and improved training convergence." },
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
            <h3>mAP Evaluation</h3>
            <p style={{ color: "var(--color-muted)", fontSize: "0.88rem" }}>
              Mean Average Precision (mAP) is the standard detection metric. COCO mAP
              averages over IoU thresholds from 0.5 to 0.95 in 0.05 steps and over all
              object classes. A match is a true positive when the predicted box has IoU
              ≥ threshold with a ground-truth box.
            </p>
            <div className="code-panel">AP = area under precision-recall curve
mAP = mean AP over all classes
COCO mAP = mean AP @ IoU[0.5:0.05:0.95]</div>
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
