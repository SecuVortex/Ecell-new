import Link from "next/link";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Events from "@/components/sections/Events";
import Startups from "@/components/sections/Startups";
import Gallery from "@/components/sections/Gallery";
import Partners from "@/components/sections/Partners";
import FAQ from "@/components/sections/FAQ";
import ContactForm from "@/components/sections/ContactForm";
import { getEventsWithPhotos, getGalleryItemsWithEvents } from "@/lib/events";

export const dynamic = "force-dynamic";

export default function Home() {
  const events = getEventsWithPhotos();
  const galleryItems = getGalleryItemsWithEvents();

  return (
    <>
      <Hero />
      <About />
      <Events events={events} />
      <Startups />

      <aside
        aria-label="Initiatives and council cohorts"
        className="section--compact band--accent-warm"
      >
        <div className="container flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <p className="font-display uppercase text-display-s max-w-[24ch] text-ink">
            Nine campus formats across eleven student cohorts.
          </p>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link href="/initiatives" className="btn btn--secondary">
              Initiatives and pillars
            </Link>
            <Link href="/team" className="btn btn--secondary">
              Council and mentors
            </Link>
          </div>
        </div>
      </aside>

      <Gallery items={galleryItems} previewCount={3} />
      <Partners />
      <FAQ />
      <ContactForm />
    </>
  );
}
