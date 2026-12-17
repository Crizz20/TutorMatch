'use client';

import { useCallback, useEffect, useState } from 'react';
import BloqueHorarioForm from '@/components/BloqueHorarioForm';
import { descripcionHorarios } from '@/lib/matching';
import type {
  BloqueHorario,
  Modalidad,
  NivelExperiencia,
  Tutor,
} from '@/lib/types';

type TutorConCarga = Tutor & { asignacionesActivas: number };

const NIVELES: NivelExperiencia[] = ['junior', 'intermedio', 'avanzado', 'experto'];
const MODALIDADES: Modalidad[] = ['presencial', 'virtual', 'ambos'];

export default function TutoresPage() {
  const [tutores, setTutores] = useState<TutorConCarga[]>([]);
  const [nombre, setNombre] = useState('');
  const [materiasInput, setMateriasInput] = useState('');
  const [anios, setAnios] = useState(2);
  const [nivel, setNivel] = useState<NivelExperiencia>('intermedio');
  const [modalidad, setModalidad] = useState<Modalidad>('ambos');
  const [bloques, setBloques] = useState<BloqueHorario[]>([
    { dia: 'Lunes', inicio: 15, fin: 17 },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  const cargar = useCallback(async () => {
    const res = await fetch('/api/tutores');
    setTutores(await res.json());
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOk(false);

    const materias = materiasInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const res = await fetch('/api/tutores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre,
        materias,
        bloques,
        aniosExperiencia: Number(anios),
        nivel,
        modalidad,
      }),
    });

    if (!res.ok) {
      const cuerpo = await res.json().catch(() => ({}));
      setError(cuerpo.error ?? 'Error al registrar el tutor.');
      return;
    }

    setOk(true);
    setNombre('');
    setMateriasInput('');
    setAnios(2);
    setNivel('intermedio');
    setModalidad('ambos');
    setBloques([{ dia: 'Lunes', inicio: 15, fin: 17 }]);
    await cargar();
  };

  const eliminar = async (id: string) => {
    await fetch(`/api/tutores/${id}`, { method: 'DELETE' });
    await cargar();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl sm:text-4xl">Registro de tutores</h1>
        <p className="mt-1 text-muted">{tutores.length} tutor(es) registrado(s)</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <form onSubmit={submit} className="card h-fit space-y-5 lg:col-span-2">
          <h2 className="text-xl">Nuevo tutor</h2>

          <div>
            <label className="label" htmlFor="nombre">
              Nombre
            </label>
            <input
              id="nombre"
              className="input"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Ana Torres"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="materias">
              Materias (separadas por coma)
            </label>
            <input
              id="materias"
              className="input"
              value={materiasInput}
              onChange={(e) => setMateriasInput(e.target.value)}
              placeholder="Cálculo, Álgebra"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label" htmlFor="anios">
                Años de experiencia
              </label>
              <input
                id="anios"
                type="number"
                min={0}
                className="input tnum font-mono"
                value={anios}
                onChange={(e) => setAnios(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="label" htmlFor="nivel">
                Nivel
              </label>
              <select
                id="nivel"
                className="input"
                value={nivel}
                onChange={(e) => setNivel(e.target.value as NivelExperiencia)}
              >
                {NIVELES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="label" htmlFor="modalidad">
              Modalidad
            </label>
            <select
              id="modalidad"
              className="input"
              value={modalidad}
              onChange={(e) => setModalidad(e.target.value as Modalidad)}
            >
              {MODALIDADES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="border-t border-line pt-5">
            <span className="label">Disponibilidad</span>
            <BloqueHorarioForm bloques={bloques} onChange={setBloques} />
          </div>

          {error && (
            <p className="rounded-md border border-seal/30 bg-seal/10 px-3 py-2 text-sm text-seal">
              {error}
            </p>
          )}
          {ok && (
            <p className="rounded-md border border-pine/30 bg-pine/10 px-3 py-2 text-sm text-pine">
              Tutor registrado correctamente.
            </p>
          )}

          <button type="submit" className="btn w-full">
            Registrar tutor
          </button>
        </form>

        <div className="lg:col-span-3">
          <h2 className="mb-2 border-b border-line pb-3 text-2xl">
            Tutores registrados
          </h2>
          {tutores.length === 0 ? (
            <p className="border-b border-line py-6 text-sm text-muted">
              Aún no hay tutores. Registra el primero con el formulario.
            </p>
          ) : (
            <div className="border-t border-line">
              {tutores.map((t) => (
                <article key={t.id} className="border-b border-line py-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold">{t.nombre}</h3>
                      <p className="mt-0.5 text-sm text-muted">
                        {t.aniosExperiencia} año(s) de experiencia · nivel{' '}
                        <span className="capitalize">{t.nivel}</span> ·{' '}
                        {t.modalidad}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`whitespace-nowrap text-xs font-semibold ${
                          t.asignacionesActivas === 0
                            ? 'text-pine'
                            : 'text-ochre'
                        }`}
                      >
                        {t.asignacionesActivas === 0
                          ? 'Sin carga'
                          : `${t.asignacionesActivas} asignación(es) activa(s)`}
                      </span>
                      <button
                        onClick={() => eliminar(t.id)}
                        className="rounded-md border border-seal/30 px-2.5 py-1 text-xs font-semibold text-seal transition-colors hover:bg-seal hover:text-white"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-sm">
                    <span className="text-muted">Materias: </span>
                    {t.materias.join(', ')}
                  </p>
                  <p className="tnum mt-1 font-mono text-xs text-muted">
                    {descripcionHorarios(t.bloques)}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
