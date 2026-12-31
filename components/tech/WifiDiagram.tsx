/** Etiquetas del diagrama (ya traducidas). */
export interface WifiDiagramProps {
  label: string;
  attacker: string;
  network: string;
  lab: string;
}

/**
 * Diagrama simple de la metodología: dentro de un laboratorio controlado
 * (recuadro punteado), un equipo con Kali Linux audita una red objetivo. Las
 * flechas son la captura (→) y la respuesta (←). SVG con `role="img"`.
 *
 * @example
 * <WifiDiagram label="Diagrama" attacker="Kali Linux" network="Red objetivo" lab="Laboratorio controlado" />
 */
export function WifiDiagram({ label, attacker, network, lab }: WifiDiagramProps) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 560 200"
      className="h-auto w-full max-w-2xl"
      fontFamily="var(--font-mono), monospace"
      fontSize="16"
    >
      <defs>
        <marker id="wifi-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--accent-engineer)" />
        </marker>
      </defs>
      <rect x="4" y="4" width="552" height="192" rx="18" fill="none" stroke="var(--border)" strokeWidth="2" strokeDasharray="6 6" />
      <text x="24" y="30" fill="var(--fg-secondary)">{lab}</text>

      <rect x="30" y="70" width="170" height="80" rx="14" fill="var(--bg-elevated)" stroke="var(--accent-engineer)" strokeWidth="2" />
      <text x="115" y="116" textAnchor="middle" fill="var(--fg-primary)">{attacker}</text>

      <path d="M205 100H350" stroke="var(--accent-engineer)" strokeWidth="2" markerEnd="url(#wifi-arrow)" />
      <path d="M350 125H205" stroke="var(--accent-artist)" strokeWidth="2" markerEnd="url(#wifi-arrow)" />

      <g stroke="var(--accent-engineer)" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M400 100a24 24 0 0 1 36-20" opacity="0.4" />
        <path d="M388 100a40 40 0 0 1 60-34" opacity="0.7" />
      </g>
      <rect x="360" y="70" width="170" height="80" rx="14" fill="var(--bg-elevated)" stroke="var(--accent-artist)" strokeWidth="2" />
      <text x="445" y="116" textAnchor="middle" fill="var(--fg-primary)">{network}</text>
    </svg>
  );
}
