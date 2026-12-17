'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { RUTAS_COORDINADOR } from '@/lib/constantes';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [cerrando, setCerrando] = useState(false);

  const esCoordinador = RUTAS_COORDINADOR.some(
    (ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`),
  );

  const cerrarSesion = async () => {
    setCerrando(true);
    await fetch('/api/admin/login', { method: 'DELETE' }).catch(() => {});
    router.push('/');
  };

  const enlace = (href: string, label: string) => (
    <li key={href}>
      <Link
        href={href}
        className={`inline-block rounded-md px-2.5 py-1.5 text-sm font-semibold transition-colors ${
          pathname === href
            ? 'text-ink underline decoration-marker decoration-[3px] underline-offset-[6px]'
            : 'text-muted hover:text-ink'
        }`}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-ground">
      <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <button
          onClick={() => router.push('/')}
          className="font-display text-xl font-bold tracking-tight"
        >
          Tutor
          <span className="ml-0.5 rounded-sm bg-marker px-1">Match</span>
        </button>

        {esCoordinador ? (
          <ul className="flex flex-wrap items-center gap-1 sm:gap-2">
            {enlace('/tutores', 'Tutores')}
            {enlace('/historial', 'Solicitudes e historial')}
            <li>
              <button
                onClick={cerrarSesion}
                disabled={cerrando}
                className="rounded-md border border-ink/25 bg-surface px-3 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-ink/60 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {cerrando ? 'Cerrando…' : 'Cerrar sesión'}
              </button>
            </li>
          </ul>
        ) : (
          <ul className="flex flex-wrap items-center gap-1 sm:gap-2">
            {enlace('/solicitud', 'Solicitar tutoría')}
          </ul>
        )}
      </nav>
    </header>
  );
}
