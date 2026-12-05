import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-poster" aria-label="Introduction">
      <div
        className="hero-poster__media"
        data-slot="hero"
        data-alt="E-Cell GLA University campus entrepreneurship summit hall"
      >
        <img
          src="/images/gallery/tenure-10.0/hero1.webp"
          alt="Students and founders gathered at an E-Cell GLA University summit"
          width={1440}
          height={960}
          fetchPriority="high"
        />
      </div>

      <div className="container hero-poster__inner">
        <div className="hero-poster__plate">
          <h1 className="hero-title">E-Cell GLA University</h1>
          <p className="lead">
            Entrepreneurship Cell backing student founders and startups in Mathura.
          </p>
          <div className="hero-poster__actions">
            <a href="#join" className="btn btn--primary">
              Join E-Cell
            </a>
            <Link href="#events" className="btn btn--secondary">
              Explore Events
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
