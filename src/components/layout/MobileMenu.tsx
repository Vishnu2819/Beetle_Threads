"use client";

import Link from "next/link";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-bg-primary">
      <div className="flex justify-end p-4">
        <button
          onClick={onClose}
          className="p-2 text-text-primary"
          aria-label="Close menu"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <nav className="flex flex-col items-center gap-8 mt-20">
        <Link
          href="/"
          onClick={onClose}
          className="font-display text-display-lg uppercase tracking-wider hover:text-accent transition-colors"
        >
          Home
        </Link>
        <Link
          href="/shop"
          onClick={onClose}
          className="font-display text-display-lg uppercase tracking-wider hover:text-accent transition-colors"
        >
          Shop
        </Link>
        <Link
          href="/about"
          onClick={onClose}
          className="font-display text-display-lg uppercase tracking-wider hover:text-accent transition-colors"
        >
          About
        </Link>
      </nav>
    </div>
  );
}
