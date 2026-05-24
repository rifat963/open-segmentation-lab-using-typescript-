import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Datasets",
  description:
    "Curated list of segmentation, detection, and computer vision datasets for research and coursework.",
};

const datasetGroups = [
  {
    category: "Semantic Segmentation",
    datasets: [
      { name: "PASCAL VOC 2012", size: "11,530 images", classes: "20", desc: "Standard semantic segmentation benchmark with pixel-level annotations for 20 object categories." },
      { name: "Cityscapes", size: "25,000 images", classes: "19", desc: "Urban street scene dataset with high-quality pixel-level annotations for autonomous driving research." },
      { name: "ADE20K", size: "25,210 images", classes: "150", desc: "Diverse indoor/outdoor scene parsing dataset with 150 semantic categories from MIT." },
      { name: "COCO Stuff", size: "164,000 images", classes: "171", desc: "COCO extended with stuff annotations for 91 background categories plus 80 thing categories." },
    ],
  },
  {
    category: "Instance Segmentation",
    datasets: [
      { name: "COCO", size: "330,000 images", classes: "80", desc: "The primary benchmark for instance segmentation with high-quality polygon annotations." },
      { name: "LVIS", size: "164,895 images", classes: "1,203", desc: "Large vocabulary instance segmentation with long-tail distribution and federated annotation." },
      { name: "Open Images v6", size: "9M images", classes: "350+", desc: "Massive dataset with instance mask, bounding box, and relationship annotations." },
    ],
  },
  {
    category: "Medical Imaging",
    datasets: [
      { name: "CrackSeg (Crack500)", size: "3,500 images", classes: "2", desc: "Concrete crack segmentation dataset used in the CSE438 lab notebooks." },
      { name: "ISIC Skin Lesion", size: "33,000+ images", classes: "9", desc: "Dermoscopy images for skin lesion classification and segmentation." },
      { name: "BraTS", size: "~2,000 scans", classes: "4", desc: "Brain tumor segmentation from multimodal MRI (T1, T1ce, T2, FLAIR)." },
      { name: "CheXpert", size: "224,316 studies", classes: "14", desc: "Large chest X-ray dataset with radiologist-annotated pathology labels." },
    ],
  },
  {
    category: "Remote Sensing and Agriculture",
    datasets: [
      { name: "DeepGlobe Land Cover", size: "1,146 images", classes: "7", desc: "Satellite imagery with land cover annotations: urban, agriculture, forest, water." },
      { name: "Plant Village", size: "54,000+ images", classes: "38", desc: "Crop disease classification dataset covering 14 crop species and 26 diseases." },
      { name: "iSAID", size: "2,806 images", classes: "15", desc: "Instance segmentation for aerial images — aircraft, vehicles, buildings, ships." },
    ],
  },
];

export default function DatasetsPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Datasets"
        description="Curated datasets for segmentation, detection, and computer vision research. Organized by task and domain."
      />

      <section className="section">
        <div className="container">
          <div className="callout accent">
            <strong>Dataset selection tip:</strong> Start with COCO or Cityscapes for
            general benchmarking. Use domain-specific datasets (medical, aerial) when
            training for a specific application. Check license terms before commercial use.
          </div>

          {datasetGroups.map((group) => (
            <div key={group.category} style={{ marginTop: "48px" }}>
              <SectionTitle title={group.category} />
              <div className="dataset-grid">
                {group.datasets.map((d) => (
                  <div className="dataset-card" key={d.name}>
                    <h3>{d.name}</h3>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      <span className="badge">{d.size}</span>
                      <span className="badge badge-primary">{d.classes} classes</span>
                    </div>
                    <p>{d.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
