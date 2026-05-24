import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Open Segmentation Lab | Computer Vision Learning Platform",
    template: "%s | Open Segmentation Lab",
  },
  description:
    "A free computer vision learning platform with tutorials on segmentation, object detection, object tracking, evaluation metrics, datasets, research papers, and EWU course materials.",
  openGraph: {
    siteName: "Open Segmentation Lab",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
