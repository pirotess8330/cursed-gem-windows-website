import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import published from "./media-manifest.json";
import { review, legacyReviewMedia } from "./site";
export interface MediaRecord {
  id: string;
  aliases: string[];
  page: string;
  section: string;
  type: string;
  filename: string;
  path: string | null;
  aspectRatio: string;
  targetWidth: number;
  targetHeight: number;
  status: string;
  source: string;
  alt: string;
  approval: string;
  notes: string;
  variants: { path: string; width: number }[];
  externalUrl: string | null;
  embedUrl?: string;
  videoTitle?: string;
  duration?: string;
  uploadDate?: string;
  poster: string | null;
  captions: string | null;
  expectedPath?: string;
  category?: string;
  kind?: string;
  gallery?: boolean;
}
// Private review metadata never enters a production build or public source.
const privatePath = join(process.cwd(), ".internal/review-media-manifest.json");
let overrides: MediaRecord[] = [];
if (legacyReviewMedia && existsSync(privatePath))
  overrides = JSON.parse(readFileSync(privatePath, "utf8"));
const records = new Map<string, MediaRecord>(published.map((m) => [m.id, m]));
for (const item of overrides) records.set(item.id, item);
const media = [...records.values()];
export const canDisplay = (item: MediaRecord | undefined) =>
  Boolean(
    item?.path &&
    (item.approval === "public-approved" ||
      (review && item.approval === "pending-owner-public-selection")),
  );
export default media;
import publishedChoices from "./customization.json";
export interface PreviewChoice {
  label: string;
  mediaId: string;
  crop?: number[];
  bounds?: number[];
}
const choicesPath = join(process.cwd(), ".internal/review-customization.json");
export const previewChoices: {
  gemstones: PreviewChoice[];
  frames: PreviewChoice[];
} =
  legacyReviewMedia && existsSync(choicesPath)
    ? JSON.parse(readFileSync(choicesPath, "utf8"))
    : publishedChoices;
