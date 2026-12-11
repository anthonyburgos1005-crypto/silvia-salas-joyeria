"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Panel modal sobre <dialog>: el navegador gestiona el foco, la tecla Escape
 * y que el resto de la página quede inactivo.
 */
export function Sheet({
  open,
  onClose,
  side,
  label,
  children,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  side: "derecha" | "izquierda" | "arriba";
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`panel panel-${side} ${className}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
