import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SegmentationPlayground from "@/components/SegmentationPlayground";

export const metadata: Metadata = {
  title: "Interactive Playground",
  description:
    "Browser-based interactive segmentation simulator. Toggle between semantic, instance, and panoptic modes with IoU and Dice calculators.",
};

export default function PlaygroundPage() {
  return (
    <>
      <PageHero
        eyebrow="Interactive Tool"
        title="Segmentation Playground"
        description="Explore semantic, instance, and panoptic segmentation concepts interactively. All computation runs in the browser — no server required."
      />
      <section className="section">
        <div className="container">
          <SegmentationPlayground />
        </div>
      </section>
    </>
  );
}
