
"use client";

import Link from "next/link";
import Image from "next/image";
import { setNextTab } from "@/app/profile/nextTab";
// type para receber os dados
type Params = {
  property: {
    type: string;
    location: string;
    images: string[];
  };
  checkIn: Date;
  checkOut: Date;
  guests: number;
};
// página da mensagem de sucesso ao reservar uma propriedade
export default function SuccessPage({
  property,
  checkIn,
  checkOut,
  guests,
}: Params) {
  return (
    <main className="min-h-screen bg-white px-6 py-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center gap-4">
          <Link
            href="/"
            aria-label="Voltar para a página inicial"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 transition hover:bg-neutral-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </Link>

          <h1 className="text-3xl font-semibold">
            Reserva confirmada
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <section className="rounded-xl border p-6">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#16a34a"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 12 4 4L19 6" />
              </svg>
            </div>

            <h2 className="text-2xl font-semibold text-neutral-900">
              Você reservou esta propriedade!
            </h2>

            <p className="mt-3 text-neutral-600">
              Sua reserva foi registrada. Você pode consultar os
              detalhes na área de suas reservas.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href="/profile"
                onClick={() => setNextTab("bookings")}
                className="block w-full rounded-lg bg-green-600 px-6 py-3 text-center font-medium text-white transition hover:bg-green-700"
              >
                Ver minhas reservas
              </Link>

              <Link
                href="/"
                className="block w-full rounded-lg border border-neutral-300 px-6 py-3 text-center font-medium transition hover:bg-neutral-50"
              >
                Voltar para a página inicial
              </Link>
            </div>
          </section>

          <section className="h-fit rounded-xl border p-6">
            <h2 className="mb-4 text-lg font-semibold">
              Propriedade reservada:
            </h2>

            {property.images[0] && (
              <Image
                src={property.images[0]}
                alt={property.type || "Imagem da propriedade"}
                width={600}
                height={400}
                className="mb-4 h-56 w-full rounded-lg object-cover"
              />
            )}

            <div className="border-t pt-4">
              <h3 className="text-xl font-semibold text-neutral-900">
                {property.type || "Propriedade reservada"}
              </h3>

              {property.location && (
                <p className="mt-2 text-sm text-neutral-600">
                  {property.location}
                </p>
              )}

              <div className="mt-5 space-y-4 border-t pt-4">
                <div>
                  <p className="text-sm text-neutral-500">
                    Check-in
                  </p>
                  <p className="font-medium text-neutral-900">
                    {checkIn.toLocaleDateString("pt-BR")}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-neutral-500">
                    Check-out
                  </p>
                  <p className="font-medium text-neutral-900">
                    {checkOut.toLocaleDateString("pt-BR")}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-neutral-500">
                    Hóspedes
                  </p>
                  <p className="font-medium text-neutral-900">
                    {guests} {guests === 1 ? "hóspede" : "hóspedes"}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t pt-4">
                <p className="text-sm text-neutral-500">
                  Status
                </p>
                <p className="mt-1 font-medium text-neutral-900">
                  Reserva confirmada
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
