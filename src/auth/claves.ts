import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function crearClave(clave: string) {
  const sal = randomBytes(16).toString('hex');
  const resumen = scryptSync(clave, sal, 64).toString('hex');
  return `${sal}:${resumen}`;
}

export function verificarClave(clave: string, guardada: string) {
  const [sal, resumen] = guardada.split(':');
  const calculada = scryptSync(clave, sal, 64);
  const esperada = Buffer.from(resumen, 'hex');
  return calculada.length === esperada.length && timingSafeEqual(calculada, esperada);
}
