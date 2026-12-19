"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/data";
import { AireViz, AgentViz, MambaViz } from "@/components/projectViz";
import { PlayIcon } from "@/components/VideoLinks";

const VIZ = { mamba: MambaViz, aire: AireViz, agent: AgentViz } as const;

export default function ProjectScene({
  project,
  alt,
}: {
  project: Project;
  alt: boolean;
}) {
  const [detail, setDetail] = useState(false);
  const Viz = VIZ[project.visual];

  return (
    <article
      id={`project-${project.num}`}
      className="grid items-center gap-12 scroll-mt-24 border-t border-line py-20 first:border-t-0 md:py-24 lg:grid-cols-12 lg:gap-16"
    >
      <div className={`lg:col-span-5 ${alt ? "lg:order-2" : ""}`}>
        <p className="micro" data-reveal>
          <span className="text-acc">{project.num}</span>
          <span className="mx-2 text-fog-low/70">/ 03</span>
          {project.domain}
        </p>
        <h3
          className="mt-7 text-3xl font-light leading-[1.08] tracking-[-0.02em] md:text-[2.5rem]"
          data-reveal
          style={{ "--rd": "80ms" } as React.CSSProperties}
        >
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} - open the live demo`}
            className="text-fog-hi transition-colors duration-200 hover:text-acc focus-visible:text-acc"
          >
            {project.name}
          </a>
        </h3>
        <p
          className="mt-6 text-[15px] leading-relaxed text-fog-mid md:text-base"
          data-reveal
          style={{ "--rd": "140ms" } as React.CSSProperties}
        >
          {project.tagline}
        </p>

        <ul className="mt-8 space-y-4" data-reveal style={{ "--rd": "200ms" } as React.CSSProperties}>
          {project.points.map((pt, i) => (
            <li key={i} className="flex gap-4">
              <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-acc/70" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-fog-mid">{pt}</p>
            </li>
          ))}
        </ul>

        <dl
          className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-7"
          data-reveal
          style={{ "--rd": "260ms" } as React.CSSProperties}
        >
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dd className="text-xl font-light tracking-tight text-fog-hi tabular-nums md:text-2xl">
                {m.value}
              </dd>
              <dt className="mt-1.5 text-[11px] leading-snug text-fog-mid/75">
                {m.label}
              </dt>
            </div>
          ))}
        </dl>

        <p className="mt-8 text-[13px] leading-relaxed text-fog-mid" data-reveal>
          {project.stack.join(" · ")}
        </p>

        <div
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
          data-reveal
          style={{ "--rd": "320ms" } as React.CSSProperties}
        >
          <Link href={`/projects/${project.id}/`} className="btn-ghost btn-sm" data-magnetic>
            Case study
          </Link>
          <a
            href={project.video}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet inline-flex items-center gap-2 text-[13px]"
          >
            <PlayIcon className="text-acc" />
            Video ({project.videoLength})
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet text-[13px]"
          >
            Live demo
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet text-[13px]"
          >
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={project.report}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet text-[13px]"
          >
            Report (PDF)
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div
        className={`scene-viz lg:col-span-7 ${alt ? "lg:order-1" : ""}`}
        data-reveal
      >
        <div
          id={`viz-${project.id}`}
          className="rounded-2xl border border-line bg-ink-900/40 p-4 md:p-7"
        >
          <Viz detail={detail} />
        </div>
        {/* The toggle sits under the diagram it changes. */}
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setDetail((v) => !v)}
            aria-expanded={detail}
            aria-controls={`viz-${project.id}`}
            className="link-quiet text-[13px] text-fog-mid"
          >
            {detail ? "Hide structure" : "Show structure"}
            <svg
              aria-hidden="true"
              width="10"
              height="10"
              viewBox="0 0 10 10"
              className={`transition-transform duration-200 ${detail ? "rotate-180" : ""}`}
            >
              <path
                d="M2 3.5 5 6.5 8 3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
