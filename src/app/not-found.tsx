import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-32 text-center">
      <p className="text-accent font-display text-display-xl">404</p>
      <h1 className="font-display text-2xl uppercase tracking-wider mt-4">
        This page crawled away
      </h1>
      <p className="text-text-secondary mt-4">
        The page you&apos;re looking for doesn&apos;t exist or has sold out for good.
      </p>
      <Link
        href="/shop"
        className="inline-block mt-8 bg-accent text-bg-primary font-display uppercase tracking-wider px-6 py-3 rounded hover:bg-accent/90 transition-colors"
      >
        Back to the shop
      </Link>
    </div>
  );
}
