/* ===== BRAND IMAGE REGISTRY =====
 * All brand-edited images with CDN URLs and metadata
 * Used by the Matrix Gallery component for hover-state metadata display
 */

export interface BrandImage {
  id: string;
  filename: string;
  url: string;
  category: "culture" | "identity" | "innovation";
  title: string;
  description: string;
  // Simulated metadata for hover display
  resolution: string;
  fileType: string;
  dominantHex: string[];
  timestamp: string;
}

export const BRAND_IMAGES: BrandImage[] = [
  {
    id: "moses-identity-hero",
    filename: "moses-identity-hero.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-identity-hero_7d06be0d.png",
    category: "identity",
    title: "The Architect — Reading",
    description: "Seated portrait with book, divine light from above. White linen, round glasses.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#4A3F35", "#F5F0E8", "#2C2420", "#8B7D6B", "#D4C8B8"],
    timestamp: "2025.10.04 — 16:31:14",
  },
  {
    id: "moses-culture-01",
    filename: "moses-culture-01.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-culture-01_296acfd9.png",
    category: "culture",
    title: "The Visionary — Camel Coat",
    description: "Seated pose with camel blazer over white, gazing upward into light.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#5C4A38", "#C49A6C", "#F0E8DC", "#3A2E24", "#8B7355"],
    timestamp: "2025.10.04 — 18:14:06",
  },
  {
    id: "moses-culture-02",
    filename: "moses-culture-02.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-culture-02_73d06594.png",
    category: "culture",
    title: "The Authority — Seated",
    description: "Relaxed authority pose, white ensemble, hands clasped. Warm sepia tones.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#4D3F33", "#E8DDD0", "#2A2118", "#9C8B78", "#C4B5A2"],
    timestamp: "2025.10.04 — 18:20:36",
  },
  {
    id: "william-innovation-01",
    filename: "william-innovation-01.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/william-innovation-01_01eb7d11.png",
    category: "innovation",
    title: "The Strategist — Golden Hour",
    description: "Commanding presence in white, golden ambient light. Glasses in hand.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#8B7740", "#F0E4C8", "#3A3020", "#C4A860", "#E0D0A8"],
    timestamp: "2025.10.04 — 01:16:56",
  },
  {
    id: "moses-culture-03",
    filename: "moses-culture-03.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-culture-03_af0afade.png",
    category: "culture",
    title: "The Steward — Bowed",
    description: "Head bowed in prayer or meditation, holding scripture. Dark dramatic lighting.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#1A1410", "#F0E8D8", "#3C3028", "#6B5C4A", "#B0A090"],
    timestamp: "2025.10.04 — 01:24:35",
  },
  {
    id: "william-innovation-02",
    filename: "william-innovation-02.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/william-innovation-02_a10b3927.png",
    category: "innovation",
    title: "The Builder — Composed",
    description: "Seated with controlled intensity, holding glasses. Cool gray tones.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#4A4440", "#E8E0D8", "#2C2824", "#8A8078", "#C0B8B0"],
    timestamp: "2025.10.04 — 01:38:08",
  },
  {
    id: "moses-identity-back",
    filename: "moses-identity-back.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-identity-back_5423317b.png",
    category: "identity",
    title: "The Departure — Turned Away",
    description: "Back turned to camera, walking into warm light. Full white ensemble.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#A89878", "#F0E8D8", "#6B5C48", "#D4C4A8", "#3A3028"],
    timestamp: "2025.10.04 — 01:54:04",
  },
  {
    id: "moses-culture-04",
    filename: "moses-culture-04.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-culture-04_127af551.png",
    category: "culture",
    title: "The Intercessor — Hands Clasped",
    description: "Head bowed, hands clasped in prayer. Warm sepia with divine light beam.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#3A3028", "#C4B498", "#1A1410", "#8B7C68", "#E0D4C0"],
    timestamp: "2025.10.04 — 02:06:29",
  },
  {
    id: "moses-culture-05",
    filename: "moses-culture-05.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-culture-05_ec7835fd.png",
    category: "culture",
    title: "The Keeper — Dark Study",
    description: "Dark jacket, holding illuminated book. Moody, contemplative atmosphere.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#2A2420", "#C4B8A0", "#1A1410", "#5C5040", "#8B7D68"],
    timestamp: "2025.10.04 — 02:18:12",
  },
  {
    id: "moses-identity-reading",
    filename: "moses-identity-reading.png",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663298995484/U6HsdytG8m7XV6mdwJ3Apu/moses-identity-reading_ad9843c3.png",
    category: "identity",
    title: "The Scholar — Canvas",
    description: "Reading with eyes closed, textured canvas backdrop. Classic editorial composition.",
    resolution: "1024x1536",
    fileType: "PNG",
    dominantHex: ["#5A5450", "#E8E0D0", "#3A3430", "#8A8078", "#C0B8A8"],
    timestamp: "2025.10.04 — 01:45:50",
  },
];
