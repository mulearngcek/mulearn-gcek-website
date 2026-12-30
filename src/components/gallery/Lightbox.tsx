"use client";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Photo } from "@/content/gallery";
import { PhotoImage } from "../ui/PhotoImage";
import { Modal } from "../ui/Modal";

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: Photo[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const item = items[index];
  const move = (delta: number) =>
    onNavigate((index + delta + items.length) % items.length);
  const control =
    "grid size-12 shrink-0 place-items-center rounded-full hover:bg-white/15 disabled:opacity-40";
  return (
    <Modal
      label="Gallery image viewer"
      describedBy="lightbox-caption"
      onClose={onClose}
      className="bg-ink text-white"
    >
      <div
        className="flex h-full flex-col p-4 sm:p-6"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            move(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="flex items-center justify-between">
          <p>
            {index + 1} / {items.length}
          </p>
          <button
            className={control}
            onClick={onClose}
            aria-label="Close viewer"
          >
            <X />
          </button>
        </div>
        <div
          className="relative my-3 min-h-0 flex-1 [touch-action:pan-y_pinch-zoom]"
          onTouchCancel={() => {
            start.current = null;
          }}
          onTouchStart={(e) => {
            const t = e.touches[0];
            start.current =
              e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchEnd={(e) => {
            if (!start.current) return;
            const dx = e.changedTouches[0].clientX - start.current.x;
            const dy = e.changedTouches[0].clientY - start.current.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
              move(dx < 0 ? 1 : -1);
            start.current = null;
          }}
        >
          <PhotoImage key={item.src} photo={item} sizes="100vw" mode="full" />
        </div>
        <div className="flex items-center justify-between gap-3 pb-[env(safe-area-inset-bottom)]">
          <button
            aria-label="Previous image"
            className={control}
            disabled={items.length === 1}
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <p
            id="lightbox-caption"
            className="max-h-28 overflow-auto text-center text-sm"
            aria-live="polite"
          >
            {item.caption || item.alt}
            <span className="sr-only">
              {" "}
              · {index + 1} of {items.length}
            </span>
          </p>
          <button
            aria-label="Next image"
            className={control}
            disabled={items.length === 1}
            onClick={() => move(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </Modal>
  );
}
