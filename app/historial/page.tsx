'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { calcularRanking, descripcionHorarios } from '@/lib/matching';
import type { Asignacion, Solicitud, Tutor } from '@/lib/types';

const scoreText = (score: number) =>
  score >= 80 ? 'text-pine' : score >= 60 ? 'text-ochre' : 'text-seal';

export default function HistorialPage() {
  const [asignaciones, setAsignaciones] = useState<Asignacion[]>([]);
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [tutores, setTutores] = useState<Tutor[]>([]);
  const [mensaje, setMensaje] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    const [a, s, t] = await Promise.all([
      fetch('/api/asignaciones').then((r) => r.json()),
      fetch('/api/solicitudes').then((r) => r.json()),
      fetch('/api/tutores').then((r) => r.json()),
    ]);
    setAsignaciones(a);
    setSolicitudes(s);
    setTutores(t);
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const pendientes = solicitudes.filter((s) => !s.asignacionId);

  const sinTutorCompatible = (s: Solicitud): boolean =>
    calcularRanking(tutores, s, asignaciones).length === 0;

  const reset = async () => {
    const res = await fetch('/api/seed', { method: 'POST' });
    const data = await res.json();
    setMensaje(data.mensaje);
    await cargar();
    setTimeout(() => setMensaje(null), 4000);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl">Historial de asignaciones</h1>
          <p className="mt-1 text-muted">
            {asignaciones.length} asignación(es) realizada(s)
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={reset} className="btn-secondary">
            Restablecer datos
          </button>
          <Link href="/solicitud" className="btn">
            Nueva solicitud
          </Link>
        </div>
      </div>

      <section>
        <div className="mb-2 flex items-center gap-3 border-b border-line pb-3">
          <h2 className="text-2xl">Solicitudes pendientes</h2>
          <span className="tnum rounded-sm bg-marker px-2 py-0.5 font-mono text-sm font-semibold text-ink">
            {pendientes.length}
          </span>
        </div>

        {pendientes.length === 0 ? (
          <p className="border-b border-line py-5 text-sm text-muted">
            No hay solicitudes sin asignar.
          </p>
        ) : (
          <div className="grid gap-x-10 md:grid-cols-2">
            {pendientes.map((s) => {
              const sinTutor = sinTutorCompatible(s);
              return (
                <article key={s.id} className="border-b border-line py-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold">{s.estudiante}</p>
                      <p className="text-sm text-muted">{s.materia}</p>
                      <p className="tnum mt-1 font-mono text-xs text-muted">
                        {descripcionHorarios(s.bloques)}
                      </p>
                      {(s.horarioAjustado || sinTutor) && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {s.horarioAjustado && (
                            <span className="rounded-sm border border-marker bg-marker/25 px-2 py-0.5 text-xs font-semibold text-ochre">
                              Horario ajustado
                            </span>
                          )}
                          {sinTutor && (
                            <span className="rounded-sm border border-seal/30 bg-seal/10 px-2 py-0.5 text-xs font-semibold text-seal">
                              Sin tutor compatible
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <Link
                      href={`/resultado?solicitudId=${s.id}`}
                      className="btn-secondary px-3 py-1.5 text-xs"
                    >
                      Ver matching
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-2 border-b border-line pb-3 text-2xl">
          Asignaciones realizadas
        </h2>
        {asignaciones.length === 0 ? (
          <p className="border-b border-line py-5 text-sm text-muted">
            Aún no hay asignaciones.
          </p>
        ) : (
          <ul>
            {asignaciones.map((a) => (
              <li
                key={a.id}
                className="grid gap-3 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div className="min-w-0">
                  <p className="font-semibold">
                    {a.estudiante}{' '}
                    <span className="font-normal text-muted">
                      — {a.materia}
                    </span>
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    Tutor asignado:{' '}
                    <span className="font-semibold text-ink">
                      {a.tutorNombre}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-4 sm:justify-end">
                  <p className="tnum font-mono text-xs text-muted">
                    {new Date(a.creadaEn).toLocaleString('es-ES')}
                  </p>
                  <p
                    className={`tnum text-right font-mono text-2xl font-semibold ${scoreText(a.score)}`}
                  >
                    {a.score}
                    <span className="text-sm font-normal text-muted">/100</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
