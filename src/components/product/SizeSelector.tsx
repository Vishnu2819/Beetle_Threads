"use client";

import { Size } from "@/types";

interface SizeSelectorProps {
  sizes: Size[];
  selected: Size | null;
  onSelect: (size: Size) => void;
}

export default function SizeSelector({
  sizes,
  selected,
  onSelect,
}: SizeSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm uppercase tracking-wider text-text-secondary">
          Size
        </span>
        {selected && (
          <span className="text-sm text-text-primary">{selected}</span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            className={`min-w-[3rem] px-4 py-2.5 rounded text-sm font-medium uppercase transition-colors ${
              selected === size
                ? "bg-accent text-bg-primary"
                : "bg-bg-elevated text-text-secondary hover:text-text-primary hover:bg-bg-elevated/80"
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
