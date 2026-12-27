import { getMyGuests } from "@/lib/apiHost";
import { useEffect, useState } from "react";
import ByProperty from "./byProperty";
import ByUser from "./byUser";

// types
export interface GuestBooking {
  booking_id: number;
  guest_id: number;
  property_id: number;
  check_in: string;
  check_out: string;
  total_price: number;
  created_at: string;
  payment_method: string;
  property_id_ref: number;
  type: string;
  location: string;
  url: string;
  guest_user_id: number;
  name: string;
  avatar_url: string | null;
  rating: string | null;
  avg_rating: number | null;
}

// page
export default function GuestsTab() {
  const [guests, setGuests] = useState<GuestBooking[]>([]);
  const [filter, setFilter] = useState<"user" | "property">("property")
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // busca os hóspedes das propriedades do usuário
  useEffect(() => {
    async function loadGuests() {
      try {
        const res = await getMyGuests();
        if (!res.success) {
          setError(res.message || "Erro ao buscar hóspedes");
          return;
        }
        setGuests(res.data)
      } catch {
        setError("Erro de conexão. Tente novamente.");
      } finally {
        setLoading(false);
      }
    }
    loadGuests();
  }, []);

  // retorna carregando ou erro
  if (loading) return <p>Carregando...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  // exibe caso ainda não tenha recebido hóspedes
  if (guests.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-semibold mb-8">Hóspedes por propriedade</h2>
        <div className="flex flex-col items-center text-center max-w-sm mx-auto mt-12">
          <h3 className="text-xl font-bold mb-2">
            Você ainda não recebeu nenhum hóspede
          </h3>
          <p className="text-neutral-600 mb-6">
            Quando alguém reservar uma das suas propriedades, os hóspedes e os
            detalhes da reserva aparecerão aqui.
          </p>
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-semibold">Hóspedes</h2>

        {/* Switch deslizante entre usuário e propriedade */}
        <div className="relative grid grid-cols-2 w-72 rounded-full bg-neutral-100 p-1 border border-neutral-200">
          <span
            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm transition-transform duration-200 ${
              filter === "user" ? "translate-x-full" : "translate-x-0"
            }`}
          />
          <button
            type="button"
            onClick={() => setFilter("property")}
            className={`relative z-10 py-1.5 text-sm font-medium rounded-full transition-colors ${
              filter === "property" ? "text-neutral-900" : "text-neutral-500"
            }`}
          >
            Por propriedade
          </button>
          <button
            type="button"
            onClick={() => setFilter("user")}
            className={`relative z-10 py-1.5 text-sm font-medium rounded-full transition-colors ${
              filter === "user" ? "text-neutral-900" : "text-neutral-500"
            }`}
          >
            Por usuário
          </button>
        </div>
      </div>

      {filter === "user" ? (
        <ByUser properties={guests} />
      ) : (
        <ByProperty properties={guests} />
      )}
    </div>
  );
}
