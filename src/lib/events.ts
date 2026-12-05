import fs from "node:fs";
import path from "node:path";
import { EVENTS_DATA, type EcellEvent } from "@/data/events";
import GALLERY_ITEMS, { type GalleryItem } from "@/data/gallery-items";

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function listEventFolderImages(slug: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", "events", slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && IMAGE_EXTS.has(path.extname(entry.name).toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry) => `/images/events/${slug}/${encodeURIComponent(entry.name)}`);
}

export function getEventsWithPhotos(): EcellEvent[] {
  return EVENTS_DATA.map((ev) => ({
    ...ev,
    localPhotos: listEventFolderImages(ev.slug),
  }));
}

export function getGalleryItemsWithEvents(): GalleryItem[] {
  const events = getEventsWithPhotos();
  const seenSrc = new Set(GALLERY_ITEMS.map((item) => item.src));
  const folderItems: GalleryItem[] = [];
  let nextId = 1000;

  for (const ev of events) {
    for (const src of ev.localPhotos ?? []) {
      if (seenSrc.has(src)) continue;
      seenSrc.add(src);
      folderItems.push({
        id: nextId++,
        src,
        category: ev.slug === "tedx" ? "TEDx" : "Events",
        title: ev.name,
        width: 900,
        height: 600,
      });
    }
  }

  return [GALLERY_ITEMS[0], ...folderItems, ...GALLERY_ITEMS.slice(1)];
}
