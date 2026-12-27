"use client";

import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/dates";
import type { GuestBooking } from "./guestsTab";

// page
export default function ByUser({
  properties,
}: {
  properties: GuestBooking[];
}) {
  // agrupa as reservas por hóspede
  const userMap: Record<number, GuestBooking[]> = {};
  for (const guest of properties) {
    if (!userMap[guest.guest_id]) {
      userMap[guest.guest_id] = [];
    }
    userMap[guest.guest_id].push(guest);
  }
  const groupedUsers = Object.values(userMap);

  return (
    <div>
      {groupedUsers.map((userBookings) => {
        const guest = userBookings[0];
        const initial = guest.name?.charAt(0).toUpperCase() ?? "?";

        return (
          <div
            key={guest.guest_id}
            className="rounded-3xl border border-neutral-200 p-6 mb-6"
          >
            {/* Resumo do hóspede em cima */}
            <Link
              href={`/users/${guest.guest_user_id}`}
              className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-neutral-200 group"
            >
              <div className="flex items-center gap-3">
                {guest.avatar_url ? (
                  <Image
                    src={guest.avatar_url}
                    alt={`Foto de ${guest.name}`}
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
                  <p className="text-lg font-semibold group-hover:underline">
                    {guest.name}
                  </p>
                  <p className="text-sm text-neutral-500">Hóspede</p>
                </div>
              </div>
            </Link>

            {/* Lista de propriedades reservadas por esse hóspede */}
            {userBookings.map((booking) => (
              <div
                key={booking.booking_id}
                className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] items-center gap-6 rounded-xl border border-neutral-200 p-4 mb-3 last:mb-0"
              >
                {/* Propriedade */}
                <Link
                  href={`/property/${booking.property_id}`}
                  className="flex items-center gap-3 group"
                >
                  {booking.url && (
                    <Image
                      src={booking.url}
                      alt={`${booking.type} em ${booking.location}`}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                  )}
                  <div className="flex flex-col gap-1">
                    <p className="font-semibold group-hover:underline">
                      {booking.type} · {booking.location}
                    </p>
                    <p className="text-sm text-neutral-600">
                      {booking.avg_rating
                        ? `★ ${booking.avg_rating}`
                        : "Sem avaliações"}
                    </p>
                  </div>
                </Link>

                {/* Datas do booking */}
                <div className="flex flex-col gap-1 text-neutral-600">
                  <p>Check-in: {formatDate(new Date(booking.check_in))}</p>
                  <p>Check-out: {formatDate(new Date(booking.check_out))}</p>
                  <p>
                    Reservado em: {formatDate(new Date(booking.created_at))}
                  </p>
                </div>

                {/* Preço, avaliação e pagamento */}
                <div className="flex flex-col gap-1">
                  <p className="font-semibold">R$ {booking.total_price}</p>
                  <p className="text-neutral-600">
                    {booking.rating ? `★ ${booking.rating}` : "Sem avaliação"}
                  </p>
                  <p className="text-neutral-600">
                    {booking.payment_method === "card"
                      ? "Cartão de crédito"
                      : "Pix" }
                  </p>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
