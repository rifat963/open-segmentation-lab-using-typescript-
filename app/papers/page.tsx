import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Research Papers",
  description:
    "Timeline of segmentation model evolution, recommended readings, and a paper reading workflow for computer vision research.",
};

const timeline = [
  { year: "2014", title: "R-CNN", authors: "Girshick et al.", desc: "Regions with CNN features. First deep learning object detector combining region proposals and ConvNets." },
  { year: "2015", title: "FCN", authors: "Long, Shelhamer, Darrell", desc: "Fully Convolutional Networks for semantic segmentation. End-to-end pixel prediction without dense layers." },
  { year: "2015", title: "U-Net", authors: "Ronneberger et al.", desc: "Encoder-decoder with skip connections for biomedical image segmentation. Highly influential architecture." },
  { year: "2015", title: "Faster R-CNN", authors: "Ren et al.", desc: "Region Proposal Network integrates proposal generation into the network. Orders of magnitude faster than R-CNN." },
  { year: "2017", title: "Mask R-CNN", authors: "He et al.", desc: "Extends Faster R-CNN with a mask branch for instance segmentation. Introduces RoI Align." },
  { year: "2017", title: "DeepLab v3", authors: "Chen et al.", desc: "Atrous spatial pyramid pooling for multi-scale context. Strong semantic segmentation baseline." },
  { year: "2018", title: "DeepLab v3+", authors: "Chen et al.", desc: "Adds a decoder module to DeepLab v3 for sharper object boundary recovery." },
  { year: "2019", title: "Panoptic Segmentation", authors: "Kirillov et al.", desc: "Defines the panoptic task and Panoptic Quality metric. Unifies semantic and instance segmentation." },
  { year: "2020", title: "DETR", authors: "Carion et al.", desc: "End-to-end object detection with transformers. Bipartite matching loss eliminates NMS." },
  { year: "2020", title: "ViT", authors: "Dosovitskiy et al.", desc: "Image is worth 16×16 words. Pure transformer applied to image patches for classification." },
  { year: "2021", title: "SegFormer", authors: "Xie et al.", desc: "Mix Transformer encoder with all-MLP decoder. Efficient hierarchical features for segmentation." },
  { year: "2021", title: "DINO", authors: "Caron et al.", desc: "Self-supervised ViT training. Attention maps produce high-quality unsupervised segmentation." },
  { year: "2021", title: "MAE", authors: "He et al.", desc: "Masked autoencoders for ViT pretraining. Simple and scalable self-supervised approach." },
  { year: "2022", title: "Mask2Former", authors: "Cheng et al.", desc: "Universal transformer architecture for panoptic, instance, and semantic segmentation." },
  { year: "2023", title: "SAM", authors: "Kirillov et al.", desc: "Segment Anything Model. Promptable segmentation at scale with interactive point, box, or mask prompts." },
  { year: "2023", title: "DINOv2", authors: "Oquab et al.", desc: "Improved DINO with curated data and training improvements. Strong features for all dense tasks." },
];

export default function PapersPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Research Papers"
        description="Key papers in the evolution of segmentation, detection, and self-supervised computer vision. Organized chronologically."
      />

      <section className="section">
        <div className="container">
          <div className="grid two" style={{ gap: "40px" }}>
            <div>
              <SectionTitle title="How to Read a CV Paper" />
              <div className="lecture-list">
                {[
                  {
                    title: "1. Read the abstract and conclusion first",
                    desc: "Get the main claim and results before investing time in the method details.",
                  },
                  {
                    title: "2. Skim the figures and tables",
                    desc: "Architecture diagrams and comparison tables communicate the key ideas visually.",
                  },
                  {
                    title: "3. Read the method section carefully",
                    desc: "Understand each component. Ask: what problem does this solve? What is the inductive bias?",
                  },
                  {
                    title: "4. Reproduce the key experiment",
                    desc: "If an official code repository is available, run the baseline before reading supplementary details.",
                  },
                  {
                    title: "5. Read the related work",
                    desc: "Understand how the paper positions itself relative to prior work and what problem it claims to solve better.",
                  },
                ].map((step) => (
                  <div className="lecture-item" key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionTitle title="Reading Resources" />
              <div className="card" style={{ marginBottom: "16px" }}>
                <h3>Where to Find Papers</h3>
                <ul className="topic-list">
                  <li>arXiv cs.CV — preprint server for new CV papers</li>
                  <li>Papers With Code — papers + state-of-the-art + code</li>
                  <li>IEEE Xplore — CVPR, ICCV, ECCV proceedings</li>
                  <li>Semantic Scholar — citation network and recommendations</li>
                </ul>
              </div>
              <div className="card">
                <h3>Recommended Venues</h3>
                <ul className="topic-list">
                  <li>CVPR — IEEE Conference on Computer Vision and Pattern Recognition</li>
                  <li>ICCV — International Conference on Computer Vision</li>
                  <li>ECCV — European Conference on Computer Vision</li>
                  <li>NeurIPS, ICML — Machine learning conferences with CV tracks</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section compact section-teal">
        <div className="container">
          <SectionTitle
            title="Model Evolution Timeline"
            subtitle="Landmark papers from FCN (2015) to SAM (2023)."
          />
          <div className="timeline">
            {timeline.map((paper) => (
              <div className="timeline-item" key={`${paper.year}-${paper.title}`}>
                <div className="timeline-year">{paper.year}</div>
                <h3>{paper.title}</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--color-accent)", marginBottom: "4px" }}>
                  {paper.authors}
                </p>
                <p>{paper.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
