'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import ScoreBar from '@/components/ScoreBar';
import { WEIGHTS, descripcionHorarios } from '@/lib/matching';
import type { Asignacion, MatchResultado, Solicitud, Tutor } from '@/lib/types';

interface RespuestaMatch {
  solicitud: Solicitud;
  match: MatchResultado;
  asignacion: Asignacion | null;
  tutor: Tutor | null;
}

export default function ResultadoContent({
  solicitudId,
}: {
  solicitudId: string;
}) {
  const [data, setData] = useState<RespuestaMatch | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmando, setConfirmando] = useState(false);

  const cargar = useCallback(async () => {
    try {
      const res = await fetch(`/api/match?solicitudId=${solicitudId}`);
      if (!res.ok) {
        setError(
          'No se pudo cargar el resultado. Verifica el enlace o crea una solicitud primero.',
        );
        return;
      }
      setError(null);
      setData(await res.json());
    } catch {
      setError(
        'No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
      );
    }
  }, [solicitudId]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const confirmar = async () => {
    if (!data?.match.recomendado) return;
    setConfirmando(true);
    setError(null);
    try {
      const res = await fetch('/api/asignaciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          solicitudId,
          tutorId: data.match.recomendado.tutorId,
        }),
      });
      if (res.ok) {
        await cargar();
      } else {
        const cuerpo = await res.json().catch(() => ({}));
        setError(cuerpo.error ?? 'No se pudo confirmar la asignación.');
      }
    } catch {
      setError(
        'No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
      );
    } finally {
      setConfirmando(false);
    }
  };

  if (error) {
    return (
      <div className="card">
        <p className="text-seal">{error}</p>
        <Link href="/solicitud" className="btn mt-5">
          Crear solicitud
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <p className="py-20 font-mono text-sm text-muted">Cargando resultado…</p>
    );
  }

  const { match, solicitud, asignacion, tutor } = data;

  if (match.motivoRechazo) {
    return (
      <div className="space-y-5">
        <div className="card border-seal/40">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-sm border border-seal/30 bg-seal/10 px-2 py-0.5 text-xs font-semibold text-seal">
              Sin tutor disponible
            </span>
            {solicitud.horarioAjustado && (
              <span className="rounded-sm border border-marker bg-marker/25 px-2 py-0.5 text-xs font-semibold text-ochre">
                Horario ajustado
              </span>
            )}
          </div>
          <h2 className="mt-3 text-2xl">Sin tutores compatibles</h2>
          <p className="mt-2 max-w-xl text-muted">{match.motivoRechazo}</p>
        </div>
        <Link href="/historial" className="btn-secondary">
          Volver al historial
        </Link>
      </div>
    );
  }

  const rec = match.recomendado!;

  return (
    <div className="space-y-8">
      <section className="border-y border-line py-4">
        <p className="text-xs font-semibold text-muted">Solicitud</p>
        <p className="mt-1 font-display text-xl font-bold">
          {solicitud.estudiante}{' '}
          <span className="font-sans font-normal text-muted">
            — {solicitud.materia}
          </span>
        </p>
        <p className="mt-1 text-sm text-muted">
          Disponibilidad:{' '}
          <span className="tnum font-mono text-ink">
            {descripcionHorarios(solicitud.bloques)}
          </span>
        </p>
        {(asignacion || solicitud.horarioAjustado) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {asignacion && (
              <span className="rounded-sm border border-pine/30 bg-pine/10 px-2 py-0.5 text-xs font-semibold text-pine">
                Ya asignada a {asignacion.tutorNombre} (score{' '}
                {asignacion.score})
              </span>
            )}
            {solicitud.horarioAjustado && (
              <span className="rounded-sm border border-marker bg-marker/25 px-2 py-0.5 text-xs font-semibold text-ochre">
                Horario ajustado
              </span>
            )}
          </div>
        )}
      </section>

      <section className="rounded-lg border-2 border-ink bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-action">Recomendado</p>
            <h2 className="mt-1 text-2xl sm:text-3xl">{rec.tutorNombre}</h2>
            {tutor && (
              <p className="mt-1 text-sm text-muted">
                {tutor.aniosExperiencia} años de experiencia · nivel{' '}
                {tutor.nivel} · {tutor.modalidad}
              </p>
            )}
          </div>
          <p className="tnum font-mono text-5xl font-semibold leading-none text-ink">
            <span className="rounded-sm bg-marker px-1.5">{rec.scoreTotal}</span>
            <span className="text-lg font-normal text-muted">/100</span>
          </p>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-sm bg-line/60">
          <div
            className="h-full rounded-sm bg-action transition-[width] duration-700 motion-reduce:transition-none"
            style={{ width: `${rec.scoreTotal}%` }}
          />
        </div>

        <p className="mt-4 leading-relaxed text-ink">{match.justificacion}</p>

        <dl className="mt-4 grid gap-x-8 gap-y-2 border-t border-line pt-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted">Traslape de horario</dt>
            <dd className="font-medium">
              {rec.traslapeHoras} h en {rec.traslapeBloques} bloque(s)
            </dd>
          </div>
          {tutor && (
            <div>
              <dt className="text-muted">Materias</dt>
              <dd className="font-medium">{tutor.materias.join(', ')}</dd>
            </div>
          )}
          <div>
            <dt className="text-muted">Carga activa</dt>
            <dd className="font-medium">
              {rec.asignacionesActivas} asignación(es)
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {!asignacion ? (
            <button onClick={confirmar} disabled={confirmando} className="btn">
              {confirmando ? 'Confirmando…' : 'Confirmar asignación'}
            </button>
          ) : (
            <Link href="/historial" className="btn">
              Ver en historial
            </Link>
          )}
          <button onClick={cargar} className="btn-secondary">
            Reevaluar
          </button>
        </div>
      </section>

      <section>
        <h3 className="mb-1 text-xl font-bold">
          Ranking de alternativas ({match.ranking.length})
        </h3>
        <div className="border-t border-line">
          {match.ranking.map((r, i) => (
            <article key={r.tutorId} className="border-b border-line py-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-semibold">
                    <span
                      className={`tnum mr-2 rounded-sm px-1.5 py-0.5 font-mono text-xs ${
                        i === 0 ? 'bg-marker text-ink' : 'text-muted'
                      }`}
                    >
                      #{i + 1}
                    </span>
                    {r.tutorNombre}
                  </p>
                  <p className="tnum mt-0.5 text-xs text-muted">
                    {r.traslapeHoras} h de traslape · {r.asignacionesActivas}{' '}
                    asignación(es) activa(s)
                  </p>
                </div>
                <span className="tnum font-mono text-2xl font-semibold">
                  {r.scoreTotal}
                </span>
              </div>
              <div className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                <ScoreBar
                  label="Horario"
                  value={r.desglose.horario}
                  peso={WEIGHTS.horario}
                />
                <ScoreBar
                  label="Experiencia"
                  value={r.desglose.experiencia}
                  peso={WEIGHTS.experiencia}
                />
                <ScoreBar
                  label="Preferencias"
                  value={r.desglose.preferencias}
                  peso={WEIGHTS.preferencias}
                />
                <ScoreBar
                  label="Balance de carga"
                  value={r.desglose.carga}
                  peso={WEIGHTS.carga}
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
