import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Solicitud enviada — TutorMatch',
};

export default function SolicitudEnviadaPage() {
  return (
    <div className="mx-auto max-w-xl pt-10">
      <div className="border-y border-line py-8">
        <p className="font-mono text-sm font-semibold text-pine">
          Solicitud registrada
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl">Solicitud enviada</h1>
        <p className="mt-3 max-w-md text-muted">
          El coordinador revisará tu solicitud y te asignará el tutor más
          compatible.
        </p>
        <Link href="/" className="btn mt-6">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
