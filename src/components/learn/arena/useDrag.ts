/**
 * Drag a label onto a target with mouse, finger, or pen. A tap (or Enter) selects the label instead, so the
 * same game also works by tapping a label and then a target. Targets are elements with `data-drop`.
 */
import { useEffect, useRef, useState } from 'react';

const SNAP = 80;

export function targetAt(x: number, y: number): string | null {
  const direct = document.elementsFromPoint(x, y).map((el) => el.closest<HTMLElement>('[data-drop]')).find(Boolean);
  if (direct) return direct.dataset.drop!;
  // A finger rarely lands exactly on a small marker, so a near miss still counts.
  let best: [number, string] | null = null;
  for (const el of document.querySelectorAll<HTMLElement>('[data-drop]')) {
    const r = el.getBoundingClientRect();
    const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
    if (d <= SNAP && (!best || d < best[0])) best = [d, el.dataset.drop!];
  }
  return best?.[1] ?? null;
}

export function useDrag(onDrop: (item: string, target: string) => void, onTap: (item: string) => void) {
  const [drag, setDrag] = useState<{ item: string; x: number; y: number } | null>(null);
  const handlers = useRef({ onDrop, onTap });
  handlers.current = { onDrop, onTap };
  const cleanup = useRef<() => void>(() => {});
  useEffect(() => () => cleanup.current(), []);

  const start = (item: string) => (down: React.PointerEvent) => {
    if (down.button !== 0) return;
    const from = { x: down.clientX, y: down.clientY };
    let moved = false;
    const move = (e: PointerEvent) => {
      moved ||= Math.hypot(e.clientX - from.x, e.clientY - from.y) > 8;
      if (moved) setDrag({ item, x: e.clientX, y: e.clientY });
    };
    const end = (e: PointerEvent) => {
      cleanup.current();
      setDrag(null);
      if (e.type === 'pointercancel') return;
      if (!moved) return handlers.current.onTap(item);
      const target = targetAt(e.clientX, e.clientY);
      if (target) handlers.current.onDrop(item, target);
    };
    cleanup.current();
    cleanup.current = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  };

  /** Spread onto each draggable button. Keyboard activation arrives as a click without a pointer. */
  const bind = (item: string) => ({
    onPointerDown: start(item),
    onClick: (e: React.MouseEvent) => { if (e.detail === 0) handlers.current.onTap(item); },
    style: { touchAction: 'none' as const },
  });

  return { drag, bind };
}
