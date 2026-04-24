'use client';

import { clsx } from 'clsx';

interface FilterChipsProps {
  options: string[];
  active: string;
  onChange: (value: string) => void;
}

export default function FilterChips({ options, active, onChange }: FilterChipsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filtrar artículos"
      className="flex flex-wrap gap-2"
    >
      {options.map((option) => {
        const isActive = option === active;
        return (
          <button
            key={option}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option)}
            className={clsx(
              'rounded-chip px-4 py-1.5 text-sm font-medium transition-all duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              isActive
                ? 'bg-text-primary text-bg font-semibold'
                : 'bg-white/[0.07] text-text-primary hover:bg-white/10'
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
