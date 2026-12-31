/**
 * Fondo orgánico del hero artístico: manchas coral/rosa difuminadas que
 * respiran despacio (`animate-pulse` lento; se detiene con reduced motion).
 *
 * Ocupa todo el ancho de la pantalla (no el del contenedor) y se desvanece
 * hacia abajo con una máscara, para que no se vea ningún borde ni cambio brusco
 * de color donde termina el hero.
 *
 * @example
 * <PageHero tone="artist" background={<ArtHeroBackground />} … />
 */
export function ArtHeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -top-24 -z-10 h-[130%] w-screen -translate-x-1/2 overflow-hidden [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"
    >
      <div className="absolute left-[8%] top-10 size-[28rem] animate-[pulse_9s_ease-in-out_infinite] rounded-[60%_40%_55%_45%/50%_60%_40%_50%] bg-accent-artist/10 blur-3xl motion-reduce:animate-none" />
      <div className="absolute right-[6%] top-40 size-[24rem] animate-[pulse_12s_ease-in-out_infinite] rounded-[40%_60%_45%_55%/55%_40%_60%_45%] bg-accent-artist-2/10 blur-3xl motion-reduce:animate-none" />
      <div className="absolute bottom-10 left-1/3 size-72 rounded-full bg-accent-engineer-2/5 blur-3xl" />
    </div>
  );
}
