"use client";

interface HeaderProps {
  onOpenHistory: () => void;
  onOpenFavorites: () => void;
}

export default function Header({ onOpenHistory, onOpenFavorites }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-dark-300 bg-dark/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold">
            AI<span className="text-accent">Hook</span>Lab2
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenFavorites}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-gray-400 transition-colors hover:bg-dark-200 hover:text-gray-200"
            aria-label="打开收藏"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            收藏
          </button>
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
      </div>
    </header>
  );
}
