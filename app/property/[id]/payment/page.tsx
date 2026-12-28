import PaymentForm from "./paymentForm";
import { BookingDatesProvider } from "../../../context/bookingContext";
import { notFound } from "next/navigation";
import { getProperty } from "@/lib/apiProperties";
export default async function ConfirmPayment({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    checkIn?: string;
    checkOut?: string;
    guests: number;
  }>;
}) {
  // pega o id da propriedade por parâmetro
  const { id } = await params;
  // busca a propriedade
  const property = await getProperty(id);
  // verifica se a propriedade está ativa e se ela foi recebida com sucesso
  if (!property.success || property.data.status === "inactive") {
    notFound();
  }
  // pega os dados que foram passados por parâmetro
  const {
    checkIn: checkInParam,
    checkOut: checkOutParam,
    guests: guestsParam,
  } = await searchParams;
  // se os dados não estiverem preenchidos
  if (!checkInParam || !checkOutParam) {
    return <div className="p-8">Datas de reserva não encontradas</div>;
  }
  // define guests como 1 caso não preenchido
  const guests = Number(guestsParam) || 1;
  // verifica se recebeu o id da propriedade
  if (!property) {
    return <div className="p-8">Propriedade não encontrada</div>;
  }

  return (
    <BookingDatesProvider>
      <PaymentForm
        property={property.data}
        checkIn={new Date(checkInParam)}
        checkOut={new Date(checkOutParam)}
        guests={guests}
      />
    </BookingDatesProvider>
  );
}
