import { NextRequest, NextResponse } from 'next/server';
import { leerDB, guardarDB } from '@/lib/db';
import { validarBloques } from '@/lib/constantes';
import type { Modalidad, Solicitud } from '@/lib/types';

const MODALIDADES: Array<Modalidad | 'cualquiera'> = [
  'presencial',
  'virtual',
  'ambos',
  'cualquiera',
];

type NuevaSolicitud = Omit<Solicitud, 'id' | 'creadaEn' | 'asignacionId'>;

type ValidacionSolicitud =
  | { ok: false; error: string }
  | { ok: true; solicitud: NuevaSolicitud };

function validarSolicitud(body: unknown): ValidacionSolicitud {
  const b = body as Record<string, unknown> | null;
  if (!b) return { ok: false, error: 'Cuerpo de la solicitud inválido.' };

  const { estudiante, materia, bloques, preferencias } = b;

  if (typeof estudiante !== 'string' || !estudiante.trim()) {
    return { ok: false, error: 'El nombre del estudiante es obligatorio.' };
  }
  if (typeof materia !== 'string' || !materia.trim()) {
    return { ok: false, error: 'La materia es obligatoria.' };
  }
  const bloquesV = validarBloques(bloques);
  if (!bloquesV.ok) {
    return { ok: false, error: bloquesV.error };
  }

  const p = (preferencias ?? {}) as Record<string, unknown>;
  const modalidad = typeof p.modalidad === 'string' ? p.modalidad : 'cualquiera';
  if (!MODALIDADES.includes(modalidad as (typeof MODALIDADES)[number])) {
    return { ok: false, error: 'Preferencia de modalidad inválida.' };
  }

  return {
    ok: true,
    solicitud: {
      estudiante: estudiante.trim(),
      materia: materia.trim(),
      bloques: bloquesV.bloques,
      preferencias: {
        modalidad: modalidad as Modalidad | 'cualquiera',
        prefiereExperto: Boolean(p.prefiereExperto),
      },
      horarioAjustado: Boolean(b.horarioAjustado),
    },
  };
}

export async function GET() {
  const db = await leerDB();
  return NextResponse.json(db.solicitudes);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const v = validarSolicitud(body);
  if (!v.ok) {
    return NextResponse.json({ error: v.error }, { status: 400 });
  }

  const db = await leerDB();
  const solicitud: Solicitud = {
    ...v.solicitud,
    id: `s-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    creadaEn: new Date().toISOString(),
    asignacionId: null,
  };
  db.solicitudes.push(solicitud);
  await guardarDB(db);

  return NextResponse.json(solicitud, { status: 201 });
}
