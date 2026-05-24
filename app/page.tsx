import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import { cvTopics, appAreas } from "@/data/topics";

export const metadata: Metadata = {
  title: "Open Segmentation Lab | Computer Vision Learning Platform",
  description:
    "Free computer vision tutorials and EWU course materials covering image segmentation, object detection, object tracking, self-supervised learning, datasets, metrics, and research paper reading.",
};

export default function HomePage() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="hero">
        <div
          className="hero-bg"
          style={{ backgroundImage: "url('/images/Homepage_hero_banner2.png')" }}
          aria-hidden="true"
        />
        <div className="container hero-content">
          <p className="eyebrow">Computer Vision Learning Platform</p>
          <h1>Open Segmentation Lab</h1>
          <p>
            Free computer vision tutorials and EWU course materials covering image
            segmentation, object detection, object tracking, self-supervised learning,
            datasets, metrics, and research paper reading.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#topics">
              Browse Topics
            </a>
            <Link className="btn btn-secondary" href="/courses/cse445-cv">
              Computer Vision Course
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Courses ──────────────────────────────────────────── */}
      <section className="section" id="courses">
        <div className="container">
          <SectionTitle
            title="Courses at East West University"
            subtitle="Course pages for the undergraduate programs taught in the Department of Computer Science and Engineering, EWU, Dhaka. Each page lists modules, prerequisites, textbook references, lab environment, and practical notebook links."
          />
          <div className="grid two">
            <div className="course-feature-card">
              <span className="course-code-badge">CSE438</span>
              <h3>Digital Image Processing</h3>
              <p>
                An undergraduate course covering the fundamentals of image processing —
                from pixel-level operations and spatial filtering to frequency domain
                analysis, morphological processing, and classical segmentation techniques.
              </p>
              <ul className="topic-list">
                <li>Image fundamentals: representation, sampling, histograms</li>
                <li>Spatial filtering: mean, Gaussian, Laplacian, unsharp masking</li>
                <li>Frequency domain: DFT, Butterworth and Gaussian filters</li>
                <li>Morphological operations: erosion, dilation, opening, closing</li>
                <li>Segmentation: Canny edges, Otsu thresholding, watershed</li>
                <li>Image restoration: noise models and Wiener filtering</li>
              </ul>
              <Link className="btn btn-outline" href="/courses/cse438-dip">
                View Course Page
              </Link>
            </div>

            <div className="course-feature-card">
              <span className="course-code-badge cse445">CSE445</span>
              <h3>Computer Vision</h3>
              <p>
                An advanced course on deep learning for visual understanding —
                classification, detection, segmentation, vision transformers, and
                self-supervised representation learning using PyTorch and torchvision.
              </p>
              <ul className="topic-list">
                <li>CNN foundations: AlexNet, VGG, ResNet, EfficientNet</li>
                <li>Object detection: Faster R-CNN, YOLO, RetinaNet, DETR</li>
                <li>Semantic segmentation: FCN, DeepLab, SegFormer</li>
                <li>Instance &amp; panoptic: Mask R-CNN, Mask2Former</li>
                <li>Vision Transformers: ViT, DeiT, Swin Transformer</li>
                <li>Self-supervised learning: SimCLR, MAE, DINO, DINOv2</li>
              </ul>
              <Link className="btn btn-outline" href="/courses/cse445-cv">
                View Course Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Application Areas ────────────────────────────────── */}
      <section className="section compact">
        <div className="container">
          <SectionTitle
            title="Where Computer Vision Is Applied"
            subtitle="Pixel-level and object-level understanding is essential across medicine, agriculture, autonomous systems, and earth observation."
          />
          <div className="app-grid">
            {appAreas.map((area) => (
              <div className="app-card" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CV Topics ────────────────────────────────────────── */}
      <section className="section" id="topics">
        <div className="container">
          <SectionTitle
            title="Computer Vision Topics"
            subtitle="Each topic page is a self-contained tutorial with definitions, intuition, evaluation metrics, model families, and links into the CSE438 and CSE445 course flow."
          />
          <div className="topic-grid">
            {cvTopics.map((topic) => (
              <article
                key={topic.href}
                className={`topic-card${topic.featured ? " topic-card-featured" : ""}`}
              >
                <span className="topic-kicker">{topic.kicker}</span>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <ul className="topic-list">
                  {topic.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <Link className="topic-link" href={topic.href}>
                  Open tutorial
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
