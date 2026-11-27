import React from 'react';

export function DesktopTitlebar() {
  return (
    <header
      className="h-10 w-full flex items-center justify-between px-3 select-none border-b border-border-subtle bg-surface-panel"
      style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}
    >
      {/* macOS Traffic Light Buffer (if frameless on macOS) */}
      <div className="flex items-center gap-2 pl-16 non-mac:pl-0" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
        <span className="text-xs font-semibold text-text-secondary flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
          Workspace / Project Alpha
        </span>
      </div>

      {/* Integrated Quick Search / Command Trigger */}
      <button
        className="h-7 px-3 flex items-center gap-2 text-xs rounded-md bg-surface-sunken border border-border-subtle text-text-tertiary hover:text-text-primary transition-colors"
        style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
      >
        <span>Quick Search or Jump...</span>
        <kbd className="text-[10px] bg-surface-panel px-1 py-0.5 rounded border border-border-subtle">⌘K</kbd>
      </button>

      {/* Window Status / Actions (No drag on clickable controls) */}
      <div className="flex items-center gap-1" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
        <button className="p-1 rounded hover:bg-surface-raised text-text-secondary" title="Split Pane (⌘\)">...</button>
      </div>
    </header>
  );
}
