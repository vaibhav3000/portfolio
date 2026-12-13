import { SITE } from "@/lib/data";

const PROFILES = [
  { label: "GitHub", href: SITE.links.github },
  { label: "LinkedIn", href: SITE.links.linkedin },
  { label: "Kaggle", href: SITE.links.kaggle },
  { label: "LeetCode", href: SITE.links.leetcode },
] as const;

/** One list of public profiles, so the hero, the contact row and the footer stay in step. */
export default function ProfileLinks({ className = "link-quiet" }: { className?: string }) {
  return (
    <>
      {PROFILES.map((p) => (
        <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className={className}>
          {p.label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </>
  );
}
