import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link
            href="/"
            className="font-display text-xl uppercase tracking-wider"
          >
            Beetle Threads
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/shop"
              className="text-text-secondary hover:text-text-primary transition-colors text-sm uppercase tracking-widest"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="text-text-secondary hover:text-text-primary transition-colors text-sm uppercase tracking-widest"
            >
              About
            </Link>
          </div>

          <p className="text-text-secondary text-sm">
            &copy; {new Date().getFullYear()} Beetle Threads
          </p>
        </div>
      </div>
    </footer>
  );
}
