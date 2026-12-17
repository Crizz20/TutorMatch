import Link from 'next/link';
import type { Metadata } from 'next';
import { Fragment } from 'react';

export const metadata: Metadata = {
  title: 'TutorMatch — Matching de tutores por materia y horario',
  description:
    'Asignación automática de tutores por afinidad académica, horario y preferencias.',
};

const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
const HORAS = [14, 15, 16, 17];
const BLOQUES = new Set(['0-15', '0-16', '2-15', '2-16']);

const PASOS = [
  {
    titulo: 'El estudiante solicita',
    texto:
      'Materia, disponibilidad y preferencias. Se verifica la disponibilidad al instante.',
  },
  {
    titulo: 'Horarios alternativos',
    texto:
      'Si no hay tutores en ese horario, se sugieren los bloques más cercanos.',
  },
  {
    titulo: 'Score de afinidad',
    texto:
      'El algoritmo puntúa 0–100 con 4 criterios ponderados. La materia es filtro obligatorio.',
  },
  {
    titulo: 'El coordinador asigna',
    texto:
      'Ve el ranking con desglose y justificación, y confirma la mejor asignación.',
  },
];

export default function InicioPage() {
  return (
    <div className="space-y-14">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <h1 className="text-4xl leading-[1.08] sm:text-5xl">
            Un tutor compatible con tu materia y tu horario.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            TutorMatch cruza tu disponibilidad con la de los tutores y puntúa la
            afinidad por materia, experiencia y preferencias. El coordinador
            revisa el ranking y confirma la asignación.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/solicitud" className="btn">
              Solicitar tutoría
            </Link>
            <Link href="/admin/login" className="btn-secondary">
              Entrar como coordinador
            </Link>
          </div>
        </div>

        <div className="card" aria-label="Ejemplo de disponibilidad semanal">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-display text-lg font-bold">Tu semana</p>
            <p className="tnum text-xs text-muted">Cálculo · 4 h</p>
          </div>

          <div
            className="mt-4 grid grid-cols-[3.25rem_repeat(5,minmax(0,1fr))] gap-x-1"
            aria-hidden="true"
          >
            <span />
            {DIAS.map((d) => (
              <span
                key={d}
                className="tnum pb-1 text-center text-[11px] text-muted"
              >
                {d}
              </span>
            ))}
            {HORAS.map((h) => (
              <Fragment key={h}>
                <span className="tnum pr-2 text-right text-[11px] leading-8 text-muted">
                  {h}:00
                </span>
                {DIAS.map((d, di) => {
                  const marcado = BLOQUES.has(`${di}-${h}`);
                  return (
                    <span
                      key={d}
                      className={`h-8 ${
                        marcado
                          ? 'bg-marker'
                          : 'border border-line/70 bg-white'
                      }`}
                    />
                  );
                })}
              </Fragment>
            ))}
          </div>

          <p className="mt-3 flex items-center gap-2 text-xs text-muted">
            <span
              className="inline-block h-2.5 w-2.5 rounded-sm bg-marker"
              aria-hidden="true"
            />
            Disponibilidad declarada (Lun y Mié, 15–17)
          </p>

          <div className="mt-5 border-t border-line pt-4">
            <p className="text-xs text-muted">Tutor sugerido</p>
            <div className="mt-1 flex items-baseline justify-between gap-3">
              <p className="font-semibold">Ana Torres</p>
              <p className="tnum font-mono text-2xl font-semibold text-action">
                87<span className="text-sm font-normal text-muted">/100</span>
              </p>
            </div>
            <div className="mt-2 h-1.5 rounded-sm bg-line/60">
              <div className="h-full w-[87%] rounded-sm bg-action" />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Roles"
        className="grid gap-8 border-t border-line pt-8 md:grid-cols-2 md:gap-14"
      >
        <div>
          <h2 className="text-xl">Soy estudiante</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Completa el formulario con tu materia, disponibilidad y
            preferencias. El coordinador revisará tu solicitud y te asignará el
            tutor más compatible.
          </p>
        </div>
        <div>
          <h2 className="text-xl">Soy coordinador</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Registra y administra tutores, revisa las solicitudes pendientes, ve
            el ranking de matching completo y confirma las asignaciones.
          </p>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <div>
          <h2 className="text-3xl">Cómo funciona</h2>
          <p className="mt-3 max-w-sm text-muted">
            Cuatro pasos entre la solicitud del estudiante y la asignación
            confirmada por el coordinador.
          </p>
        </div>
        <ol className="border-t border-line">
          {PASOS.map((paso, i) => (
            <li
              key={paso.titulo}
              className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-4"
            >
              <span className="tnum font-mono text-sm font-semibold text-action">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold">{paso.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {paso.texto}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
