import Link from "next/link";

interface ModuleZoneProps {
  number: string;
  title: string;
  summary: string;
  badges: string[];
  moduleHref: string;
  nextHref?: string;
  nextLabel?: string;
}

export default function ModuleZone({
  number,
  title,
  summary,
  badges,
  moduleHref,
  nextHref,
  nextLabel = "Next Zone",
}: ModuleZoneProps) {
  return (
    <article className="module-zone">
      <div className="module-number">
        <span>Module</span>
        <strong>{number}</strong>
      </div>
      <div>
        <h3>{title}</h3>
        <p>{summary}</p>
        <div className="module-meta">
          {badges.map((b) => (
            <span key={b} className="badge">
              {b}
            </span>
          ))}
        </div>
      </div>
      <div className="module-actions">
        <Link className="btn btn-primary" href={moduleHref}>
          Open Module
        </Link>
        {nextHref && (
          <Link className="btn btn-outline" href={nextHref}>
            {nextLabel}
          </Link>
        )}
      </div>
    </article>
  );
}
