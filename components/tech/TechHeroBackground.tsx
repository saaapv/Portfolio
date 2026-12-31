/**
 * Fondo decorativo del hero técnico: rejilla blueprint que se desplaza, línea
 * de escaneo cyan y marcas de esquina. Todo es CSS (ver `globals.css`) y se
 * detiene con `prefers-reduced-motion`.
 *
 * @example
 * <PageHero tone="engineer" background={<TechHeroBackground />} … />
 */
export function TechHeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[130%] overflow-hidden">
      <div className="blueprint-mask absolute inset-0">
        <div className="blueprint-lines absolute" />
      </div>
      <div className="blueprint-scan absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-engineer/70 to-transparent" />
      <span className="absolute left-4 top-28 size-6 border-l-2 border-t-2 border-accent-engineer/40" />
      <span className="absolute bottom-24 right-4 size-6 border-b-2 border-r-2 border-accent-engineer/40" />
    </div>
  );
}
