import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Self-Supervised Segmentation",
  description:
    "Learn self-supervised segmentation — representation learning, pseudo-mask generation, and low-annotation segmentation workflows using DINO and SAM.",
};

export default function SSLSegmentationPage() {
  return (
    <>
      <PageHero
        eyebrow="Computer Vision Tutorial"
        title="Self-Supervised Segmentation"
        description="Learn visual representations from unlabeled data, then use them for segmentation with minimal or no manual annotations."
      />

      <section className="section">
        <div className="container">
          <div className="grid two">
            <div>
              <SectionTitle title="Why Self-Supervised Learning?" />
              <p style={{ color: "var(--color-muted)", lineHeight: 1.72 }}>
                Pixel-level annotation is expensive. Self-supervised learning (SSL)
                pretrains encoders on unlabeled images so that when fine-tuned with
                only a few labeled examples, the model still achieves strong
                segmentation performance. Foundation models like SAM, DINO, and MAE
                have dramatically shifted the annotation bottleneck.
              </p>
            </div>
            <div className="card">
              <h3>SSL Segmentation Workflow</h3>
              <ul className="topic-list">
                <li>Pretrain encoder on unlabeled data</li>
                <li>Generate pseudo-masks using attention maps</li>
                <li>Fine-tune with limited labeled data</li>
                <li>Semi-supervised refinement</li>
                <li>Evaluation on standard benchmarks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section compact section-teal">
        <div className="container">
          <SectionTitle title="Pretraining Strategies" />
          <div style={{ borderRadius: "12px", overflow: "hidden", marginBottom: "32px" }}>
            <Image
              src="/images/ssl-segmentation-workflow.webp.png"
              alt="Self-supervised segmentation workflow — pretraining, pseudo-mask generation, and fine-tuning"
              width={1200}
              height={500}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <div className="module-infograph">
            {[
              { node: "1", title: "Contrastive", desc: "SimCLR and MoCo push apart different images and pull together augmented views of the same image." },
              { node: "2", title: "Self-Distillation", desc: "DINO uses teacher-student self-distillation. The student learns from the teacher's predictions without labels." },
              { node: "3", title: "Masked Autoencoders", desc: "MAE masks 75% of patches and trains the encoder-decoder to reconstruct missing pixels." },
              { node: "4", title: "Foundation Models", desc: "SAM and Grounding DINO are trained on massive datasets and generalize to new segmentation tasks with prompts." },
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
          <SectionTitle title="Key Methods" />
          <div className="metrics-grid">
            {[
              { name: "DINO", year: "2021", desc: "Self-supervised ViT training. The attention maps naturally segment objects without any labels." },
              { name: "DINOv2", year: "2023", desc: "Improved training recipe with curated data. Stronger features for dense prediction tasks." },
              { name: "MAE", year: "2021", desc: "Masked Autoencoder pretrains ViT by reconstructing heavily masked image patches." },
              { name: "SAM", year: "2023", desc: "Segment Anything Model prompted by clicks, boxes, or text. Zero-shot segmentation at scale." },
              { name: "SimCLR", year: "2020", desc: "Contrastive learning with large batch sizes and strong augmentations. Simple and effective." },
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
          <div style={{ textAlign: "center" }}>
            <Link className="btn btn-primary" href="/datasets">
              Explore Datasets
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
