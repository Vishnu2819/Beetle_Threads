"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface FilterBarProps {
  categories: string[];
  tags: string[];
}

export default function FilterBar({ categories, tags }: FilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "";
  const activeTag = searchParams.get("tag") || "";

  function setFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  return (
    <div className="space-y-4">
      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter("category", "")}
          className={`px-4 py-2 rounded text-sm uppercase tracking-wider transition-colors ${
            !activeCategory
              ? "bg-accent text-bg-primary"
              : "bg-bg-elevated text-text-secondary hover:text-text-primary"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              setFilter("category", activeCategory === cat ? "" : cat)
            }
            className={`px-4 py-2 rounded text-sm uppercase tracking-wider transition-colors ${
              activeCategory === cat
                ? "bg-accent text-bg-primary"
                : "bg-bg-elevated text-text-secondary hover:text-text-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilter("tag", activeTag === tag ? "" : tag)}
            className={`px-3 py-1 rounded-full text-xs uppercase tracking-wider border transition-colors ${
              activeTag === tag
                ? "border-accent text-accent"
                : "border-border text-text-secondary hover:border-text-secondary"
            }`}
          >
            {tag.replace(/-/g, " ")}
          </button>
        ))}
      </div>
    </div>
  );
}
