import Link from "next/link";

interface TrailBadge {
  label: string;
  href: string;
}

interface SiteTrailProps {
  courseCode: string;
  courseLabel: string;
  courseHref: string;
  currentLabel: string;
  badges?: TrailBadge[];
}

export default function SiteTrail({
  courseCode,
  courseLabel,
  courseHref,
  currentLabel,
  badges = [],
}: SiteTrailProps) {
  return (
    <nav className="site-trail" aria-label={`${courseLabel} module navigation`}>
      <div className="site-trail-inner">
        <Link className="site-trail-brand" href={courseHref}>
          <span className="site-trail-mark">{courseCode}</span>
          <span>{courseLabel}</span>
        </Link>
        <span className="site-trail-separator">&gt;</span>
        <Link className="site-trail-link" href={`${courseHref}#modules`}>
          Modules
        </Link>
        <span className="site-trail-separator">&gt;</span>
        <span className="site-trail-link">{currentLabel}</span>
        <span className="site-trail-spacer" />
        {badges.map((b) => (
          <Link key={b.href} className="site-trail-badge" href={b.href}>
            {b.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
