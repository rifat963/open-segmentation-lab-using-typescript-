import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <nav className="footer-trail" aria-label="Footer quick navigation">
          <Link className="footer-trail-brand" href="/">
            <span className="footer-trail-mark">OSL</span>
            <span>Open Segmentation Lab</span>
          </Link>
          <span className="footer-trail-separator">&gt;</span>
          <Link className="footer-trail-link" href="/courses/cse438-dip">
            CSE438 DIP
          </Link>
          <span className="footer-trail-separator">&gt;</span>
          <Link className="footer-trail-link" href="/courses/cse445-cv">
            CSE445 CV
          </Link>
          <span className="footer-trail-spacer" />
          <Link className="footer-trail-badge" href="/semantic">
            Segmentation
          </Link>
          <Link className="footer-trail-badge" href="/object-detection">
            Detection
          </Link>
          <Link className="footer-trail-badge" href="/tracking">
            Tracking
          </Link>
        </nav>

        <div className="footer-grid">
          <div className="footer-brand-block">
            <p className="footer-brand-title">Open Segmentation Lab</p>
            <p className="footer-tagline">
              Free computer vision tutorials and EWU course materials for
              segmentation, detection, tracking, metrics, datasets, and research
              reading.
            </p>
            <address className="footer-contact">
              <strong>Mohammad Rifat Ahmmad Rashid</strong>
              Computer Vision Researcher | Associate Professor
              <br />
              Dept. of Computer Science and Engineering
              <br />
              East West University, Dhaka 1212, Bangladesh
              <br />
              <a href="mailto:rifat.rashid@ewubd.edu">
                rifat.rashid@ewubd.edu
              </a>
            </address>
          </div>

          <nav className="footer-nav-section" aria-label="Computer vision topics">
            <p className="footer-heading">Computer Vision</p>
            <ul className="footer-nav-list">
              <li><Link href="/semantic">Semantic Segmentation</Link></li>
              <li><Link href="/instance">Instance Segmentation</Link></li>
              <li><Link href="/panoptic">Panoptic Segmentation</Link></li>
              <li><Link href="/object-detection">Object Detection</Link></li>
              <li><Link href="/tracking">Object Tracking</Link></li>
              <li><Link href="/ssl-segmentation">Self-Supervised Learning</Link></li>
            </ul>
          </nav>

          <nav className="footer-nav-section" aria-label="Courses">
            <p className="footer-heading">Courses</p>
            <ul className="footer-nav-list">
              <li><Link href="/courses/cse438-dip">CSE438 Digital Image Processing</Link></li>
              <li><Link href="/courses/cse445-cv">CSE445 Computer Vision</Link></li>
            </ul>
          </nav>

          <nav className="footer-nav-section" aria-label="Resources">
            <p className="footer-heading">Resources</p>
            <ul className="footer-nav-list">
              <li><Link href="/metrics">Evaluation Metrics</Link></li>
              <li><Link href="/papers">Research Papers</Link></li>
              <li><Link href="/datasets">Datasets</Link></li>
              <li><Link href="/playground">Interactive Playground</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            Educational content is free for students and researchers. No login,
            backend, or tracking database is required.
          </p>
          <a className="footer-back-top" href="#main">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
