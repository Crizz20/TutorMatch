import { NextRequest, NextResponse } from 'next/server';
import { leerDB, guardarDB } from '@/lib/db';
import { COOKIE_ADMIN, validarBloques } from '@/lib/constantes';
import { getSessionSecret, verifySessionCookie } from '@/lib/auth';
import type { Tutor } from '@/lib/types';

const NIVELES = ['junior', 'intermedio', 'avanzado', 'experto'];
const MODALIDADES = ['presencial', 'virtual', 'ambos'];

function validarTutor(body: unknown) {
  const b = body as Record<string, unknown> | null;
  if (!b) return { ok: false, error: 'Cuerpo de la solicitud inválido.' };

  const { nombre, materias, bloques, aniosExperiencia, nivel, modalidad } = b;

  if (typeof nombre !== 'string' || !nombre.trim()) {
    return { ok: false, error: 'El nombre es obligatorio.' };
  }
  if (
    !Array.isArray(materias) ||
    materias.length === 0 ||
    !materias.every((m) => typeof m === 'string')
  ) {
    return {
      ok: false,
      error: 'Debe registrar al menos una materia (texto).',
    };
  }
  const materiasLimpias = (materias as string[])
    .map((m) => m.trim())
    .filter(Boolean);
  if (materiasLimpias.length === 0) {
    return { ok: false, error: 'Debe registrar al menos una materia.' };
  }

  const bloquesV = validarBloques(bloques);
  if (!bloquesV.ok) {
    return { ok: false, error: bloquesV.error };
  }

  if (typeof aniosExperiencia !== 'number' || aniosExperiencia < 0) {
    return {
      ok: false,
      error: 'Los años de experiencia deben ser un número mayor o igual a 0.',
    };
  }
  if (typeof nivel !== 'string' || !NIVELES.includes(nivel)) {
    return { ok: false, error: 'Nivel de experiencia inválido.' };
  }
  if (typeof modalidad !== 'string' || !MODALIDADES.includes(modalidad)) {
    return { ok: false, error: 'Modalidad inválida.' };
  }

  return {
    ok: true,
    tutor: {
      nombre: nombre.trim(),
      materias: materiasLimpias,
      bloques: bloquesV.bloques,
      aniosExperiencia,
      nivel,
      modalidad,
    } as Omit<Tutor, 'id'>,
  };
}

export async function GET(req: NextRequest) {
  const db = await leerDB();
  const cookie = req.cookies.get(COOKIE_ADMIN)?.value;
  const secret = getSessionSecret();
  const sesion = secret ? await verifySessionCookie(cookie, secret) : false;

  // Vista pública (estudiante): solo las materias para sugerencias,
  // sin exponer datos de los tutores.
  if (!sesion) {
    const materias = Array.from(
      new Set(db.tutores.flatMap((t) => t.materias.map((m) => m.trim()))),
    ).sort();
    return NextResponse.json({ materias });
  }

  // Vista coordinador: lista completa con carga actual.
  const tutores = db.tutores.map((t) => ({
    ...t,
    asignacionesActivas: db.asignaciones.filter((a) => a.tutorId === t.id).length,
  }));
  return NextResponse.json(tutores);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const v = validarTutor(body);
  if (!v.ok) {
    return NextResponse.json({ error: v.error }, { status: 400 });
  }

  const db = await leerDB();
  const tutor = {
    ...v.tutor,
    id: `t-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
  } as Tutor;
  db.tutores.push(tutor);
  await guardarDB(db);

  return NextResponse.json(tutor, { status: 201 });
}
