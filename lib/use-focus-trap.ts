"use client";

import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Atrapa el foco del teclado dentro de un contenedor mientras `active` sea true
 * (modales, menú mobile). Al activarse mueve el foco al primer elemento,
 * cicla con Tab / Shift+Tab, cierra con Escape y devuelve el foco al elemento
 * que lo tenía antes de abrir.
 *
 * @param ref - Contenedor que debe atrapar el foco.
 * @param active - Si el trap está activo.
 * @param onEscape - Callback al presionar Escape (normalmente cierra el modal).
 */
export function useFocusTrap(
  ref: RefObject<HTMLElement | null>,
  active: boolean,
  onEscape?: () => void,
): void {
  // `onEscape` suele ser una arrow inline (cambia en cada render): se guarda en
  // un ref para que el efecto no se reinicie (y robe el foco) cada vez.
  const escapeRef = useRef(onEscape);
  useEffect(() => {
    escapeRef.current = onEscape;
  });

  useEffect(() => {
    const container = ref.current;
    if (!active || !container) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const getItems = () =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));

    getItems()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        escapeRef.current?.();
        return;
      }
      if (event.key !== "Tab") return;

      const items = getItems();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [ref, active]);
}
