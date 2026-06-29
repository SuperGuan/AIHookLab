"use client";

interface HeaderProps {
  onOpenHistory: () => void;
}

export default function Header({ onOpenHistory }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-dark-300 bg-dark/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold">
            AI<span className="text-accent">Hook</span>Lab
          </span>
        </div>
        <button
          onClick={onOpenHistory}
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-gray-400 transition-colors hover:bg-dark-200 hover:text-gray-200"
          aria-label="打开历史记录"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          历史
        </button>
      </div>
    </header>
  );
}
