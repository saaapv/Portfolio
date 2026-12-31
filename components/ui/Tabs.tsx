"use client";

import { AnimatePresence, m } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

/** Una pestaña de {@link Tabs}: etiqueta, icono opcional y contenido del panel. */
export interface TabItem {
  /** Identificador único y estable de la pestaña. */
  id: string;
  /** Texto visible (de i18n). */
  label: string;
  /** Icono opcional (lucide) antes del label. */
  icon?: ReactNode;
  /** Contenido del panel. */
  content: ReactNode;
}

/** Props de {@link Tabs}. */
export interface TabsProps {
  items: TabItem[];
  /** Pestaña inicial (modo no controlado). Por defecto, la primera. */
  defaultValue?: string;
  /** Pestaña activa (modo controlado). */
  value?: string;
  /** Se invoca al cambiar de pestaña. */
  onValueChange?: (id: string) => void;
  /** Nombre accesible del `tablist` (de i18n). */
  label: string;
  /** Color del indicador activo. */
  accent?: "engineer" | "artist" | "dual";
  className?: string;
}

const INDICATOR: Record<NonNullable<TabsProps["accent"]>, string> = {
  engineer: "bg-accent-engineer/15 border-accent-engineer/40",
  artist: "bg-accent-artist/15 border-accent-artist/40",
  dual: "bg-white/10 border-white/20",
};

/**
 * Pestañas accesibles (patrón WAI-ARIA Tabs). El indicador activo es CSS puro
 * (fade-in al montarse): no necesita las features `layout` de Framer Motion, que
 * pesan ~25 kB gzip y bloquearían la carga inicial.
 *
 * Teclado: ← → cambian de pestaña, Home/End saltan a los extremos.
 *
 * @example
 * <Tabs label={t("tabsLabel")} items={[{ id: "a", label: "A", content: <A /> }]} />
 */
export function Tabs({
  items,
  defaultValue,
  value,
  onValueChange,
  label,
  accent = "dual",
  className,
}: TabsProps) {
  const uid = useId();
  const reduceMotion = usePrefersReducedMotion();
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.id);
  const active = value ?? internal;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (id: string) => {
    if (value === undefined) setInternal(id);
    onValueChange?.(id);
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = items.length - 1;
    const target =
      event.key === "ArrowRight"
        ? (index + 1) % items.length
        : event.key === "ArrowLeft"
          ? (index - 1 + items.length) % items.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (target === null) return;
    event.preventDefault();
    select(items[target].id);
    tabRefs.current[target]?.focus();
  };

  const activeItem = items.find((item) => item.id === active) ?? items[0];

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-surface p-1"
      >
        {items.map((item, index) => {
          const selected = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              role="tab"
              type="button"
              id={`${uid}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "relative isolate inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-2.5 font-display text-sm font-medium transition-colors sm:px-4",
                selected
                  ? "text-fg-primary"
                  : "text-fg-secondary hover:text-fg-primary",
              )}
            >
              {selected && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 -z-10 rounded-full border motion-safe:animate-fade-in",
                    INDICATOR[accent],
                  )}
                />
              )}
              {item.icon}
              {item.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {activeItem && (
          <m.div
            key={activeItem.id}
            role="tabpanel"
            id={`${uid}-panel-${activeItem.id}`}
            aria-labelledby={`${uid}-tab-${activeItem.id}`}
            tabIndex={0}
            className="mt-6"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activeItem.content}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
