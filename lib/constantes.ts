import { DIAS_SEMANA } from './types';
import type { BloqueHorario, DiaSemana } from './types';

export const COOKIE_ADMIN = 'admin_session';

export const PIN_ADMIN_POR_DEFECTO = 'admin123';

export const RUTAS_COORDINADOR = ['/tutores', '/historial', '/resultado'];

/** Minúsculas, sin acentos y sin espacios sobrantes. */
export function normalizarTexto(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
    .toLowerCase();
}

export function materiaCoincide(a: string, b: string): boolean {
  return normalizarTexto(a) === normalizarTexto(b);
}

export type ResultadoValidacionBloques =
  | { ok: true; bloques: BloqueHorario[] }
  | { ok: false; error: string };

/** Valida una lista de bloques: no vacía, día válido y horas enteras 0 <= inicio < fin <= 24. */
export function validarBloques(value: unknown): ResultadoValidacionBloques {
  if (!Array.isArray(value) || value.length === 0) {
    return {
      ok: false,
      error: 'Debe registrar al menos un bloque de horario.',
    };
  }

  const bloques: BloqueHorario[] = [];
  for (const bloque of value) {
    const b = bloque as Record<string, unknown> | null;
    const dia = b?.dia;
    const inicio = b?.inicio;
    const fin = b?.fin;

    if (
      typeof dia !== 'string' ||
      !DIAS_SEMANA.includes(dia as DiaSemana) ||
      typeof inicio !== 'number' ||
      typeof fin !== 'number' ||
      !Number.isInteger(inicio) ||
      !Number.isInteger(fin) ||
      inicio < 0 ||
      fin > 24 ||
      fin <= inicio
    ) {
      return {
        ok: false,
        error:
          'Cada bloque debe tener un día válido y horas enteras con 0 <= inicio < fin <= 24.',
      };
    }

    bloques.push({ dia: dia as DiaSemana, inicio, fin });
  }

  return { ok: true, bloques };
}
