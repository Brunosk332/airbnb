"use client";
import { useState, useEffect } from "react";
import { getUserProperties } from "@/lib/apiProperties";
import Image from "next/image";
interface Property {
  id: number;
  type: string;
  location: string;
  price_per_night: number;
  created_at: string;
  updated_at: string;
  allows_pets: boolean;
  max_guests: number;
  bedrooms: number;
  has_wifi: boolean;
  has_parking: boolean;
  cover: string;
}

export default function MyProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await getUserProperties();
        if (!res.success) {
          setError(res.message || "Erro ao buscar propriedades");
          return;
        }
        setProperties(res.data);
      } catch {
        setError("Erro de conexão. Tente novamente.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  if (properties.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-semibold mb-8">Minhas propriedades</h2>
        <p className="text-center text-neutral-600">
          Você ainda não publicou nenhuma propriedade.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Minhas propriedades</h2>

      {properties.map((property) => (
        <div
          key={property.id}
          className="grid grid-cols-1 sm:grid-cols-4 gap-6 rounded-xl border border-neutral-200 p-4 mb-4"
        >
          <div className="flex flex-col gap-1">
            <Image
              src={property.cover}
              alt={"/img/placeholder.jpg"}
              width={128}
              height={128}
              className="aspect-square shrink-0 rounded-xl object-cover"
            ></Image>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-lg font-semibold">{property.type}</p>
            <p className="text-neutral-600">{property.location}</p>
            <p className="font-semibold">
              R$ {property.price_per_night} / noite
            </p>
          </div>

          <div className="flex flex-col gap-1 text-neutral-600">
            <p>Hóspedes: {property.max_guests}</p>
            <p>Quartos: {property.bedrooms}</p>
            <p>ID: {property.id}</p>
          </div>

          <div className="flex flex-col gap-1 text-neutral-600">
            <p>Animais: {property.allows_pets ? "Sim" : "Não"}</p>
            <p>Wi-Fi: {property.has_wifi ? "Sim" : "Não"}</p>
            <p>Estacionamento: {property.has_parking ? "Sim" : "Não"}</p>
            <p>
              Criada em:{" "}
              {new Date(property.created_at).toLocaleDateString("pt-BR")}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
