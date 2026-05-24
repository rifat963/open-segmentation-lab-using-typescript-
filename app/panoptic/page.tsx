import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Panoptic Segmentation",
  description:
    "Learn panoptic segmentation — unified scene understanding combining semantic and instance segmentation. Covers Panoptic Quality (PQ) metric.",
};

export default function PanopticPage() {
  return (
    <>
      <PageHero
        eyebrow="Computer Vision Tutorial"
        title="Panoptic Segmentation"
        description="Assign every pixel a class label and, for countable objects (things), an instance identity. No pixel is left unlabeled."
      />

      <section className="section">
        <div className="container">
          <div style={{ marginBottom: "40px", borderRadius: "12px", overflow: "hidden" }}>
            <Image
              src="/images/semantic-instance-panoptic-comparison.png"
              alt="Side-by-side comparison of semantic, instance, and panoptic segmentation"
              width={1200}
              height={500}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <div className="grid two">
            <div>
              <SectionTitle title="Things vs. Stuff" />
              <p style={{ color: "var(--color-muted)", lineHeight: 1.72 }}>
                Panoptic segmentation unifies semantic and instance segmentation.
                <strong> Things</strong> are countable objects (cars, people, dogs) that
                get individual instance IDs. <strong>Stuff</strong> classes (sky, road,
                grass) are amorphous regions that receive only a class label.
              </p>
              <div className="callout">
                Panoptic = semantic (stuff + things classes) + instance (individual
                thing identities). Every pixel must be assigned exactly one (class,
                instance_id) pair.
              </div>
            </div>
            <div className="card">
              <h3>Panoptic Segmentation Properties</h3>
              <ul className="topic-list">
                <li>Complete pixel coverage — no background pixels</li>
                <li>Things: individual instance masks (like instance segmentation)</li>
                <li>Stuff: class-level regions (like semantic segmentation)</li>
                <li>Evaluation: Panoptic Quality (PQ)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section compact section-teal">
        <div className="container">
          <SectionTitle title="Panoptic Quality (PQ)" />
          <div className="grid two">
            <div className="card">
              <h3>PQ Formula</h3>
              <div className="code-panel">PQ = SQ × RQ

SQ = Σ IoU(p,g) / |TP|
RQ = |TP| / (|TP| + ½|FP| + ½|FN|)</div>
              <p style={{ fontSize: "0.85rem", color: "var(--color-muted)", marginTop: "10px" }}>
                PQ decomposes into Segmentation Quality (SQ) and Recognition Quality (RQ).
                Matching threshold: IoU ≥ 0.5.
              </p>
            </div>
            <div className="card">
              <h3>Key Architectures</h3>
              <ul className="topic-list">
                <li>Panoptic FPN — backbone + separate semantic and instance heads</li>
                <li>Panoptic DeepLab — bottom-up instance center voting</li>
                <li>MaX-DeepLab — fully end-to-end mask transformer</li>
                <li>Mask2Former — universal masked attention architecture</li>
                <li>OneFormer — task-conditioned universal segmentation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <Link className="btn btn-primary" href="/metrics">
              Full Metrics Reference
            </Link>{" "}
            <Link className="btn btn-outline" href="/semantic">
              ← Semantic Segmentation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
