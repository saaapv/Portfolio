"use client";

import { useSyncExternalStore } from "react";

/**
 * "Página lista": pasa a `true` cuando el preloader terminó (o se omitió).
 * Las animaciones de entrada (SplitText, RevealOnScroll, roles) esperan a
 * esta señal para no consumirse detrás del preloader.
 *
 * Es estado de módulo: persiste entre navegaciones del cliente, así que solo
 * hay una espera, en la primera carga.
 */
let ready = false;
const listeners = new Set<() => void>();

/** Marca la página como lista y avisa a los suscriptores. */
export function markPageReady() {
  if (ready) return;
  ready = true;
  document.documentElement.dataset.preloader = "done";
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/**
 * `true` cuando la página puede animar su entrada. En el servidor y durante la
 * hidratación devuelve `false` (coincide con el HTML inicial).
 */
export function usePageReady(): boolean {
  return useSyncExternalStore(subscribe, () => ready, () => false);
}
