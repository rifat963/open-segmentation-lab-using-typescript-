import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import IoUDiceCalculator from "@/components/IoUDiceCalculator";

export const metadata: Metadata = {
  title: "Evaluation Metrics",
  description:
    "Complete reference for computer vision evaluation metrics: IoU, Dice, pixel accuracy, mIoU, Mask AP, and Panoptic Quality.",
};

const metrics = [
  {
    name: "Intersection over Union (IoU)",
    alias: "Jaccard Index",
    formula: "IoU = |A ∩ B| / |A ∪ B| = TP / (TP + FP + FN)",
    description:
      "IoU measures the overlap between predicted and ground-truth regions. Ranges from 0 (no overlap) to 1 (perfect). The primary metric for segmentation and detection tasks.",
    range: "0 – 1",
    useCase: "Segmentation, detection, tracking",
  },
  {
    name: "Dice Score",
    alias: "F1 Score",
    formula: "Dice = 2|A ∩ B| / (|A| + |B|) = 2TP / (2TP + FP + FN)",
    description:
      "Dice is the harmonic mean of precision and recall. More sensitive to small structures than IoU. Common in medical image segmentation where foreground is a small fraction.",
    range: "0 – 1",
    useCase: "Medical segmentation, binary masks",
  },
  {
    name: "Pixel Accuracy",
    alias: "PA",
    formula: "PA = Σ_c TP_c / total_pixels",
    description:
      "Fraction of correctly classified pixels across all classes. Simple but biased toward dominant classes. Always report alongside mIoU.",
    range: "0 – 1",
    useCase: "Semantic segmentation baselines",
  },
  {
    name: "Mean IoU (mIoU)",
    alias: "Mean Intersection over Union",
    formula: "mIoU = (1/C) Σ_c IoU_c",
    description:
      "IoU averaged over all C classes. The standard benchmark metric for semantic segmentation on PASCAL VOC, Cityscapes, and ADE20K.",
    range: "0 – 1",
    useCase: "Semantic segmentation benchmark",
  },
  {
    name: "Mask AP",
    alias: "Average Precision",
    formula: "AP = ∫ precision(r) dr  (area under P-R curve)",
    description:
      "Instance mask Average Precision computed at multiple IoU thresholds (0.50 to 0.95). Standard COCO metric for instance segmentation.",
    range: "0 – 100",
    useCase: "Instance segmentation (COCO)",
  },
  {
    name: "Panoptic Quality (PQ)",
    alias: "PQ",
    formula: "PQ = SQ × RQ  |  SQ = mean IoU of matched pairs, RQ = TP / (TP + ½FP + ½FN)",
    description:
      "PQ decomposes into Segmentation Quality and Recognition Quality. Computed separately for Things and Stuff, then averaged. IoU matching threshold is 0.5.",
    range: "0 – 1",
    useCase: "Panoptic segmentation",
  },
];

export default function MetricsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reference"
        title="Evaluation Metrics"
        description="Complete definitions, formulas, and practical guidance for computer vision evaluation metrics used in segmentation, detection, and tracking."
      />

      <section className="section">
        <div className="container">
          <SectionTitle
            title="Segmentation Metrics"
            subtitle="Formulas, ranges, and typical use cases for each metric."
          />
          <div className="metrics-grid">
            {metrics.map((m) => (
              <div className="metric-card" key={m.name}>
                <h3>{m.name}</h3>
                {m.alias !== m.name && (
                  <span className="badge" style={{ marginBottom: "10px", display: "inline-flex" }}>
                    {m.alias}
                  </span>
                )}
                <div className="formula">{m.formula}</div>
                <p style={{ color: "var(--color-muted)", fontSize: "0.87rem", marginBottom: "10px" }}>
                  {m.description}
                </p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <span className="badge badge-primary">Range: {m.range}</span>
                  <span className="badge">Use: {m.useCase}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact section-teal">
        <div className="container">
          <SectionTitle
            title="IoU vs Dice Visualized"
            subtitle="Visual comparison of IoU and Dice overlap metrics."
          />
          <div style={{ borderRadius: "12px", overflow: "hidden", marginBottom: "40px" }}>
            <Image
              src="/images/iou-dice-metrics.webp.png"
              alt="IoU and Dice score metrics — visual explanation of overlap measurement"
              width={1200}
              height={500}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <SectionTitle
            title="Interactive Calculator"
            subtitle="Compute IoU and Dice from TP, FP, FN values."
          />
          <IoUDiceCalculator />
        </div>
      </section>

      <section className="section compact">
        <div className="container">
          <div className="card">
            <h3>Choosing the Right Metric</h3>
            <ul className="topic-list">
              <li>
                <strong>Semantic segmentation:</strong> mIoU is the primary metric.
                Report per-class IoU for diagnostic analysis.
              </li>
              <li>
                <strong>Medical / binary segmentation:</strong> Dice is preferred
                because it is more sensitive to small foreground regions.
              </li>
              <li>
                <strong>Instance segmentation:</strong> Mask AP at COCO thresholds
                (AP50, AP75, AP) gives a comprehensive view.
              </li>
              <li>
                <strong>Panoptic segmentation:</strong> PQ reported separately for
                Things and Stuff then averaged.
              </li>
              <li>
                <strong>Object detection:</strong> mAP at IoU 0.5 (VOC) or
                averaged over 0.5:0.95 (COCO).
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
