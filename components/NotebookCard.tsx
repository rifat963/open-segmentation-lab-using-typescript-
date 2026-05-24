import Link from "next/link";

interface NotebookCardProps {
  title: string;
  description: string;
  topBadges: string[];
  bottomBadges: string[];
  notebookHref: string;
  kaggleHref?: string;
}

export default function NotebookCard({
  title,
  description,
  topBadges,
  bottomBadges,
  notebookHref,
  kaggleHref,
}: NotebookCardProps) {
  return (
    <div className="kaggle-card">
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
          marginBottom: "14px",
        }}
      >
        <div>
          <div className="badge-row" style={{ marginBottom: "10px" }}>
            {topBadges.map((b) => (
              <span key={b} className="badge">
                {b}
              </span>
            ))}
          </div>
          <h2 style={{ margin: "0 0 8px" }}>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <div className="badge-row" style={{ marginBottom: "18px" }}>
        {bottomBadges.map((b) => (
          <span key={b} className="badge">
            {b}
          </span>
        ))}
      </div>
      <div className="button-row">
        <Link className="kaggle-btn" href={notebookHref}>
          Read Notebook
        </Link>
        {kaggleHref && (
          <a
            className="btn btn-outline"
            href={kaggleHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Run on Kaggle
          </a>
        )}
      </div>
    </div>
  );
}
