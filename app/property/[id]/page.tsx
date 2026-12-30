
import Image from "next/image";
import Header from "../../components/header/header";
import Booking from "./booking";
import { BookingDatesProvider } from "../../context/bookingContext";
import Reviews from "../reviews/page";
import { getProperty } from "@/lib/apiProperties";
// page com parâmetro de id da propriedade
export default async function PropertyDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // pega o id da propriedade e guarda em uma const
  const { id } = await params;
  // pega a propriedade
  const res = await getProperty(id);
  if (!res.success) {
    return <div className="p-8">Propriedade não encontrada</div>;
  }
  const property = res.data;
  const isPaused = property.status === "inactive";
// imagens da propriedade
  const gallery: string[] = property.images?.map(
  (img: { url: string; category: string }) => img.url
) ?? [
  property.imageUrl,
  property.imageUrl,
  property.imageUrl,
  property.imageUrl,
  property.imageUrl,
];
const initial = property.name?.trim()?.charAt(0)?.toUpperCase() || "?";
  return (
    <div className="min-h-screen w-full bg-white">
      <div className="bg-white max-w-300 mx-auto">
        <Header />
        {isPaused && (
          <div className="mb-4 rounded-xl bg-neutral-900 px-6 py-3 text-center text-sm font-semibold text-white">
            Anúncio pausado
          </div>
        )}
        {/* Título e ações */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold">{property.type}</h1>
          <div className="flex gap-4 text-sm font-medium underline text-neutral-600">
            <button>Compartilhar</button>
            <button>Salvar</button>
          </div>
        </div>

        {/* Galeria */}
        <div className="grid grid-cols-4 grid-rows-2 gap-2 rounded-xl overflow-hidden h-100">
          <div className="col-span-2 row-span-2 relative">
            <Image src={gallery[0]} alt="" fill className="object-cover" />
          </div>
          {gallery.slice(1, 5).map((img: string, i: number) => (
            <div key={i} className="relative">
              <Image src={img} alt="" fill className="object-cover" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-8 mt-8">
          {/* Coluna esquerda embaixo das imagens */}
          <div className="col-span-2">
            <h2 className="text-xl font-semibold text-neutral-600">
              Espaço inteiro: {property.type.toLowerCase()} em{" "}
              {property.location}
            </h2>
            <p className="text-neutral-600 mt-1">
              {property.guests} hóspedes · {property.bedrooms} quarto
              {(property.bedrooms) > 1 ? "s" : ""} · {property.beds}{" "}
              camas · {property.bathrooms} banheiro
            </p>
            <hr className="my-6" />

            <div className="flex items-center gap-3 text-neutral-600">
              {property.avatar_url ? (
                <Image
                  src={property.avatar_url}
                  alt={`Foto de ${property.name ?? "Anfitrião"}`}
                  width={100}
                  height={100}
                  className="w-15 h-15 rounded-full object-cover bg-neutral-200"
                />
              ) : (
                <div className="flex w-15 h-15 items-center justify-center rounded-full bg-neutral-200 text-xl font-semibold text-neutral-700">
                  {initial}
                </div>
              )}
              <div>
                <p className="font-medium">
                  Anfitriã(o): {property.name ?? "Anfitrião"}
                </p>
                {property.ishost && (
                  <p className="text-sm text-neutral-500">host</p>
                )}
              </div>
            </div>

            <hr className="my-6" />

            <p className="whitespace-pre-line text-neutral-600">
              {property.description}
            </p>

            <hr className="my-6" />

            <h3 className="text-lg font-semibold mb-4 text-neutral-600">
              O que esse lugar oferece
            </h3>
            <div className="grid grid-cols-2 gap-y-3">
              <div className="flex items-center gap-3">
                <span>•</span>
                <span>
                  Permite pets: {property.allows_pets ? "Sim" : "Não"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span>•</span>
                <span>Wi-Fi: {property.has_wifi ? "Sim" : "Não"}</span>
              </div>
              <div className="flex items-center gap-3">
                <span>•</span>
                <span>
                  Estacionamento: {property.has_parking ? "Sim" : "Não"}
                </span>
              </div>
            </div>
            <Reviews />
          </div>

          {/* Coluna direita - caixa de reserva */}
          <div>
            <div className="border rounded-xl shadow-lg p-6 sticky top-8">
              <p className="text-lg text-neutral-600">
                Total por noite:
                <span className="font-semibold">
                  R$ {Number(property.price_per_night)}
                </span>
              </p>
              {isPaused ? (
                <p className="mt-4 rounded-lg bg-neutral-900 px-4 py-3 text-center text-sm font-semibold text-white">
                  Anúncio pausado
                </p>
              ) : (
                <>
                  <BookingDatesProvider>
                    <Booking property={property} />
                  </BookingDatesProvider>
                  <p className="text-center text-sm text-neutral-500 mt-2">
                    Você ainda não será cobrado
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
