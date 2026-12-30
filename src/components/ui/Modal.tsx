"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { trapTabKey } from "@/lib/focus-trap";

export function Modal({
  children,
  label,
  id,
  describedBy,
  onClose,
  mobileOnly,
  className,
}: {
  children: ReactNode;
  label: string;
  id?: string;
  describedBy?: string;
  onClose: () => void;
  mobileOnly?: boolean;
  className: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);
  useEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    const screen = window.matchMedia("(min-width: 1024px)");
    const resize = () => {
      if (screen.matches) close.current();
    };
    if (mobileOnly) screen.addEventListener("change", resize);
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      screen.removeEventListener("change", resize);
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger?.isConnected && !(mobileOnly && screen.matches))
        trigger.focus();
    };
  }, [mobileOnly]);
  return (
    <dialog
      ref={ref}
      id={id}
      aria-label={label}
      aria-describedby={describedBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => trapTabKey(e.currentTarget, e.nativeEvent)}
      className={
        "fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-auto border-0 p-0 " +
        className
      }
    >
      {children}
    </dialog>
  );
}
