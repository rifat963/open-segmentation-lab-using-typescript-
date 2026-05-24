"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";

const posts = [
  {
    category: "Tutorial",
    title: "Getting Started with Semantic Segmentation in PyTorch",
    excerpt:
      "A step-by-step guide to training your first semantic segmentation model using torchvision and a custom dataset loader.",
    date: "May 2026",
    readTime: "12 min",
  },
  {
    category: "Explainer",
    title: "IoU vs Dice: When to Use Which Metric",
    excerpt:
      "Both metrics measure overlap, but they have different sensitivity profiles. This post explains which to use for medical imaging versus general segmentation benchmarks.",
    date: "April 2026",
    readTime: "6 min",
  },
  {
    category: "Course",
    title: "CSE438 Lab 5: Spatial Filtering with OpenCV",
    excerpt:
      "Walk through the Lab 5 exercises: implementing mean, Gaussian, and median filters, comparing their noise reduction behavior on a test image.",
    date: "March 2026",
    readTime: "9 min",
  },
  {
    category: "Research",
    title: "Understanding Mask2Former: One Architecture for All Segmentation Tasks",
    excerpt:
      "A deep-dive into the Mask2Former architecture — masked attention, multi-scale features, and why it outperforms task-specific models on all three segmentation benchmarks.",
    date: "March 2026",
    readTime: "15 min",
  },
  {
    category: "Tutorial",
    title: "Setting Up a Kaggle Notebook for U-Net Crack Segmentation",
    excerpt:
      "Complete walkthrough for running the CSE438 U-Net lab notebook on Kaggle, including GPU setup, dataset mounting, and submitting results.",
    date: "February 2026",
    readTime: "8 min",
  },
  {
    category: "Explainer",
    title: "Panoptic Segmentation: Things, Stuff, and Why It Matters",
    excerpt:
      "Most real scenes contain both countable objects (things) and amorphous background (stuff). Panoptic segmentation handles both — here is why that matters.",
    date: "January 2026",
    readTime: "7 min",
  },
  {
    category: "Research",
    title: "SAM (Segment Anything Model): Interactive Segmentation at Scale",
    excerpt:
      "Meta's SAM model accepts point, box, or text prompts and segments arbitrary objects. This post explains the training pipeline, SA-1B dataset, and zero-shot capabilities.",
    date: "December 2025",
    readTime: "11 min",
  },
  {
    category: "Course",
    title: "CSE445 Module 5: Stereo Vision and Depth Estimation",
    excerpt:
      "Companion notes for Module 5 — epipolar geometry, disparity maps, and triangulation — with Python code using OpenCV's stereo block matching.",
    date: "November 2025",
    readTime: "13 min",
  },
];

const categories = ["All", "Tutorial", "Explainer", "Research", "Course"];

export default function BlogPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Articles and Resources"
        description="Tutorials, explainers, research notes, and course companion posts on computer vision and image processing."
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn${active === cat ? " active" : ""}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="blog-grid">
            {filtered.map((post) => (
              <article className="blog-card" key={post.title}>
                <div className="blog-card-body">
                  <p className="blog-card-category">{post.category}</p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <div className="blog-card-footer">
                  <span>{post.date}</span>
                  <span>{post.readTime} read</span>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p style={{ color: "var(--color-muted)", textAlign: "center", padding: "40px 0" }}>
              No posts in this category yet.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
