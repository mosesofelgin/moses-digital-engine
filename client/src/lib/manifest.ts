/* ===== MOSES DIGITAL ENGINE — MANIFEST DATA =====
 * Design: Obsidian Data-Stream HUD
 * Accent: #00FF41 (Phosphor Green)
 * Font: Space Mono (mono), Space Grotesk (display)
 * All UI components pull from this single source of truth.
 */

export interface ManifestProfile {
  name: string;
  alias: string;
  tagline: string;
  location: string;
  mission: string;
}

export interface ManifestNode {
  id: string;
  title: string;
  url: string;
  status: string;
  primary_video?: string;
  description?: string;
  focus?: string;
  featured_repo?: string;
}

export interface CatalogueItem {
  title: string;
  year: number;
  type: string;
}

export interface Credentials {
  institution: string;
  school: string;
  certification: string;
  company: string;
  students_taught: string;
  curriculum_weeks: number;
}

export const MANIFEST = {
  profile: {
    name: "William Thomas Gibson II",
    alias: "Moses",
    tagline: "Architect of the New Covenant",
    location: "Elgin, IL / Chicago",
    mission: "Bridging the gap between Sonic Architecture and AI Systems.",
  },
  nodes: [
    {
      id: "culture",
      title: "Music",
      url: "https://moses.manus.space/music",
      status: "Streaming",
      primary_video: "https://youtu.be/BN9Nofut4ho",
      description: "Exploration of blessings, momentum, and Bronzeville's Black Metropolis.",
    },
    {
      id: "identity",
      title: "Who is Moses",
      url: "https://whoismoses.manus.space/",
      status: "Active",
      primary_video: "https://youtu.be/xn0KdOotyTI",
      description: "A 10-year journey from Mount Pisgah to AI leadership.",
    },
    {
      id: "innovation",
      title: "AI Business",
      url: "https://aifirstbusiness.manus.space/",
      status: "Consulting",
      focus: "MIT-certified strategy and high school AI education labs.",
      description: "MIT-certified AI strategy, education programs, and business transformation.",
    },
    {
      id: "engine",
      title: "GitHub / Source",
      url: "https://github.com/mosesofelgin",
      status: "Building",
      featured_repo: "same-page-project",
      description: "Open-source projects, digital infrastructure, and code authority.",
    },
    {
      id: "strategy",
      title: "Work",
      url: "https://moses.manus.space/work",
      status: "Legacy",
      description: "AI literacy, design, and digital build-out practice.",
    },
  ] as ManifestNode[],
  catalogue: [
    { title: "Bathseba", year: 2026, type: "EP" },
    { title: "Dedication", year: 2026, type: "MIXTAPE" },
    { title: "Dominion", year: 2025, type: "PROJECT" },
    { title: "New Genesis", year: 2022, type: "PROJECT" },
    { title: "If I Wrote A Mixtape", year: 2020, type: "MIXTAPE" },
  ] as CatalogueItem[],
  credentials: {
    institution: "Massachusetts Institute of Technology",
    school: "MIT Sloan School of Management",
    certification: "Artificial Intelligence: Implications for Business Strategy",
    company: "New Covenant Enterprises",
    students_taught: "100+",
    curriculum_weeks: 6,
  },
  services: [
    "AI Strategy & Consultation",
    "Website Development",
    "Professional Content Creation",
    "AI Education Programs",
    "Strategic Planning",
    "Content Generation Services",
  ],
  github: {
    username: "mosesofelgin",
    url: "https://github.com/mosesofelgin",
    repos: [
      "same-page",
      "moses-digital-engine",
      "bhm-bingo-showcase",
      "care",
      "care-for-youth-landing-page",
      "mosesmusic",
    ],
  },
  assets: {
    heroBg: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/hero-hud-bg-3yYh85MsZoZMSsR85o682N.webp",
    neuralNodes: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/neural-nodes-bg-h5tmyoGoCkWJqV2avjyZZF.webp",
    galleryTexture: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/gallery-texture-aE4eoW7Wt63GAdACuWFXcH.webp",
    terminalBg: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/terminal-section-bg-FP6rbstwGf7dWcJyLN35ov.webp",
  },
  meta: {
    version: "1.0.0",
    lastBuild: "2026-03-05T00:00:00Z",
    engine: "Moses Digital Engine",
  },
} as const;

// YouTube embed helper
export function getYouTubeEmbedUrl(url: string): string {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([^&]+)/);
  if (match) {
    return `https://www.youtube.com/embed/${match[1]}?autoplay=1&mute=1&loop=1&playlist=${match[1]}&controls=0&showinfo=0&modestbranding=1&playsinline=1`;
  }
  return url;
}

export function getYouTubeId(url: string): string {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([^&]+)/);
  return match ? match[1] : '';
}
