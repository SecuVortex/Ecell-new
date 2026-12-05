"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import GALLERY_ITEMS, { type GalleryItem } from "@/data/gallery-items";

const CATEGORIES = ["All", "Events", "Workshops", "Competitions", "TEDx", "Meetings"] as const;

export default function Gallery({
  items = GALLERY_ITEMS,
  previewCount,
  showHeading = true,
}: {
  items?: GalleryItem[];
  previewCount?: number;
  showHeading?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: items.length };
    for (const item of items) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [items, activeCategory, query]);

  const showcaseItem = previewCount ? items[0] : null;
  const visible = previewCount ? filtered.slice(1, previewCount + 1) : filtered;
  const selected = selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  const openPhoto = (item: GalleryItem) => {
    const idx = filtered.findIndex((x) => x.id === item.id);
    setSelectedIndex(idx >= 0 ? idx : 0);
    dialogRef.current?.showModal();
  };

  const closePhoto = () => {
    dialogRef.current?.close();
    setSelectedIndex(null);
  };

  const stepPhoto = (delta: number) => {
    if (selectedIndex === null || filtered.length === 0) return;
    setSelectedIndex((selectedIndex + delta + filtered.length) % filtered.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") stepPhoto(-1);
      if (e.key === "ArrowRight") stepPhoto(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section id="gallery" className="section band--cast">
      <div className="container">
        {showHeading && (
          <div className="section-head">
            <h2>AI Nirman &amp; TEDxGLAU archive</h2>
            <p className="lead text-ink-2">
              Photographs from summits, workshops, pitch competitions, and event folders at GLA University.
            </p>
          </div>
        )}

        {showcaseItem && (
          <figure className="mb-10 space-y-2">
            <button
              type="button"
              onClick={() => openPhoto(showcaseItem)}
              className="photo-frame block w-full aspect-[16/9] sm:aspect-[21/9] min-h-[220px] sm:min-h-[340px] overflow-hidden cursor-pointer text-left"
              data-slot="gallery-showcase"
              data-alt={showcaseItem.title}
              aria-label={`Open showcase photo: ${showcaseItem.title}`}
            >
              <img
                src={showcaseItem.src}
                alt={showcaseItem.title}
                width={showcaseItem.width}
                height={showcaseItem.height}
                className="object-cover object-center"
              />
            </button>
            <figcaption className="flex items-baseline justify-between gap-2 text-sm text-ink-2">
              <span className="font-medium text-ink">{showcaseItem.title}</span>
              <span>Main stage highlight</span>
            </figcaption>
          </figure>
        )}

        {!previewCount && (
          <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="chip-rail" role="tablist" aria-label="Gallery categories">
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                const count = counts[category] ?? 0;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[44px] px-4 border-2 border-ink text-sm font-medium shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-ink text-plate-ink"
                        : "bg-plate text-ink hover:bg-accent-warm"
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>

            <div className="w-full lg:w-64">
              <label htmlFor="gallery-search" className="visually-hidden">
                Search photos
              </label>
              <input
                id="gallery-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search photo title"
                className="field"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item, idx) => (
            <figure key={item.id} className="space-y-2">
              <button
                type="button"
                onClick={() => openPhoto(item)}
                className="photo-frame block w-full aspect-[4/3] overflow-hidden cursor-pointer text-left"
                data-slot={`gallery-${item.id}`}
                data-alt={item.title}
                aria-label={`Open photo: ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  width={item.width}
                  height={item.height}
                  loading={idx > 2 ? "lazy" : undefined}
                />
              </button>
              <figcaption className="flex items-baseline justify-between gap-2 text-sm text-ink-2">
                <span className="font-medium text-ink">{item.title}</span>
                <span>{item.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {!previewCount && visible.length === 0 && (
          <div className="plate bg-plate text-center py-8 text-ink-2 mt-4">
            No photos match your filter.{" "}
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setQuery("");
              }}
              className="underline text-ink font-medium cursor-pointer"
            >
              Show all photos
            </button>
          </div>
        )}

        {previewCount && (
          <div className="mt-8">
            <Link href="/gallery" className="btn btn--secondary">
              Browse full gallery ({items.length})
            </Link>
          </div>
        )}

        <dialog
          ref={dialogRef}
          onClick={(e) => {
            if (e.target === dialogRef.current) closePhoto();
          }}
          className="m-auto p-0 max-w-4xl w-[94vw] bg-plate border-[3px] border-ink text-ink backdrop:bg-ink/80"
        >
          {selected && (
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="uppercase text-xl text-ink">{selected.title}</h3>
                  <p className="text-sm text-ink-2">
                    {selected.category} ({(selectedIndex ?? 0) + 1} of {filtered.length})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closePhoto}
                  className="inline-flex items-center justify-center w-11 h-11 border-2 border-ink bg-paper-2 text-ink hover:bg-accent cursor-pointer shrink-0"
                  aria-label="Close photo"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="photo-frame aspect-[4/3] w-full overflow-hidden" data-slot="lightbox">
                <img
                  src={selected.src}
                  alt={selected.title}
                  width={selected.width}
                  height={selected.height}
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => stepPhoto(-1)}
                  className="btn btn--secondary btn--sm"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => stepPhoto(1)}
                  className="btn btn--secondary btn--sm"
                >
                  Next
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
