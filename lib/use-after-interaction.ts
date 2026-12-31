"use client";

import { useSyncExternalStore } from "react";

const EVENTS = ["pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;
/** Respaldo: si el usuario no interactúa, los efectos se activan igual pasado este tiempo. */
const FALLBACK_MS = 8000;

/** Estado de módulo: una vez activado, se mantiene durante toda la sesión de la pestaña. */
let active = false;
const listeners = new Set<() => void>();

function activate() {
  if (active) return;
  active = true;
  listeners.forEach((listener) => listener());
}

let armed = false;
/** Registra (una sola vez) los listeners globales de "primera interacción". */
function arm() {
  if (armed || typeof window === "undefined") return;
  armed = true;
  const opts: AddEventListenerOptions = { passive: true, once: true };
  const off = () => {
    EVENTS.forEach((name) => window.removeEventListener(name, onFirst));
    clearTimeout(timer);
  };
  const onFirst = () => {
    off();
    activate();
  };
  EVENTS.forEach((name) => window.addEventListener(name, onFirst, opts));
  const timer = setTimeout(onFirst, FALLBACK_MS);
}

const subscribe = (listener: () => void) => {
  arm();
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/**
 * `true` tras la primera interacción del usuario (scroll, toque, tecla, puntero)
 * o a los 8 s. Sirve para diferir efectos decorativos (Lenis, partículas, GSAP,
 * cursor) y que no compitan con el primer render ni con la hidratación.
 * En el servidor y en la hidratación devuelve `false`.
 */
export function useAfterInteraction(): boolean {
  return useSyncExternalStore(subscribe, () => active, () => false);
}
