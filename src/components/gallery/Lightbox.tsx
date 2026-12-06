"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { galleryCategories, type GalleryItem } from "@/content/gallery";

type LightboxProps = {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const item = items[index];
  const total = items.length;

  // Native modality isolates background content; this lifecycle stays stable while browsing.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    dialog.querySelector<HTMLElement>("button:not(:disabled)")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger?.isConnected) trigger.focus();
    };
  }, []);

  if (!item) return null;
  const previous = () => onNavigate((index - 1 + total) % total);
  const next = () => onNavigate((index + 1) % total);
  const category = galleryCategories.find((entry) => entry.id === item.category)?.label ?? item.category;
  const controlClass = "inline-flex min-h-12 items-center justify-center gap-2 px-4 text-sm hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-300 disabled:cursor-default disabled:opacity-40";

  return (
    <dialog ref={dialogRef} aria-label="Gallery image viewer" aria-describedby="lightbox-caption" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} onKeyDown={(event) => {
      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = dialog.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        if (total > 1) { if (event.key === "ArrowLeft") previous(); else next(); }
      }
    }} className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-[#20211f] p-0 text-[#f6f5ef]">
      <div className="pointer-events-none flex h-full flex-col">
        <div className="pointer-events-auto flex shrink-0 items-center justify-between border-b border-white/20 px-4 sm:px-6">
          <p className="font-mono text-xs">Visual archive / {index + 1} of {total}</p>
          <button type="button" onClick={onClose} aria-label="Close viewer" className={controlClass}><span className="hidden sm:inline">Close</span><X className="size-5" aria-hidden="true" /></button>
        </div>
        <div className="pointer-events-auto relative mx-4 my-4 min-h-0 flex-1 sm:mx-8 sm:my-6">
          <Image key={item.src} src={`/images/gallery/${item.src}`} alt={item.alt} fill sizes="100vw" className="object-contain" priority />
        </div>
        <div className="pointer-events-auto shrink-0 border-t border-white/20 px-4 py-4 sm:px-6">
          <div id="lightbox-caption" aria-live="polite" aria-atomic="true">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/70">{category}{item.date ? ` / ${item.date}` : ""} / {index + 1} of {total}</p>
            <p className="mt-2 max-h-24 overflow-y-auto text-sm leading-relaxed">{item.caption || item.alt}</p>
          </div>
        </div>
        <div className="pointer-events-auto flex shrink-0 items-center justify-between border-t border-white/20 px-2 pb-[env(safe-area-inset-bottom)] sm:px-4">
          <button type="button" onClick={previous} disabled={total < 2} aria-label="Previous image" className={controlClass}><ArrowLeft className="size-4" aria-hidden="true" />Previous</button>
          <p className="hidden font-mono text-[11px] text-white/70 sm:block">← → Browse / Esc Close</p>
          <button type="button" onClick={next} disabled={total < 2} aria-label="Next image" className={controlClass}>Next<ArrowRight className="size-4" aria-hidden="true" /></button>
        </div>
      </div>
    </dialog>
  );
}
