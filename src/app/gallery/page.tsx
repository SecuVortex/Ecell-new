import type { Metadata } from "next";
import Gallery from "@/components/sections/Gallery";
import { getGalleryItemsWithEvents } from "@/lib/events";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gallery | E-Cell GLA University",
  description: "Photographs of events, workshops, and activities at E-Cell GLA University.",
};

export default function GalleryPage() {
  const items = getGalleryItemsWithEvents();

  return (
    <>
      <section className="page-banner band--ink">
        <div className="container">
          <h1 className="hero-title uppercase text-plate-ink">AI Nirman &amp; TEDxGLAU archive</h1>
          <p className="lead text-plate mt-3">
            Moments from TEDxGLAU, AI Nirman, workshops, and student pitch competitions.
          </p>
        </div>
      </section>
      <Gallery items={items} showHeading={false} />
    </>
  );
}
