import Link from "next/link";
import { asset } from "@/lib/utils";

export default function HeroBanner() {
  return (
    <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary" />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: `url(${asset("/images/hero/hero-main.svg")})` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(229,255,0,0.08),_transparent_60%)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-display text-display-xl uppercase leading-none mb-4">
          Wear the
          <br />
          <span className="text-accent">Underground</span>
        </h1>
        <p className="text-text-secondary text-lg sm:text-xl max-w-lg mx-auto mb-8">
          Oversized silhouettes. Bold graphics. Heavyweight cotton built for
          those who move different.
        </p>
        <Link
          href="/shop"
          className="inline-block bg-accent text-bg-primary font-display text-lg uppercase tracking-wider px-8 py-4 rounded hover:bg-accent/90 transition-colors"
        >
          Shop Now
        </Link>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-text-secondary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
