"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { useContent } from "@/lib/i18n";
import { CopyIcon, DiscordIcon } from "./icons";

export default function Contact() {
  const { contact, profile } = useContent();
  const [copied, setCopied] = useState(false);

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(contact.discord);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable — ignore
    }
  };

  const hasExtras = (contact.socials && contact.socials.length) || contact.email;

  return (
    <>
      <SectionHeader
        index="04"
        label={contact.label}
        title={contact.heading}
        intro={contact.text}
      />
      <Reveal>
        <div className="panel relative overflow-hidden p-8 sm:p-12">
          <div className="pointer-events-none absolute -end-20 -top-24 h-72 w-72 glow-warm" />
          <div className="relative flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="label flex items-center gap-2">
                <DiscordIcon width={16} height={16} className="text-accent-300" />
                {contact.discordLabel}
              </div>
              <div className="gradient-text mt-2 block break-all text-3xl font-bold sm:text-5xl">
                {contact.discord}
              </div>
            </div>
            <button onClick={copyHandle} className="btn-accent shrink-0">
              {copied ? contact.copied : contact.cta}
              <CopyIcon width={18} height={18} />
            </button>
          </div>

          {hasExtras ? (
            <div className="relative mt-10 flex flex-wrap gap-2.5 border-t border-white/10 pt-8">
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="pill hover:!border-white/25 hover:!text-white"
                >
                  Email
                </a>
              )}
              {contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill hover:!border-white/25 hover:!text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </Reveal>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 text-sm text-zinc-500 sm:flex-row">
        <div>
          © {new Date().getFullYear()} {profile.name}. {contact.rights}
        </div>
        <div className="label">{contact.builtWith}</div>
      </div>
    </>
  );
}
