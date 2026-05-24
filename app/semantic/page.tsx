import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Semantic Segmentation",
  description:
    "Learn semantic segmentation — pixel-wise classification using encoder-decoder architectures, multiscale context, and semantic metrics. Covers FCN, U-Net, DeepLab, SegFormer.",
};

const models = [
  {
    name: "FCN",
    year: "2015",
    description:
      "Fully Convolutional Networks replaced dense layers with convolutional layers, enabling end-to-end pixel-wise prediction at any input size.",
  },
  {
    name: "U-Net",
    year: "2015",
    description:
      "U-Net introduced skip connections between encoder and decoder for precise localization, originally designed for biomedical image segmentation.",
  },
  {
    name: "DeepLab v3+",
    year: "2018",
    description:
      "DeepLab v3+ uses atrous spatial pyramid pooling (ASPP) and separable convolutions to capture multi-scale context efficiently.",
  },
  {
    name: "SegFormer",
    year: "2021",
    description:
      "SegFormer combines a hierarchical Mix Transformer encoder with a lightweight all-MLP decoder for efficient high-resolution segmentation.",
  },
  {
    name: "Mask2Former",
    year: "2022",
    description:
      "Mask2Former uses a universal masked-attention transformer that handles semantic, instance, and panoptic segmentation with a single architecture.",
  },
];

export default function SemanticPage() {
  return (
    <>
      <PageHero
        eyebrow="Computer Vision Tutorial"
        title="Semantic Segmentation"
        description="Assign a class label to every pixel in an image. Semantic segmentation is the foundation of dense prediction tasks — from medical organ delineation to autonomous driving scene parsing."
      />

      <section className="section">
        <div className="container">
          <div className="grid two">
            <div>
              <SectionTitle title="What Is Semantic Segmentation?" />
              <p style={{ color: "var(--color-muted)", lineHeight: 1.72 }}>
                Semantic segmentation classifies every pixel into one of a predefined
                set of categories. Unlike object detection, it produces a dense output
                map the same size as the input image. Unlike instance segmentation, it
                does not distinguish individual instances of the same class.
              </p>
              <div className="callout">
                <strong>Key insight:</strong> The network must learn both global context
                (what object category?) and local detail (exactly which pixels?). This
                tension between spatial resolution and semantic abstraction drives most
                architectural innovations.
              </div>
            </div>
            <div className="card">
              <h3>Quick Facts</h3>
              <ul className="topic-list">
                <li>Output: H × W class label map</li>
                <li>No instance identity — each class is one region</li>
                <li>Evaluation: mIoU (mean Intersection over Union)</li>
                <li>Related tasks: panoptic, instance, scene parsing</li>
              </ul>
              <h3 style={{ marginTop: "16px" }}>Common Datasets</h3>
              <ul className="topic-list">
                <li>PASCAL VOC 2012 — 20 classes</li>
                <li>Cityscapes — urban driving, 19 classes</li>
                <li>ADE20K — 150 categories, indoor and outdoor</li>
                <li>COCO Stuff — 171 semantic categories</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section compact section-teal">
        <div className="container">
          <SectionTitle
            title="How Dense Prediction Works"
            subtitle="The encoder extracts a semantic feature hierarchy; the decoder recovers spatial detail."
          />
          <div className="module-infograph">
            <div className="infograph-step">
              <span className="node">1</span>
              <div>
                <h3>Encoder</h3>
                <p>A backbone (ResNet, ViT) progressively downsamples the image into rich semantic feature maps.</p>
              </div>
            </div>
            <div className="infograph-step">
              <span className="node">2</span>
              <div>
                <h3>Context Module</h3>
                <p>ASPP, PAFPN, or attention layers aggregate multi-scale context for global understanding.</p>
              </div>
            </div>
            <div className="infograph-step">
              <span className="node">3</span>
              <div>
                <h3>Decoder</h3>
                <p>Upsampling (bilinear or transposed convolution) and skip connections recover fine spatial detail.</p>
              </div>
            </div>
            <div className="infograph-step">
              <span className="node">4</span>
              <div>
                <h3>Prediction</h3>
                <p>A 1×1 convolution projects to C channels (one per class). Softmax assigns per-pixel probabilities.</p>
              </div>
            </div>
          </div>
          <div style={{ marginTop: "32px", borderRadius: "12px", overflow: "hidden" }}>
            <Image
              src="/images/how_dense_prediction_work.png"
              alt="How dense prediction works — encoder-decoder pipeline diagram"
              width={1200}
              height={600}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            title="Model Families"
            subtitle="Five architectures that shaped modern semantic segmentation."
          />
          <div className="metrics-grid">
            {models.map((m) => (
              <div className="metric-card" key={m.name}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <h3 style={{ margin: 0 }}>{m.name}</h3>
                  <span className="badge">{m.year}</span>
                </div>
                <p style={{ color: "var(--color-muted)", fontSize: "0.88rem", margin: 0 }}>
                  {m.description}
                </p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "40px", borderRadius: "12px", overflow: "hidden" }}>
            <Image
              src="/images/model-evolution-timeline.webp.png"
              alt="Model evolution timeline for semantic segmentation — from FCN to Mask2Former"
              width={1200}
              height={500}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="container">
          <SectionTitle title="Evaluation Metrics" />
          <div className="grid two">
            <div className="card">
              <h3>Mean IoU (mIoU)</h3>
              <p style={{ color: "var(--color-muted)", fontSize: "0.88rem" }}>
                Intersection over Union averaged over all classes. The standard metric
                for semantic segmentation benchmarks. Values range 0–1; higher is better.
              </p>
              <div className="code-panel">IoU_c = TP / (TP + FP + FN)</div>
            </div>
            <div className="card">
              <h3>Pixel Accuracy</h3>
              <p style={{ color: "var(--color-muted)", fontSize: "0.88rem" }}>
                Fraction of correctly classified pixels. Simple but biased toward large
                classes. Always report alongside mIoU.
              </p>
              <div className="code-panel">
                PA = Σ_c TP_c / total_pixels
              </div>
            </div>
          </div>
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <Link className="btn btn-primary" href="/metrics">
              Full Metrics Reference
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
