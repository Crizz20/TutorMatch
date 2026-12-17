'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import BloqueHorarioForm from '@/components/BloqueHorarioForm';
import type {
  AlternativaHorario,
  BloqueHorario,
  DisponibilidadRespuesta,
  Modalidad,
} from '@/lib/types';

type PreferenciaModalidad = Modalidad | 'cualquiera';
type Vista = 'form' | 'alternativas' | 'sin-tutores';

const claveAlternativa = (a: AlternativaHorario) =>
  `${a.dia}-${a.inicio}-${a.fin}`;

export default function SolicitudPage() {
  const router = useRouter();

  const [estudiante, setEstudiante] = useState('');
  const [materia, setMateria] = useState('');
  const [materiasExistentes, setMateriasExistentes] = useState<string[]>([]);
  const [bloques, setBloques] = useState<BloqueHorario[]>([
    { dia: 'Lunes', inicio: 15, fin: 17 },
  ]);
  const [modalidad, setModalidad] = useState<PreferenciaModalidad>(
    'cualquiera',
  );
  const [prefiereExperto, setPrefiereExperto] = useState(true);

  const [vista, setVista] = useState<Vista>('form');
  const [alternativas, setAlternativas] = useState<AlternativaHorario[]>([]);
  const [seleccion, setSeleccion] = useState<AlternativaHorario[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    fetch('/api/tutores')
      .then((r) => r.json())
      .then((data: { materias: string[] }) => {
        setMateriasExistentes(data.materias ?? []);
      })
      .catch(() => {});
  }, []);

  const crearSolicitud = async (
    bloquesFinales: BloqueHorario[],
    horarioAjustado: boolean,
  ) => {
    setEnviando(true);
    setError(null);

    try {
      const res = await fetch('/api/solicitudes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          estudiante,
          materia,
          bloques: bloquesFinales,
          preferencias: { modalidad, prefiereExperto },
          horarioAjustado,
        }),
      });

      if (!res.ok) {
        const cuerpo = await res.json().catch(() => ({}));
        setError(cuerpo.error ?? 'Error al crear la solicitud.');
        return;
      }

      router.push('/solicitud/enviada');
    } catch {
      setError(
        'No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
      );
    } finally {
      setEnviando(false);
    }
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setEnviando(true);

    try {
      const res = await fetch('/api/solicitudes/disponibilidad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ materia, bloques }),
      });

      if (!res.ok) {
        const cuerpo = await res.json().catch(() => ({}));
        setError(cuerpo.error ?? 'Error al verificar la disponibilidad.');
        return;
      }

      const data: DisponibilidadRespuesta = await res.json();

      if (data.disponible) {
        await crearSolicitud(bloques, false);
        return;
      }

      if (data.motivo === 'sin-horario' && data.alternativas.length > 0) {
        setAlternativas(data.alternativas);
        setSeleccion([]);
        setVista('alternativas');
        return;
      }

      setVista('sin-tutores');
    } catch {
      setError(
        'No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
      );
    } finally {
      setEnviando(false);
    }
  };

  const alternarSeleccion = (alt: AlternativaHorario) => {
    const clave = claveAlternativa(alt);
    setSeleccion((prev) =>
      prev.some((a) => claveAlternativa(a) === clave)
        ? prev.filter((a) => claveAlternativa(a) !== clave)
        : [...prev, alt],
    );
  };

  if (vista === 'form') {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="mb-7">
          <h1 className="text-3xl sm:text-4xl">Solicitud de tutoría</h1>
          <p className="mt-1 text-muted">
            Describe qué necesitas; el coordinador te asignará el tutor más
            compatible.
          </p>
        </div>

        <form onSubmit={enviar} className="card space-y-5">
          <div>
            <label className="label" htmlFor="estudiante">
              Nombre del estudiante
            </label>
            <input
              id="estudiante"
              className="input"
              value={estudiante}
              onChange={(e) => setEstudiante(e.target.value)}
              placeholder="Ej. Lucía Fernández"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="materia">
              Materia
            </label>
            <input
              id="materia"
              className="input"
              list="materias-disponibles"
              value={materia}
              onChange={(e) => setMateria(e.target.value)}
              placeholder="Ej. Cálculo"
              required
            />
            <datalist id="materias-disponibles">
              {materiasExistentes.map((m) => (
                <option key={m} value={m} />
              ))}
            </datalist>
            <p className="tnum mt-1.5 text-xs text-muted">
              Solo se recomendarán tutores que dominen esta materia.
            </p>
          </div>

          <div className="border-t border-line pt-5">
            <span className="label">Tu disponibilidad</span>
            <BloqueHorarioForm bloques={bloques} onChange={setBloques} />
          </div>

          <div className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="pref-modalidad">
                Preferencia de modalidad
              </label>
              <select
                id="pref-modalidad"
                className="input"
                value={modalidad}
                onChange={(e) =>
                  setModalidad(e.target.value as PreferenciaModalidad)
                }
              >
                <option value="cualquiera">Cualquiera</option>
                <option value="presencial">Presencial</option>
                <option value="virtual">Virtual</option>
              </select>
            </div>
            <label className="flex cursor-pointer items-center gap-2 self-end pb-1">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-line accent-action"
                checked={prefiereExperto}
                onChange={(e) => setPrefiereExperto(e.target.checked)}
              />
              <span className="text-sm text-ink">
                Prefiero un tutor con experiencia (3+ años)
              </span>
            </label>
          </div>

          {error && (
            <p className="rounded-md border border-seal/30 bg-seal/10 px-3 py-2 text-sm text-seal">
              {error}
            </p>
          )}

          <button type="submit" disabled={enviando} className="btn w-full py-2.5">
            {enviando ? 'Verificando…' : 'Enviar solicitud'}
          </button>
        </form>
      </div>
    );
  }

  if (vista === 'alternativas') {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="rounded-lg border border-marker bg-marker/20 p-5">
          <h1 className="text-2xl">No hay tutores disponibles en tu horario</h1>
          <p className="mt-2 text-ink">
            Pero estas son las opciones más cercanas. Elige una o varias:
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {alternativas.map((alt) => {
            const sel = seleccion.some(
              (a) => claveAlternativa(a) === claveAlternativa(alt),
            );
            return (
              <button
                type="button"
                key={claveAlternativa(alt)}
                onClick={() => alternarSeleccion(alt)}
                className={`rounded-lg border p-4 text-left transition-colors ${
                  sel
                    ? 'border-ink bg-marker/40'
                    : 'border-line bg-surface hover:border-ink/50'
                }`}
              >
                <p className="font-display text-lg font-bold">{alt.dia}</p>
                <p className="tnum mt-1 font-mono text-sm">
                  {alt.inicio}:00 – {alt.fin}:00
                </p>
                <p className="mt-1 text-xs text-muted">{alt.modalidad}</p>
                <p
                  className={`mt-3 text-xs font-semibold ${
                    sel ? 'text-ink' : 'text-action'
                  }`}
                >
                  {sel ? 'Seleccionado' : 'Toca para seleccionar'}
                </p>
              </button>
            );
          })}
        </div>

        {error && (
          <p className="rounded-md border border-seal/30 bg-seal/10 px-3 py-2 text-sm text-seal">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() =>
              crearSolicitud(
                seleccion.map((a) => ({
                  dia: a.dia,
                  inicio: a.inicio,
                  fin: a.fin,
                })),
                true,
              )
            }
            disabled={seleccion.length === 0 || enviando}
            className="btn"
          >
            {enviando
              ? 'Enviando…'
              : `Confirmar solicitud (${seleccion.length} bloque(s) elegido(s))`}
          </button>
          <button onClick={() => setVista('form')} className="btn-secondary">
            Cambiar mi horario
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="card border-seal/40">
        <h1 className="text-2xl">
          Por ahora no tenemos tutores para esta materia
        </h1>
        <p className="mt-3 text-muted">
          No hay tutores que dominen &quot;{materia}&quot; con horarios
          compatibles. Puedes dejar tu solicitud como pendiente: el coordinador
          la revisará y podrá registrar más tutores.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={() => crearSolicitud(bloques, false)}
            disabled={enviando}
            className="btn"
          >
            {enviando ? 'Guardando…' : 'Guardar solicitud pendiente'}
          </button>
          <button onClick={() => setVista('form')} className="btn-secondary">
            Cambiar mi horario
          </button>
        </div>
      </div>
    </div>
  );
}
