"use client";

import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/dates";
import { GuestBooking } from "./guestsTab";
// page
export default function ByProperty({
  properties,
}: {
  properties: GuestBooking[];
}) {
  // agrupa as reservas por propriedade
  const propertiesMap: Record<number, GuestBooking[]> = {};
  // loop, peercorre cada objeto do array, verifica se ja tem um id igual o id da propriedade que está no loop e coloca o objeto nesse array, se não tiver, cria outro array com o id da propriedade
  for (const guest of properties) {
    if (!propertiesMap[guest.property_id]) {
      propertiesMap[guest.property_id] = [];
    }
    // coloca cada objeto dentro do array correspondente ao id da propriedade
    propertiesMap[guest.property_id].push(guest);
  }
  // transforma o objeto em array de arrays
  const groupedProperties = Object.values(propertiesMap);

  return (
    <div>
      {groupedProperties.map((propertyBookings) => {
        // cria um array para cada propriedade com todas as suas reservas
        const property = propertyBookings[0]; // pega o primeiro objeto do array

        return (
          <div
            key={property.property_id}
            className="rounded-3xl border border-neutral-200 p-6 mb-6"
          >
            {/* Resumo simples da propriedade com a foto, tipo, localização e avaliação */}
            <Link
              href={`/property/${property.property_id}`}
              className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-neutral-200 group"
            >
              <div className="flex flex-col gap-1">
                <p className="text-lg font-semibold group-hover:underline">
                  {property.type} · {property.location}
                </p>
                <p className="text-sm text-neutral-600">
                  {property.avg_rating
                    ? `★ ${property.avg_rating}`
                    : "Sem avaliações"}
                </p>
              </div>
            </Link>

            {/* Lista de hóspedes com a reserva ao lado de cada um */}
            {propertyBookings.map((booking) => {
              const initial = booking.name?.charAt(0).toUpperCase() ?? "?";

              return (
                <div
                  key={booking.booking_id}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] items-center gap-6 rounded-xl border border-neutral-200 p-4 mb-3 last:mb-0"
                >
                  {/* Hóspede */}
                  <Link
                    href={`/users/${booking.guest_user_id}`}
                    className="flex items-center gap-3 group"
                  >
                    {booking.avatar_url ? (
                      <Image
                        src={booking.avatar_url}
                        alt={`Foto de ${booking.name}`}
                        width={56}
                        height={56}
                        className="w-14 h-14 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-xl font-bold text-green-800 shrink-0">
                        {initial}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold group-hover:underline">
                        {booking.name}
                      </p>
                      <p className="text-sm text-neutral-500">Hóspede</p>
                    </div>
                  </Link>

                  {/* Datas da reserva */}
                  <div className="flex flex-col gap-1 text-neutral-600">
                    <p>Check-in: {formatDate(new Date(booking.check_in))}</p>
                    <p>Check-out: {formatDate(new Date(booking.check_out))}</p>
                    <p>
                      Reservado em: {formatDate(new Date(booking.created_at))}
                    </p>
                  </div>

                  {/* Preço total, avaliação e forma de pagamento */}
                  <div className="flex flex-col gap-1">
                    <p className="font-semibold">R$ {booking.total_price}</p>
                    <p className="text-neutral-600">
                      {booking.rating ? `★ ${booking.rating}` : "Sem avaliação"}
                    </p>
                    <p className="text-neutral-600">
                      {booking.payment_method === "card"
                        ? "Cartão de crédito"
                        : "Pix"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
