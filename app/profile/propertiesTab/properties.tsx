"use client";
import { useState, useEffect } from "react";
import { getUserProperties } from "@/lib/apiProperties";
import Image from "next/image";
import { Tab } from "../profileTab";
import DeactivatePropertyMenu from "./deactivateProperty";
import ReactivatePropertyMenu from "./reactivateMenu";
// types
type Props = {
  tab: (tab: Tab) => void;
};
// type da propriedade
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
  status: string;
}
// page com parâmetro para mudar de aba
export default function MyProperties({ tab }: Props) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deactivateMenu, setDeactivateMenu] = useState<number | null>(null);
  const [reactivateMenu, setReactivateMenu] = useState<number | null>(null);
  // busca as propriedades do usuário
  useEffect(() => {
    async function load() {
      try {
        // busca a propriedade
        const res = await getUserProperties();
        // caso não encontre a propriedade ou ocorra um erro, exibe o erro na tela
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
  // exibe na tela caso aconteça erro ou ainda esteja buscando as propriedades
  if (loading) return <p>Carregando...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  // exibe na tela se não houverem propriedades
  if (properties.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-semibold mb-8">Minhas propriedades</h2>
        <div className="flex flex-col items-center text-center max-w-sm mx-auto mt-12">
          <div className="relative w-48 h-48 mb-6">
            <Image
              src="https://picsum.photos/300/300?random=52"
              alt=""
              fill
              sizes="192px"
              className="object-contain"
            />
          </div>
          <h3 className="text-xl font-bold mb-2">
            Anuncie seu primeiro espaço
          </h3>
          <p className="text-neutral-600 mb-6">
            Publique sua propriedade com fotos, preço e comodidades para começar
            a receber hóspedes.
          </p>
          <button
            type="button"
            onClick={() => tab("newProperty")}
            className="bg-green-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-green-700 transition-colors"
          >
            Publicar propriedade
          </button>
        </div>
      </div>
    );
  }
  // JSX principal com as propriedades
  return (
    <div>
      {deactivateMenu && (
        <div>
          <DeactivatePropertyMenu // menu de desativar propriedades
            propertyId={deactivateMenu}
            closeMenu={() => setDeactivateMenu(null)}
          />
        </div>
      )}
      {reactivateMenu && (
        <div>
          <ReactivatePropertyMenu // menu de reativar propriedades
            propertyId={reactivateMenu}
            closeMenu={() => setReactivateMenu(null)}
          />
        </div>
      )}
      <h2 className="text-2xl font-semibold mb-6">Minhas propriedades</h2>

      {properties.map((property) => (
        <div
          key={property.id}
          className="grid grid-cols-1 sm:grid-cols-[130px_1fr_1fr_100] items-start gap-6 rounded-xl border border-neutral-200 p-4 pr-5 mb-4"
        >
          <div className="flex flex-col gap-1">
            <Image // imagem de capa da propriedade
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
            <p>Hóspedes: {property.max_guests}</p>
            <p>Quartos: {property.bedrooms}</p>
          </div>
          <div className="flex flex-col gap-1 text-neutral-600">
            <p>Animais: {property.allows_pets ? "Sim" : "Não"}</p>
            <p>Wi-Fi: {property.has_wifi ? "Sim" : "Não"}</p>
            <p>Estacionamento: {property.has_parking ? "Sim" : "Não"}</p>
            <p>
              Criada em:{" "}
              {new Date(property.created_at).toLocaleDateString("pt-BR")}
            </p>
            <p>
              Status: {property.status === "active" ? "Ativa" : "Desativada"}
            </p>
          </div>
          <div className="flex flex-col h-full gap-1 text-neutral-600">
            <p>ID: {property.id}</p>
            <button
              onClick={() => null}
              className="bg-green-600 text-white rounded-lg px-6 py-3  mt-auto font-semibold hover:bg-green-700 
transition-colors"
            >
              Editar
            </button>
            {property.status === "active" ? ( // botão de desativar
              <button
                onClick={() => setDeactivateMenu(property.id)}
                className="bg-neutral-800 text-white rounded-lg px-4 py-3  mt-auto font-semibold hover:bg-neutral-600 
transition-colors"
              >
                Desativar
              </button>
            ) : (
              // botão de ativar
              <button
                onClick={() => setReactivateMenu(property.id)}
                className="bg-neutral-700 text-white rounded-lg px-3 py-3 mt-auto font-semibold hover:bg-neutral-600 
ransition-colors"
              >
                Reativar
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
