import type { Metadata } from 'next';
import ResultadoContent from '@/components/ResultadoContent';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Resultado del matching — TutorMatch',
};

export default function ResultadoPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const raw = searchParams.solicitudId;
  const solicitudId = typeof raw === 'string' ? raw : undefined;

  return (
    <div>
      <h1 className="mb-1 text-3xl sm:text-4xl">Resultado del matching</h1>
      <p className="mb-8 text-muted">
        Recomendación automática basada en el score de afinidad.
      </p>

      {solicitudId ? (
        <ResultadoContent solicitudId={solicitudId} />
      ) : (
        <div className="border-y border-line py-8">
          <p className="max-w-xl text-muted">
            No se recibió ninguna solicitud. Crea una solicitud para ver la
            recomendación de tutor.
          </p>
          <Link href="/solicitud" className="btn mt-5">
            Crear solicitud
          </Link>
        </div>
      )}
    </div>
  );
}
