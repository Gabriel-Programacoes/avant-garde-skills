import React, { useState, useRef } from 'react';

export function NumberScrubber({
  value,
  onChange,
  label,
  step = 1,
  min = -Infinity,
  max = Infinity,
}: {
  value: number;
  onChange: (v: number) => void;
  label: string;
  step?: number;
  min?: number;
  max?: number;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const valRef = useRef(value);
  valRef.current = value;

  const clamp = (n: number) => Math.min(max, Math.max(min, Number(n.toFixed(4))));

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
    let acc = valRef.current;
    const el = e.currentTarget;
    el.requestPointerLock?.();

    const onMouseMove = (ev: MouseEvent) => {
      const mult = ev.shiftKey ? 10 : ev.altKey ? 0.1 : 1;
      acc = clamp(acc + ev.movementX * step * mult);
      onChange(acc);
    };

    const onMouseUp = () => {
      setIsDragging(false);
      if (document.pointerLockElement === el) document.exitPointerLock?.();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const mult = e.shiftKey ? 10 : e.altKey ? 0.1 : 1;
    const dir = e.key === 'ArrowUp' ? 1 : -1;
    onChange(clamp(valRef.current + dir * step * mult));
  };

  return (
    <div
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuenow={value}
      onMouseDown={onMouseDown}
      onKeyDown={onKeyDown}
      className={`flex items-center justify-between px-2 py-1 text-xs font-mono rounded bg-surface-sunken border cursor-ew-resize select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary ${
        isDragging ? 'border-accent-primary text-accent-primary' : 'border-border-subtle text-text-secondary'
      }`}
    >
      <span className="text-text-tertiary">{label}</span>
      <span className="tabular-nums font-semibold">{value}</span>
    </div>
  );
}
