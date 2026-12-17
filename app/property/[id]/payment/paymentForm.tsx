"use client";
import { useRef, useState } from "react";
import { bookings } from "@/lib/apiBooking";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import DatePickerPage from "../../../components/datepicker/datepicker";
import Image from "next/image";
import Link from "next/link";
import { useBookingDates } from "../../../context/bookingContext";
import { TodayInBrasilia } from "@/lib/dates";
import SuccessPage from "./success/page";
//interfaces
interface PaymentFormProps {
  property: {
    id: number;
    type: string;
    images: string[];
    location: string;
    price_per_night: number;
    max_guests: number;
  };
  checkIn: Date;
  checkOut: Date;
  guests: number;
}
//page
export default function PaymentForm({
  property,
  checkIn: initialCheckIn,
  checkOut: initialCheckOut,
  guests: initialGuests,
}: PaymentFormProps) {
  //hooks
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const price = Number(property.price_per_night);
  const [guests, setGuests] = useState<number>(initialGuests);
  const { checkIn: contextIn, checkOut: contextOut } = useBookingDates();
  const checkIn = contextIn || initialCheckIn;
  const checkOut = contextOut || initialCheckOut;
  const [guestsMenu, setGuestsMenu] = useState(false);
  const [datePickerMenu, setDatePickerMenu] = useState(false);
  const [completeName, setCompleteName] = useState("");
  const [CPF, setCPF] = useState("");
  const [birthday, setBirthday] = useState<Date | null>(null);
  const [error, setError] = useState("");
  const [successMenu, setSuccessMenu] = useState(false);
  //handler
  const submitting = useRef(false);
  async function handlePayment(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    // verifica se os campos obrigatórios estão preenchidos, eles não serão enviados para o backend, não é necessário você preencher com dados reais
    if (!completeName) {
      setError("Preencha o nome completo");
      return;
    }
    if (!CPF) {
      setError("Preencha um CPF");
      return;
    }
    if (!birthday) {
      setError("Preencha a data de nascimento");
      return;
    }
    // coloca um cool-down no botão de envio para evitar múltiplos cliques
    submitting.current = true;
    setLoading(true);
    // chama a API entregando os dados
    const result = await bookings(
      property.id,
      checkIn,
      checkOut,
      paymentMethod,
      guests,
    );
    // verifica se foi possível reservar a propriedade
    if (result.success) {
      setSuccessMenu(true);
      setError("");
    } else {
      setError(result.message || "Erro ao reservar propriedade");
      submitting.current = false;
      setLoading(false);
    }
  }
  // conta quantas noites tem de acordo com as datas de chekin e checkout
  const nights = Math.round(
    (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24),
  );
  // calcula os preços
  const total = price * nights;
  const juros = total * 1.108;
  const jurosNoite = price * 1.108;
  const formatDate = (date: Date) =>
    date.toLocaleDateString("pt-BR", { day: "numeric", month: "short" });
  // componente
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      {successMenu ? (
        <SuccessPage
          property={property}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
        />
      ) :  (
        <>
      <div className="flex items-center gap-4 mb-8">
        <Link
          href={`/property/${property.id}`}
          className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center"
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
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </Link>
        <h1 className="text-3xl font-semibold">Confirmar e pagar</h1>
      </div>
      <form
        onSubmit={handlePayment}
        className="flex items-center justify-between border-b pb-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="border rounded-xl p-6">
            <h2 className="font-semibold text-lg mb-1">
              1. Adicione uma forma de pagamento
            </h2>
            <p className="text-sm text-neutral-600 mb-4">
              Formas de pagamento disponíveis para <strong>BRL</strong>.{" "}
              <span className="underline cursor-pointer">Alterar moeda</span>
            </p>

            <div className="space-y-3">
              <label className="flex items-center justify-between border-b pb-3 cursor-pointer">
                <div>
                  <p className="font-medium">Pix</p>
                  <p className="text-sm text-neutral-500">
                    Parcelamento não disponível
                  </p>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "pix"}
                  onChange={() => setPaymentMethod("pix")}
                />
              </label>

              <label className="flex items-center justify-between pb-3 cursor-pointer">
                <div>
                  <p className="font-medium">Cartão de crédito</p>
                  <p className="text-sm text-neutral-500">
                    ou em 12x de R$ {(juros / 12).toFixed(2)}
                  </p>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
              </label>
            </div>

            {paymentMethod === "card" && (
              <>
                <div className="border rounded-lg mt-4">
                  <input
                    type="text"
                    placeholder="Número do cartão"
                    className="w-full p-3 border-b outline-none"
                  />

                  <div className="grid grid-cols-2">
                    <input
                      type="text"
                      placeholder="Validade"
                      className="p-3 border-r outline-none"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="p-3 outline-none"
                    />
                  </div>
                </div>
                <span>*Preencha com qualquer dado</span>
              </>
            )}

            <h3 className="font-semibold mt-6 mb-1">Informações fiscais</h3>
            <p className="text-sm text-neutral-600 mb-4">
              Digite suas informações exatamente como aparecem em seu documento
              de identificação.
            </p>

            <div className="border rounded-lg divide-y">
              <input
                type="text"
                value={completeName}
                onChange={(e) => setCompleteName(e.target.value)}
                placeholder="Nome legal completo"
                className="w-full p-3 outline-none"
              />
              <input
                type="text"
                value={CPF}
                onChange={(e) => setCPF(e.target.value)}
                placeholder="Digite seu CPF"
                className="w-full p-3 outline-none"
              />

              <DatePicker
                className="w-full p-3 outline-none"
                selected={birthday}
                onChange={(date: Date | null) => setBirthday(date)}
                dateFormat="dd/MM/yyyy"
                placeholderText="Data de nascimento"
                maxDate={TodayInBrasilia()}
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
                yearDropdownItemNumber={115}
              />
            </div>
            <span className="w-full text-sm">*Preencha com qualquer dado</span>
            {error && (
              <span className="block w-full text-center mt-3 text-sm text-red-500">
                {error}
              </span>
            )}
            <button
              type="submit"
              disabled={loading}
              className={`w-full rounded-lg py-3 mt-6 font-medium text-white transition-colors cursor-pointer ${
                loading
                  ? "bg-neutral-400 cursor-not-allowed"
                  : "bg-black hover:bg-neutral-800"
              }`}
            >
              {loading ? "Aguarde..." : "Próximo"}
            </button>
          </div>

          <div className="border rounded-xl p-6 h-fit">
            <div className="flex gap-4">
              <Image
                width={90}
                height={90}
                src={property.images[0]}
                alt="/placeholder.jpg"
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-semibold">{property.type}</h3>
                <p className="text-sm text-neutral-600">{property.location}</p>
              </div>
            </div>

            <div className="border-t mt-4 pt-4">
              <p className="font-semibold">Datas</p>
              <div className="flex justify-between items-center">
                <p className="text-sm text-neutral-600">
                  {formatDate(checkIn)} - {formatDate(checkOut)}
                </p>
                <button
                  type="button"
                  onClick={() => setDatePickerMenu(!datePickerMenu)}
                  className="text-sm underline cursor-pointer"
                >
                  Alterar
                </button>
              </div>
            </div>
            <button onClick={() => setSuccessMenu(true)}>oi</button>
            <div className="border-t mt-4 pt-4">
              <p className="font-semibold">Hóspedes</p>
              <div className="flex justify-between items-center">
                <p className="text-sm text-neutral-600">{guests} adulto(s)</p>
                <button
                  type="button"
                  className="text-sm underline cursor-pointer"
                  onClick={() => setGuestsMenu(!guestsMenu)}
                >
                  Alterar
                </button>
              </div>
            </div>

            <div className="border-t mt-4 pt-4">
              <p className="font-semibold mb-2">Informações de preço</p>
              <div className="flex justify-between text-sm">
                <p>
                  {nights} noite{nights > 1 ? "s" : ""} x R${" "}
                  {paymentMethod === "pix"
                    ? price.toFixed(2)
                    : jurosNoite.toFixed(2)}
                </p>
                <p>
                  R${" "}
                  {paymentMethod === "pix"
                    ? total.toFixed(2)
                    : juros.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="border-t mt-4 pt-4 flex justify-between font-semibold">
              <p>Total BRL</p>
              <p>
                R${" "}
                {paymentMethod === "pix" ? total.toFixed(2) : juros.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </form>
      {datePickerMenu && (
        <div className="absolute inset-0 flex items-start justify-center sm:top-10 sm:items-center sm:bottom-10">
          <div className="w-full max-w-lg px-4 py-18 bg-white sm:shadow-xl sm:rounded-4xl">
            <span className="block text-stone-700 text-3xl py-3">
              Alterar datas
            </span>
            <DatePickerPage
              propertyId={property.id}
              checkIn={checkIn}
              checkOut={checkOut}
            />
            <button
              className="bg-linear-to-r from-red-500 via-rose-500 to-pink-600 text-white font-semibold py-3 px-6 
rounded-xl w-full mt-3"
              onClick={() => setDatePickerMenu(false)}
            >
              Adicionar
            </button>
          </div>
        </div>
      )}
      {guestsMenu && (
        <div className="absolute inset-0 flex items-start justify-center sm:top-10 sm:items-center sm:bottom-10">
          <div className="w-full max-w-lg px-4 py-18 bg-white sm:shadow-xl sm:rounded-4xl">
            <span className="block text-stone-700 text-3xl py-3">
              Adicionar hóspedes
            </span>

            <input
              type="text"
              placeholder="Número de hóspedes"
              value={guests}
              min="1"
              max={property.max_guests}
              step="1"
              readOnly
              onChange={(e) => setGuests(Number(e.target.value))}
              className="border-2 mt-4 block w-full rounded-xl py-4 px-5 border-neutral-300 text-md text-neutral-700 hover:border-neutral-400 focus:border-neutral-400 focus:outline-none"
            />
            <div className="flex justify-center gap-8">
              <button
                type="button"
                onClick={() =>
                  setGuests(Math.min(property.max_guests, guests + 1))
                }
                className="border-2 mt-4 block w-full rounded-xl py- px-5 border-neutral-300 text-md text-neutral-500 hover:border-neutral-400 focus:border-neutral-400 focus:outline-none text-5xl"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="border-2 mt-4 
block w-full rounded-xl py- px-5 border-neutral-300 text-md text-neutral-500 hover:border-neutral-400 
focus:border-neutral-400 focus:outline-none text-5xl"
              >
                -
              </button>
            </div>
            <button
              type="submit"
              className="bg-linear-to-r from-red-500 via-rose-500 to-pink-600 text-white font-semibold py-3 px-6 rounded-xl w-full mt-3"
              onClick={() => setGuestsMenu(false)}
            >
              Adicionar
            </button>
          </div>
        </div>
      )}
      </>
      )}
    </div>
  );
}
