"use client";

import { useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  Instagram,
  Linkedin,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import {
  EVENT_TRACKS,
  EVENTS_DATA,
  getEventVideoSource,
  type EcellEvent,
  type EventTrack,
} from "@/data/events";

type FilterKey = "all" | EventTrack;

export default function Events({ events = EVENTS_DATA }: { events?: EcellEvent[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>(events[0]?.slug ?? "tedx");
  const [photoIndex, setPhotoIndex] = useState(0);
  const [videoEvent, setVideoEvent] = useState<EcellEvent | null>(null);
  const photoDialogRef = useRef<HTMLDialogElement>(null);
  const videoDialogRef = useRef<HTMLDialogElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      if (filter !== "all" && ev.track !== filter) return false;
      if (
        q &&
        !ev.name.toLowerCase().includes(q) &&
        !ev.category.toLowerCase().includes(q) &&
        !ev.track.toLowerCase().includes(q) &&
        !ev.tagline.toLowerCase().includes(q) &&
        !ev.highlights.some((item) => item.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [events, filter, query]);

  const active = useMemo(
    () => filtered.find((ev) => ev.slug === selectedSlug) ?? filtered[0] ?? events[0],
    [filtered, selectedSlug, events]
  );

  const activePhotos = active?.localPhotos ?? [];
  const safePhotoIndex = activePhotos.length > 0 ? Math.min(photoIndex, activePhotos.length - 1) : 0;
  const currentPhoto = activePhotos[safePhotoIndex];
  const modalVideo = videoEvent ? getEventVideoSource(videoEvent.videoUrl) : null;

  const handleSelectFilter = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    setPhotoIndex(0);
  };

  const selectSpotlightPhoto = (slug: string, idx = 0) => {
    setSelectedSlug(slug);
    setPhotoIndex(idx);
  };

  const stepPhoto = (delta: number) => {
    if (activePhotos.length === 0) return;
    setPhotoIndex((safePhotoIndex + delta + activePhotos.length) % activePhotos.length);
  };

  const openVideoModal = (event: EcellEvent) => {
    setVideoEvent(event);
    videoDialogRef.current?.showModal();
  };

  const closeVideoModal = () => {
    videoDialogRef.current?.close();
    setVideoEvent(null);
  };

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: `All Events (${events.length})` },
    ...EVENT_TRACKS.map((track) => ({ key: track, label: track })),
  ];

  return (
    <section id="events" className="section band--ink">
      <div className="container">
        <div className="section-head">
          <h2>Events &amp; highlights</h2>
          <p className="lead text-plate">
            Flagship talks, startup sprints, and hands-on campus sessions organized by E-Cell GLA University.
          </p>
        </div>

        <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="chip-rail" role="tablist" aria-label="Filter events by format">
            {filters.map((f) => {
              const selected = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectFilter(f.key)}
                  className={`min-h-[44px] px-4 border-2 border-plate-ink text-sm font-medium shrink-0 cursor-pointer transition-colors ${
                    selected
                      ? "bg-accent text-accent-ink"
                      : "bg-plate text-ink hover:bg-accent-warm"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-64">
            <label htmlFor="event-search" className="visually-hidden">
              Search events
            </label>
            <input
              id="event-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search event or theme"
              className="field"
            />
          </div>
        </div>

        {active && (
          <div id="events-spotlight" className="plate bg-plate mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block px-2.5 py-0.5 border border-ink bg-accent-warm text-xs font-medium text-ink">
                    {active.category}
                  </span>
                  <span className="inline-block px-2.5 py-0.5 border border-ink bg-paper text-xs font-medium text-ink-2">
                    {active.track}
                  </span>
                </div>

                <h3 className="uppercase text-display-s text-ink! mt-5 mb-2">
                  {active.name}
                </h3>
                <p className="text-ink-2 leading-relaxed max-w-[60ch]">
                  {active.tagline}
                </p>

                <div className="mt-5 pt-4 border-t border-rule">
                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-deep mb-2.5">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Event highlights
                  </p>
                  <ul className="space-y-2 text-sm text-ink leading-relaxed">
                    {active.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="w-2 h-2 bg-accent shrink-0 mt-1.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-rule flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openVideoModal(active)}
                    className="btn btn--primary btn--sm"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    Watch Video
                  </button>

                  <a
                    href={active.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${active.name} on Instagram`}
                    className="inline-flex items-center gap-2 min-h-[44px] px-3.5 border-2 border-ink bg-paper text-ink hover:bg-accent-warm text-sm font-medium transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-accent-deep" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>

                  <a
                    href={active.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${active.name} on LinkedIn`}
                    className="inline-flex items-center gap-2 min-h-[44px] px-3.5 border-2 border-ink bg-paper text-ink hover:bg-accent-warm text-sm font-medium transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-accent-deep" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 cinema-grid text-plate-ink border-[3px] border-ink p-4 space-y-3">
                {activePhotos.length > 0 && currentPhoto ? (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-outlier num text-sm text-plate-ink">
                        Frame {String(safePhotoIndex + 1).padStart(2, "0")} /{" "}
                        {String(activePhotos.length).padStart(2, "0")}
                      </p>
                      <div className="flex items-center gap-2">
                        {activePhotos.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() => stepPhoto(-1)}
                              className="inline-flex items-center justify-center w-11 h-11 border-2 border-plate-ink/40 bg-ink text-plate-ink hover:border-accent cursor-pointer transition-colors"
                              aria-label="Previous event photo"
                            >
                              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => stepPhoto(1)}
                              className="inline-flex items-center justify-center w-11 h-11 border-2 border-plate-ink/40 bg-ink text-plate-ink hover:border-accent cursor-pointer transition-colors"
                              aria-label="Next event photo"
                            >
                              <ChevronRight className="w-5 h-5" aria-hidden="true" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => photoDialogRef.current?.showModal()}
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-3 border-2 border-plate-ink/40 bg-ink text-plate-ink hover:border-accent cursor-pointer text-xs font-medium transition-colors"
                        >
                          <Expand className="w-4 h-4" aria-hidden="true" />
                          Zoom
                        </button>
                      </div>
                    </div>

                    <div
                      className="photo-frame cinema-frame aspect-[16/10] overflow-hidden border-2 border-plate-ink/30"
                      data-slot={`event-spotlight-${active.slug}`}
                    >
                      <img
                        src={currentPhoto}
                        alt={`${active.name} highlight moment ${safePhotoIndex + 1}`}
                        width={960}
                        height={600}
                      />
                    </div>

                    {activePhotos.length > 1 && (
                      <div
                        className="grid grid-cols-5 gap-2"
                        role="group"
                        aria-label={`${active.name} photo filmstrip`}
                      >
                        {activePhotos.map((src, idx) => {
                          const isSelected = idx === safePhotoIndex;
                          return (
                            <button
                              key={src}
                              type="button"
                              onClick={() => setPhotoIndex(idx)}
                              aria-pressed={isSelected}
                              aria-label={`View ${active.name} photo ${idx + 1}`}
                              className="cinema-thumb w-full cursor-pointer"
                            >
                              <img
                                src={src}
                                alt=""
                                width={192}
                                height={108}
                                className="w-full h-full object-cover object-[50%_20%]"
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="aspect-[16/10] flex flex-col justify-between p-4 border-2 border-plate-ink/25 bg-ink/80">
                    <span className="inline-block self-start px-2.5 py-0.5 border border-plate-ink/40 text-xs font-medium text-accent-warm">
                      {active.track}
                    </span>
                    <div className="space-y-3">
                      <p className="font-display uppercase text-3xl text-plate-ink leading-none">
                        {active.name}
                      </p>
                      <p className="text-sm text-plate max-w-[44ch]">
                        Session recording ready to play directly in the cinema viewer.
                      </p>
                      <button
                        type="button"
                        onClick={() => openVideoModal(active)}
                        className="btn btn--primary btn--sm"
                      >
                        <Play className="w-4 h-4" aria-hidden="true" />
                        Watch Video
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((event) => {
            const isCurrent = active?.slug === event.slug;
            const photos = event.localPhotos ?? [];

            return (
              <article
                key={event.slug}
                className={`plate flex flex-col justify-between gap-4 ${
                  isCurrent ? "bg-accent-warm" : "bg-plate"
                }`}
              >
                {photos.length >= 3 ? (
                  <div className="aspect-[16/9] bg-ink border-2 border-ink grid grid-cols-12 grid-rows-2 gap-1 p-1">
                    <a
                      href="#events-spotlight"
                      onClick={() => selectSpotlightPhoto(event.slug, 0)}
                      aria-label={`Inspect ${event.name} photo 1 in spotlight`}
                      className="cinema-tile cinema-frame col-span-8 row-span-2 w-full h-full"
                      data-slot={`event-card-${event.slug}-0`}
                    >
                      <img
                        src={photos[0]}
                        alt={`${event.name} highlight 1`}
                        width={640}
                        height={360}
                      />
                    </a>
                    <a
                      href="#events-spotlight"
                      onClick={() => selectSpotlightPhoto(event.slug, 1)}
                      aria-label={`Inspect ${event.name} photo 2 in spotlight`}
                      className="cinema-tile cinema-frame col-span-4 row-span-1 w-full h-full"
                      data-slot={`event-card-${event.slug}-1`}
                    >
                      <img
                        src={photos[1]}
                        alt={`${event.name} highlight 2`}
                        width={320}
                        height={180}
                      />
                    </a>
                    <a
                      href="#events-spotlight"
                      onClick={() => selectSpotlightPhoto(event.slug, 2)}
                      aria-label={`Inspect ${event.name} photo 3 in spotlight (${photos.length} photos)`}
                      className="cinema-tile cinema-frame col-span-4 row-span-1 w-full h-full"
                      data-slot={`event-card-${event.slug}-2`}
                    >
                      <img
                        src={photos[2]}
                        alt={`${event.name} highlight 3`}
                        width={320}
                        height={180}
                      />
                      <span
                        data-keep
                        className="absolute bottom-1.5 right-1.5 z-10 px-2 py-0.5 bg-ink/90 text-plate-ink border border-plate-ink/40 text-xs font-medium pointer-events-none"
                      >
                        {photos.length} photos
                      </span>
                    </a>
                  </div>
                ) : photos.length === 2 ? (
                  <div className="aspect-[16/9] bg-ink border-2 border-ink grid grid-cols-2 gap-1 p-1">
                    {photos.map((src, idx) => (
                      <a
                        key={src}
                        href="#events-spotlight"
                        onClick={() => selectSpotlightPhoto(event.slug, idx)}
                        aria-label={`Inspect ${event.name} photo ${idx + 1} in spotlight`}
                        className="cinema-tile cinema-frame w-full h-full"
                        data-slot={`event-card-${event.slug}-${idx}`}
                      >
                        <img
                          src={src}
                          alt={`${event.name} highlight ${idx + 1}`}
                          width={480}
                          height={270}
                        />
                      </a>
                    ))}
                  </div>
                ) : photos.length === 1 ? (
                  <div className="aspect-[16/9] bg-ink border-2 border-ink p-1">
                    <a
                      href="#events-spotlight"
                      onClick={() => selectSpotlightPhoto(event.slug, 0)}
                      aria-label={`Inspect ${event.name} photo in spotlight`}
                      className="cinema-tile cinema-frame w-full h-full"
                      data-slot={`event-card-${event.slug}-0`}
                    >
                      <img
                        src={photos[0]}
                        alt={`${event.name} highlight`}
                        width={640}
                        height={360}
                      />
                    </a>
                  </div>
                ) : (
                  <div className="aspect-[16/9] cinema-grid border-2 border-ink p-4 sm:p-5 flex flex-col justify-between text-plate-ink">
                    <span className="inline-block self-start px-2.5 py-0.5 border border-plate-ink/40 bg-ink text-xs font-medium text-accent-warm">
                      {event.track}
                    </span>
                    <div className="space-y-3">
                      <p className="font-display uppercase text-2xl sm:text-3xl leading-none text-plate-ink max-w-[22ch]">
                        {event.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => openVideoModal(event)}
                        className="inline-flex items-center gap-2 min-h-[44px] px-4 border-2 border-plate-ink bg-accent text-accent-ink hover:bg-plate text-sm font-medium cursor-pointer transition-colors"
                      >
                        <Play className="w-4 h-4" aria-hidden="true" />
                        <span>Watch Video</span>
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="uppercase text-xl text-ink! mt-1 mb-0.5">{event.name}</h3>
                    <p className="text-xs font-medium text-accent-deep mt-1">
                      {event.category}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectSpotlightPhoto(event.slug, 0)}
                    aria-pressed={isCurrent}
                    className={`min-h-[44px] px-3 border-2 border-ink text-sm font-medium shrink-0 cursor-pointer transition-colors ${
                      isCurrent
                        ? "bg-ink text-plate-ink"
                        : "bg-paper text-ink hover:bg-accent"
                    }`}
                  >
                    {isCurrent ? "Selected" : "Highlights"}
                  </button>
                </div>

                <p className="text-sm text-ink-2 leading-relaxed">{event.tagline}</p>

                {isCurrent && (
                  <div className="lg:hidden pt-3 border-t border-ink/20 space-y-2">
                    <ul className="space-y-1.5 text-sm text-ink">
                      {event.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-ink shrink-0 mt-2" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-3 border-t border-ink/15 flex flex-wrap items-center justify-between gap-2 mt-auto">
                  <button
                    type="button"
                    onClick={() => openVideoModal(event)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 border-2 border-ink bg-accent text-accent-ink hover:bg-paper text-sm font-medium cursor-pointer transition-colors"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>Watch Video</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={event.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${event.name} on Instagram`}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 border-2 border-ink bg-paper text-ink hover:bg-accent text-sm font-medium transition-colors"
                    >
                      <Instagram className="w-4 h-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Instagram</span>
                    </a>
                    <a
                      href={event.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${event.name} on LinkedIn`}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 border-2 border-ink bg-paper text-ink hover:bg-accent text-sm font-medium transition-colors"
                    >
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                      <span className="hidden sm:inline">LinkedIn</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="plate bg-plate text-center py-8 text-ink-2 space-y-4">
            <p className="mx-auto">No events match your search.</p>
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setQuery("");
                setPhotoIndex(0);
              }}
              className="btn btn--secondary btn--sm"
            >
              Show all events
            </button>
          </div>
        )}

        <dialog
          ref={photoDialogRef}
          onClick={(e) => {
            if (e.target === photoDialogRef.current) photoDialogRef.current?.close();
          }}
          className="m-auto p-0 max-w-4xl w-[94vw] bg-plate border-[3px] border-ink text-ink backdrop:bg-ink/80"
        >
          {active && currentPhoto && (
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="uppercase text-xl text-ink! mt-1 mb-0.5">{active.name}</h3>
                  <p className="text-sm text-ink-2">
                    Photo {safePhotoIndex + 1} of {activePhotos.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => photoDialogRef.current?.close()}
                  className="inline-flex items-center justify-center w-11 h-11 border-2 border-ink bg-paper-2 text-ink hover:bg-accent cursor-pointer"
                  aria-label="Close photo dialog"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="photo-frame cinema-frame aspect-[16/10] w-full overflow-hidden" data-slot="event-lightbox">
                <img src={currentPhoto} alt={`${active.name} enlarged view`} width={1200} height={750} />
              </div>
              {activePhotos.length > 1 && (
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
              )}
            </div>
          )}
        </dialog>

        <dialog
          ref={videoDialogRef}
          onClose={() => setVideoEvent(null)}
          onClick={(e) => {
            if (e.target === videoDialogRef.current) closeVideoModal();
          }}
          className="m-auto p-0 max-w-4xl w-[94vw] bg-plate border-[3px] border-ink text-ink backdrop:bg-ink/80"
        >
          {videoEvent && modalVideo?.kind === "embed" && (
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="uppercase text-xl text-ink! mt-1 mb-0.5">{videoEvent.name}</h3>
                  <p className="text-sm text-ink-2">{videoEvent.category}</p>
                </div>
                <button
                  type="button"
                  onClick={closeVideoModal}
                  className="inline-flex items-center justify-center w-11 h-11 border-2 border-ink bg-paper-2 text-ink hover:bg-accent cursor-pointer shrink-0"
                  aria-label="Close video dialog"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="aspect-video w-full border-2 border-ink bg-ink overflow-hidden">
                <iframe
                  src={modalVideo.embedUrl}
                  title={`${videoEvent.name} video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-rule">
                <p className="text-sm text-ink-2">
                  Player blocked or unavailable? Open the video link directly.
                </p>
                <a
                  href={modalVideo.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  Open Original Video
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
