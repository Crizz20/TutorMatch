const encoder = new TextEncoder();

/**
 * Secreto de desarrollo: solo se usa si NODE_ENV no es producción y
 * SESSION_SECRET no está definido. En producción la sesión falla cerrada.
 */
const SECRETO_DESARROLLO = 'dev-only-session-secret';

export function getSessionSecret(): string | null {
  const configurado = process.env.SESSION_SECRET?.trim();
  if (configurado) return configurado;
  if (process.env.NODE_ENV !== 'production') return SECRETO_DESARROLLO;
  return null;
}

async function hmacHex(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const firma = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  return Array.from(new Uint8Array(firma))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** Devuelve `<id>.<hmac_hex>` firmado con el secreto. */
export async function createSessionCookie(secret: string): Promise<string> {
  const id = crypto.randomUUID();
  const firma = await hmacHex(secret, id);
  return `${id}.${firma}`;
}

/** Recalcula el HMAC y compara en tiempo constante. Rechaza vacías o falsas. */
export async function verifySessionCookie(
  cookieValue: string | undefined | null,
  secret: string,
): Promise<boolean> {
  if (!cookieValue || !secret) return false;
  const partes = cookieValue.split('.');
  if (partes.length !== 2) return false;
  const [id, firma] = partes;
  if (!id || !firma) return false;

  const esperada = await hmacHex(secret, id);
  if (esperada.length !== firma.length) return false;
  let diff = 0;
  for (let i = 0; i < esperada.length; i += 1) {
    diff |= esperada.charCodeAt(i) ^ firma.charCodeAt(i);
  }
  return diff === 0;
}
