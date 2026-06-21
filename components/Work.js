"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { useContent } from "@/lib/i18n";
import { ArrowIcon, PlayIcon } from "./icons";

// Video thumbnail with a graceful fallback to the gradient if the image
// (e.g. a Google Drive thumbnail) ever fails to load.
function Thumb({ src, accent, index, alt }) {
  const [err, setErr] = useState(false);

  if (src && !err) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setErr(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/10" />
      </>
    );
  }

  return (
    <div
      className={`grid h-full w-full place-items-center bg-gradient-to-br ${accent}`}
    >
      <span className="font-mono text-7xl font-bold text-white/10">
        0{index + 1}
      </span>
    </div>
  );
}

export default function Work() {
  const { work } = useContent();
  const projects = work.projects;

  return (
    <>
      <SectionHeader
        index="01"
        label={work.label}
        title={work.title}
        intro={work.intro}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((p, i) => {
          const hasLink = p.href && p.href !== "#";
          const Wrapper = hasLink ? "a" : "div";
          const linkProps = hasLink
            ? { href: p.href, target: "_blank", rel: "noreferrer" }
            : {};

          return (
            <Reveal key={p.id} delay={i * 0.06}>
              <Wrapper
                {...linkProps}
                className="panel panel-hover group block overflow-hidden p-5 sm:p-6"
              >
                <div className="relative mb-6 h-44 overflow-hidden rounded-2xl border border-white/5">
                  <Thumb src={p.image} accent={p.accent} index={i} alt={p.title} />

                  {/* Play button — reads the card as a video */}
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-black/40 pl-0.5 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-accent-400/60 group-hover:bg-accent-400/25 group-hover:text-accent-100">
                      <PlayIcon width={22} height={22} />
                    </span>
                  </div>

                  <span className="label absolute end-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-white/85 backdrop-blur-sm">
                    {p.category}
                  </span>
                  {!hasLink && (
                    <span className="absolute start-3 top-3 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 backdrop-blur-sm">
                      Sample
                    </span>
                  )}
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="label">
                      {p.category} · {p.year}
                    </div>
                    <h3 className="mt-2 text-2xl font-bold">{p.title}</h3>
                  </div>
                  {hasLink && (
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 group-hover:-rotate-12 group-hover:bg-accent-400/15 group-hover:text-accent-200">
                      <ArrowIcon width={18} height={18} />
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {p.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="pill !py-1 !text-xs">
                      {t}
                    </span>
                  ))}
                </div>
              </Wrapper>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
