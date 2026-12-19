import { PROJECTS, SITE } from "@/lib/data";

// Short names for the hero row; the full project names are too long to sit side by side.
const SHORT_NAMES: Record<string, string> = {
  "s4-to-mamba": "S4 → Mamba-3",
  aire: "AIRE",
  "repo-engineer": "repo-engineer",
};

const VIDEOS = [
  { label: "Portfolio tour", length: "2 min", href: SITE.links.videoTour },
  ...PROJECTS.map((p) => ({
    label: SHORT_NAMES[p.id] ?? p.name,
    length: p.videoLength,
    href: p.video,
  })),
];

export function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      width="11"
      height="11"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <circle cx="6" cy="6" r="5.4" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <path d="M4.9 3.9 8.1 6 4.9 8.1Z" fill="currentColor" />
    </svg>
  );
}

/** Narrated video walkthroughs, so a reviewer can watch instead of reading. */
export default function VideoLinks() {
  return (
    <>
      <span className="micro">Video walkthroughs</span>
      {VIDEOS.map((v) => (
        <a
          key={v.label}
          href={v.href}
          target="_blank"
          rel="noopener noreferrer"
          className="link-quiet inline-flex items-center gap-2 text-[13px] text-fog-mid"
        >
          <PlayIcon className="text-acc" />
          {v.label}
          <span className="text-fog-low">({v.length})</span>
          <span className="sr-only"> (video, opens in a new tab)</span>
        </a>
      ))}
    </>
  );
}
