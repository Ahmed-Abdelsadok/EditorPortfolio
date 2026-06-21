// ============================================================================
//  ✏️  EDIT BERI'S PORTFOLIO HERE
//  • This is the single source of truth for all text, links, projects, etc.
//  • The site is English-only. (The structure still supports extra languages —
//    see the note at the very bottom if you ever want to re-add them.)
// ============================================================================

const shared = {
  name: "Beri",
  initials: "BE",
  photo: null, // Drop a square image in /public and set e.g. "/beri.jpg" to show a real avatar.
  available: true,

  // Words that float around the avatar on the intro screen.
  greetings: ["Edit", "Color", "Motion", "VFX", "Sound"],

  // Beri's main contact is Discord.
  discord: "litolberi",
  email: null, // Add an email here (e.g. "beri@mail.com") to also show an email button.

  // Platform links — add YouTube / Instagram / TikTok / etc. as you get them.
  socials: [
    // { label: "YouTube", href: "https://youtube.com/@beri" },
    // { label: "Instagram", href: "https://instagram.com/beri" },
    // { label: "TikTok", href: "https://tiktok.com/@beri" },
  ],

  // Software & tools.
  stack: [
    "Adobe Premiere Pro", "After Effects", "DaVinci Resolve",
    "Adobe Photoshop", "Vegas Pro", "Adobe Firefly", "AI Tools",
  ],

  // ── WORK / REELS ──────────────────────────────────────────────────────────
  // Each card is a real video. `drive` is a Google Drive file ID — the card's
  // link opens that video, and its thumbnail is the image saved at
  // /public/work/<id>.jpg (downloaded from Drive so it always loads fast).
  //
  // To use a YouTube/Vimeo video instead, drop `drive` and set:
  //   href:  "https://youtu.be/XXXX"                       (the watch link)
  //   image: "https://i.ytimg.com/vi/XXXX/hqdefault.jpg"   (or a /public file)
  // `accent` is just the gradient shown if a thumbnail ever fails to load.
  projects: [
    {
      id: "showreel",
      drive: "1MNIpXMrSu7lMmFaJa7_Z-DrqS4V-b8hg",
      title: "Editing Showreel",
      year: "2025",
      category: "Showreel",
      tags: ["Showcase", "Multi-style", "Highlights"],
      accent: "from-violet-400/25 to-fuchsia-600/5",
      description:
        "A fast-paced highlight reel showing range across gaming, commentary and cinematic edits — pacing, effects and rhythm in one cut.",
    },
    {
      id: "irelia",
      drive: "1kfU_qyvUkNAbW1qRtAvPBV0ZQY3kE2RV",
      title: "Irelia Montage",
      year: "2025",
      category: "Gaming · Montage",
      tags: ["League of Legends", "Montage", "VFX"],
      accent: "from-fuchsia-400/25 to-violet-600/5",
      description:
        "A League of Legends Irelia montage — beat-synced plays, clean transitions and VFX timed to the music.",
    },
    {
      id: "minecraft",
      drive: "1b1bEWALl_8AnOSp_WN2g27DCILqB9KY8",
      title: "Minecraft — Did You Know?",
      year: "2025",
      category: "Minecraft",
      tags: ["Minecraft", "Short", "Edutainment"],
      accent: "from-purple-400/25 to-violet-600/5",
      description:
        "A snappy Minecraft 'did you know' short — punchy captions, sound design and retention-first pacing.",
    },
    {
      id: "foodchallenge",
      drive: "1sBL3PBYI8Mu-ckHCdCt5erYQvdlnEY4k",
      title: "$5 Below Food Challenge",
      year: "2025",
      category: "Challenge",
      tags: ["Challenge", "IRL", "Zenth"],
      accent: "from-fuchsia-400/25 to-pink-600/5",
      description:
        "A '$5 below' food-challenge edit for Zenth — energetic cuts, reactions and on-screen graphics.",
    },
    {
      id: "gtav",
      drive: "1ou-YLi0g78rZrGdEQsHRLOdNFmmRRIpD",
      title: "GTA V — Here's Marvin",
      year: "2025",
      category: "Gaming · GTA V",
      tags: ["GTA V", "Cinematic", "Story"],
      accent: "from-violet-400/25 to-fuchsia-600/5",
      description:
        "A GTA V story edit — cinematic framing, sound design and a clean narrative cut.",
    },
    {
      id: "retirement",
      drive: "19BGVsF9eWESERN2-eIIz_wKR2Jgk_qvb",
      title: "Best Places to Retire",
      year: "2025",
      category: "Documentary",
      tags: ["Documentary", "Voiceover", "B-roll"],
      accent: "from-fuchsia-400/25 to-violet-600/5",
      description:
        "A documentary-style 'best places to retire' piece — voiceover pacing, b-roll and motion text.",
    },
    {
      id: "haeya-electrified",
      drive: "17lBfGhgVwZ1idO88zt7PSqcWKvBg5Bw3",
      title: "Haeya — Electrified",
      year: "2025",
      category: "Commentary",
      tags: ["Haeya", "Commentary", "Punch-ins"],
      accent: "from-purple-400/25 to-violet-600/5",
      description:
        "A high-energy commentary edit for Haeya — tight pacing, zooms and punch-ins that keep it moving.",
    },
    {
      id: "haeya-nuggies",
      drive: "1RocLQ1Iwii9JKmVb1nhUGxqBMZCO-P9J",
      title: "Haeya — I Hate Nuggies",
      year: "2025",
      category: "Comedy",
      tags: ["Haeya", "Comedy", "Reaction"],
      accent: "from-fuchsia-400/25 to-pink-600/5",
      description:
        "A comedy commentary cut for Haeya — comedic timing, reactions and meme-style overlays.",
    },
    {
      id: "haeya-education",
      drive: "1l0kAjrjC9phkuogPhouoN2A60Q_UqqkD",
      title: "Haeya — Education (Pt. 3)",
      year: "2025",
      category: "Education",
      tags: ["Haeya", "Education", "Series"],
      accent: "from-violet-400/25 to-fuchsia-600/5",
      description:
        "Part 3 of an education series for Haeya — clear structure, graphics and clean audio.",
    },
    {
      id: "haeya-chopsticks",
      drive: "1bEaJ85uBsfEcspIH7lGIa3_r2HddnRzK",
      title: "Haeya — Chopsticks",
      year: "2025",
      category: "Commentary",
      tags: ["Haeya", "Story", "Comedy"],
      accent: "from-fuchsia-400/25 to-violet-600/5",
      description:
        "A story-driven commentary edit for Haeya — smooth pacing and well-placed b-roll.",
    },
    {
      id: "amenti",
      drive: "17BnxLwdGix8l4y35boRSO8C4Mmzec5NU",
      title: "Amenti — UHN",
      year: "2025",
      category: "Gaming",
      tags: ["Gaming", "Montage", "Hype"],
      accent: "from-purple-400/25 to-violet-600/5",
      description:
        "A gaming edit for Amenti — montage energy with hype pacing and effects.",
    },
    {
      id: "hein",
      drive: "1j8HtT4-qmBcqTDGm6CCuddd2A_bcuCtf",
      title: "Hein — Oiler Clip",
      year: "2025",
      category: "Clip",
      tags: ["Short", "Clip", "Sound design"],
      accent: "from-fuchsia-400/25 to-pink-600/5",
      description:
        "A short, punchy clip edit for Hein — quick cuts and crisp sound design.",
    },
  ],
};

const T = {
  // ───────────────────────────── ENGLISH ─────────────────────────────
  en: {
    dir: "ltr",
    profile: {
      roles: ["Video Editor", "Gaming & Content", "Motion / VFX"],
      tagline: "Video Editor · Gaming & Content",
      location: "Gaming & Content", // shown in the hero eyebrow (no city given)
      availableLabel: "Available",
    },
    nav: [
      { id: "home", label: "Home" },
      { id: "work", label: "Work" },
      { id: "services", label: "Services" },
      { id: "about", label: "About" },
      { id: "contact", label: "Contact" },
    ],
    hero: {
      eyebrowSuffix: "Freelance Video Editor",
      homeTag: "Home",
      headline: "Edits that **keep viewers watching.**",
      subtext:
        "Gaming, shorts, commentary and cinematic edits — cut for pace, punch, and retention.",
      primaryCta: "See my work",
      secondaryCta: "Add me on Discord",
      badge: { kicker: "Available now", line: "Open for projects" },
      tags: ["Gaming", "Shorts / Reels", "Cinematic"],
    },
    features: [
      { title: "Cut for retention", text: "Hooks in the first seconds and pacing that keeps people watching to the end." },
      { title: "Gaming-native", text: "Montages, highlights and shorts for Minecraft, Roblox and beyond — I speak the format." },
      { title: "Clean & cinematic", text: "Color, sound design and motion graphics that make every frame feel premium." },
    ],
    howIWorkLabel: "My process",
    howIWork: [
      { title: "Send the footage", text: "Drop your raw clips and a reference. I lock the vibe fast." },
      { title: "I edit & polish", text: "Cuts, effects, color and sound — shaped for your audience." },
      { title: "Revise & deliver", text: "Quick revisions, then export ready to post." },
    ],
    work: {
      label: "Selected Work",
      title: "Edits I'm proud of.",
      intro: "Recent edits across gaming, challenges, commentary and documentary. Tap any card to watch.",
    },
    services: {
      label: "Services",
      title: "What I can edit for you.",
      toolsLabel: "Software & tools",
      list: [
        { title: "Gaming Edits", text: "Montages, highlights and full videos for gaming channels — Minecraft, Roblox, gameplay and more.", items: ["Montages & highlights", "Gameplay & walkthroughs", "Minecraft / Roblox"] },
        { title: "Short-Form Content", text: "Vertical shorts and reels engineered to hook fast and hold attention to the last frame.", items: ["Shorts / Reels / TikTok", "Hooks & captions", "Retention pacing"] },
        { title: "Long-Form & Cinematic", text: "Commentary, podcasts, documentary and cinematic edits with clean audio and color.", items: ["Commentary & podcasts", "Cinematic & color grade", "Sound design"] },
      ],
    },
    about: {
      label: "About",
      heading: "Hey, I'm Beri — I edit videos that hit different.",
      paragraphs: [
        "I'm a freelance video editor focused on gaming and content — montages, shorts, commentary and cinematic edits. I care about pacing, clean cuts and the little details that make a video feel pro.",
        "Whether it's a fast Minecraft montage, a scroll-stopping short or a long-form commentary, the goal is always the same: keep your audience watching and make your channel look its best.",
      ],
      stats: [
        { value: "24–48h", label: "Typical turnaround" },
        { value: "12+", label: "Recent edits" },
        { value: "100%", label: "Effort per frame" },
      ],
    },
    contact: {
      label: "Contact",
      heading: "Got a video that needs editing?",
      text: "Hope you're doing well! 🙂 The fastest way to reach me is Discord — message me and let's talk about your project.",
      discordLabel: "Find me on Discord",
      cta: "Copy username",
      copied: "Copied!",
      rights: "All rights reserved.",
      builtWith: "Built with Next.js · Tailwind · Framer Motion",
    },
    intro: {
      prompt: "Welcome to **Beri's** edit bay.",
      sub: "Gaming, shorts & cinematic edits. Step inside.",
      enter: "Enter",
    },
  },
};

const NUM = ["01", "02", "03", "04", "05"];

// Build a Drive "view" link (opens the video) from a file ID.
const driveView = (id) => `https://drive.google.com/file/d/${id}/view`;

export function getContent(lang) {
  const t = T[lang] || T.en;
  return {
    lang,
    dir: t.dir,
    profile: {
      name: shared.name,
      initials: shared.initials,
      photo: shared.photo,
      available: shared.available,
      greetings: shared.greetings,
      roles: t.profile.roles,
      tagline: t.profile.tagline,
      location: t.profile.location,
      availableLabel: t.profile.availableLabel,
    },
    nav: t.nav,
    hero: {
      eyebrow: `${t.profile.location} / ${t.hero.eyebrowSuffix}`,
      homeTag: t.hero.homeTag,
      headline: t.hero.headline,
      subtext: t.hero.subtext,
      primaryCta: { label: t.hero.primaryCta, href: "#work" },
      secondaryCta: { label: t.hero.secondaryCta, href: "#contact" },
      badge: t.hero.badge,
      tags: t.hero.tags,
    },
    features: t.features,
    howIWorkLabel: t.howIWorkLabel,
    howIWork: t.howIWork.map((h, i) => ({ no: NUM[i], ...h })),
    work: {
      label: t.work.label,
      title: t.work.title,
      intro: t.work.intro,
      projects: shared.projects.map((p) => ({
        ...p,
        href: p.href || (p.drive ? driveView(p.drive) : null),
        // Thumbnails are local files in /public/work (Drive throttles hot-linked ones).
        image: p.image || (p.drive ? `/work/${p.id}.jpg` : null),
      })),
    },
    services: {
      label: t.services.label,
      title: t.services.title,
      toolsLabel: t.services.toolsLabel,
      list: t.services.list,
      stack: shared.stack,
    },
    about: {
      label: t.about.label,
      heading: t.about.heading,
      paragraphs: t.about.paragraphs,
      stats: t.about.stats,
    },
    contact: {
      label: t.contact.label,
      heading: t.contact.heading,
      text: t.contact.text,
      discordLabel: t.contact.discordLabel,
      cta: t.contact.cta,
      copied: t.contact.copied,
      rights: t.contact.rights,
      builtWith: t.contact.builtWith,
      discord: shared.discord,
      email: shared.email,
      socials: shared.socials,
    },
    intro: t.intro,
  };
}

export const languages = [
  { code: "en", label: "English", native: "English", short: "EN" },
];

export const defaultLang = "en";

// Static metadata for <head>.
export const meta = {
  title: `${shared.name} — Video Editor (Gaming & Content)`,
  description: T.en.hero.subtext,
};

// ── Want multiple languages later? ──────────────────────────────────────────
// Add another key to `T` (e.g. `fr: { ... }` mirroring `en`), add its entry to
// the `languages` array above, and re-add <LanguageSwitcher /> in TopNav.js.
