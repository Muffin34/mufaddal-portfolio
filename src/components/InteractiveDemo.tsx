import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Expand, LoaderCircle } from "lucide-react";
import { Modal } from "./Portfolio";
import "./InteractiveDemo.css";

type Demo = {
  enabled: boolean;
  title: string;
  label: string;
  url: string;
  image: string;
  imageAlt: string;
  description: string;
  contribution?: string;
  highlights: string[];
};

export function DemoViewer({
  demo,
  onClose,
}: {
  demo: Demo;
  onClose: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Modal title={demo.title} onClose={onClose} className="demo-dialog">
      <div className="demo-viewer-toolbar">
        <span>{demo.label}</span>
        <a href={demo.url} target="_blank" rel="noopener noreferrer">
          Open in new tab <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      {!loaded && (
        <p className="demo-load-status" role="status">
          {!slow && (
            <LoaderCircle size={16} className="spin" aria-hidden="true" />
          )}
          {slow
            ? "Taking longer than expected. You can open the demo in a new tab."
            : "Loading course..."}
        </p>
      )}
      <iframe
        className="demo-frame"
        src={demo.url}
        title={`${demo.title} interactive course`}
        sandbox="allow-scripts allow-same-origin"
        allow="autoplay; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => setLoaded(true)}
      />
    </Modal>
  );
}

export default function InteractiveDemo({
  demo,
  compact = false,
}: {
  demo?: Demo;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  if (!demo?.enabled) return null;
  // CMS links can change; only embed secure, credential-free web addresses.
  try {
    const url = new URL(demo.url);
    if (url.protocol !== "https:" || url.username || url.password) return null;
  } catch {
    return null;
  }

  return (
    <article
      className={compact ? "interactive-demo demo-card" : "interactive-demo"}
      id="interactive-demo"
      aria-labelledby="demo-title"
    >
      <button
        className="demo-preview"
        onClick={() => setOpen(true)}
        aria-label={`Preview ${demo.title}`}
        aria-haspopup="dialog"
      >
        <img
          src={demo.image}
          alt={demo.imageAlt}
          loading={compact ? "eager" : "lazy"}
          decoding="async"
        />
        <span className="demo-preview-caption">
          <span>Preview interactive demo</span>
          <Expand size={18} aria-hidden="true" />
        </span>
      </button>
      <div className="demo-summary">
        <p className="demo-label">{demo.label}</p>
        <h3 id="demo-title">{demo.title}</h3>
        <p>{demo.description}</p>
        {!compact && (
          <ul className="demo-highlights">
            {demo.highlights.map((highlight) => (
              <li key={highlight}>
                <Check size={16} aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
        )}
        {compact && demo.contribution && (
          <div className="contribution">
            <h4>My contribution</h4>
            <p>{demo.contribution}</p>
          </div>
        )}
        <div className="demo-actions">
          <button
            className="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
          >
            Launch demo <Expand size={17} aria-hidden="true" />
          </button>
          <a
            className="text-link"
            href={demo.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in new tab <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      {open && <DemoViewer demo={demo} onClose={() => setOpen(false)} />}
    </article>
  );
}
