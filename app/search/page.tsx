import Link from "next/link";
import Header from "../components/header/header";
import Grid, { type Property } from "../components/home-list/grid";
import FooterFull, { Footer } from "../components/footer/footer";
import { searchProperty } from "@/lib/apiProperties";

// página de busca de propriedades
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{
    location?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>;
}) {
// recebe os dados da url
const {location, checkIn, checkOut, guests} = await searchParams;
// envia os dados para a API 
const res = await searchProperty({location, checkIn, checkOut, guests})
// se res for sucesso, guarda as propriedades na const, se for erro guarda uma array vazio
const properties: Property[] = res.success ? res.data : []
// TSX
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="bg-neutral-100 border-2 border-neutral-200 shadow-sm">
        <Header />
      </header>

      <main className="flex-1 w-full max-w-[1852px] mx-auto px-4 pt-6 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-2 px-4">
          <div>
            <h1 className="text-xl font-semibold text-neutral-900">
              {location
                ? `Resultados para "${location}"` // resultados da busca com a localização, caso tenha uma
                : "Resultados da busca"}
            </h1>
            <p className="text-sm text-neutral-500 mt-1">
              {properties.length}{" "}
              {properties.length === 1  // se tiver mais de uma localização, exibe no plural
                ? "acomodação encontrada"
                : "acomodações encontradas"}
              {checkIn && checkOut ? ` · ${checkIn} até ${checkOut}` : ""} 
              {guests
                ? ` · ${guests} ${Number(guests) === 1 ? "hóspede" : "hóspedes"}`
                : ""}
            </p>
          </div>

          <Link
            href="/"
            className="text-sm font-medium text-neutral-700 underline hover:text-neutral-900"
          >
            Ver todas as acomodações
          </Link>
        </div>

        {!res.success ? ( // Em caso de erro
          <p className="py-16 text-center text-red-600">{res.message}</p>
        ) : properties.length === 0 ? ( // caso não venha nenhuma propriedade
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h2 className="text-xl font-bold text-neutral-900">
              Nenhuma acomodação encontrada
            </h2>
            <p className="mt-2 text-neutral-600 max-w-md">
              Tente ajustar o destino, as datas ou o número de hóspedes na barra
              de busca acima.
            </p>
            <Link
              href="/"
              className="mt-6 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
            >
              Voltar para a página inicial
            </Link>
          </div>
        ) : ( // propriedades
          <Grid properties={properties} />
        )}
      </main>

      <footer>
        <FooterFull />
        <Footer />
      </footer>
    </div>
  );
}
