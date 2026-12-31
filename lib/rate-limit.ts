/**
 * Rate limit en memoria (ventana fija) por clave, p. ej. IP. Es básico a
 * propósito: en serverless cada instancia tiene su propio contador, así que
 * frena ráfagas pero no sustituye a un límite distribuido (Upstash, Vercel WAF).
 */
const hits = new Map<string, { count: number; resetAt: number }>();

/**
 * Registra un intento y dice si la clave excedió el límite.
 *
 * @param key - Identificador del cliente.
 * @param limit - Intentos permitidos por ventana.
 * @param windowMs - Duración de la ventana en ms.
 * @returns `true` si el intento está permitido.
 */
export function allowRequest(key: string, limit = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  if (hits.size > 500) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
  }
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}
