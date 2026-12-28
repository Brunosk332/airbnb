import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { DatabaseError } from "pg";
import { TomorrowInBrasiliaFormatted } from "@/lib/dates";
// API
export async function POST(request: Request) {
  try {
    // verifica se o usuario  está logado
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Precisa estar logado em uma conta" },
        { status: 401 },
      );
    }
    // pega os dados do corpo da requisição
    const { property_id, check_in, check_out, paymentMethod, guests } =
      await request.json().catch(() => null);

    //transforma a const guest  em um numero
    const guestsNumber = Number(guests);
    // verifica se os campos obrigatórios não estão vazios

    if (!property_id || !check_in || !check_out || !paymentMethod || !guests) {
      return NextResponse.json(
        { error: "Campos obrigatórios não preenchidos" },
        { status: 400 },
      );
    }

    // esta api não tem pagamento implementado então não é necessário preencher os dados de pix ou cartao com algo real

    // verifica se a propriedade existe no banco de dados puxando o id do host, preço por noite, máximo de hóspedes e status
    const verifyProperty = await pool.query(
      "SELECT host_id, price_per_night, max_guests, status FROM airbnb.properties WHERE id = $1",
      [property_id],
    );
    if (verifyProperty.rows.length === 0) {
      return NextResponse.json(
        { error: "Propriedade não encontrada" },
        { status: 404 },
      );
    }

    // garante que propriedades inativas/pausadas não possam ser reservadas
    if (verifyProperty.rows[0].status !== "active") {
      return NextResponse.json(
        { error: "Este anúncio está pausado e não aceita reservas" },
        { status: 403 },
      );
    }

    // garante que o host da propriedade não possa reservar sua propriedade
    if (verifyProperty.rows[0].host_id === user.user_id) {
      return NextResponse.json(
        { error: "Você não pode reservar esta propriedade" },
        { status: 403 },
      );
    }
    // verifica se o número de hóspedes é um número inteiro entre 1 e max_guests
    if (
      !Number.isInteger(guestsNumber) ||
      guestsNumber < 1 ||
      guestsNumber > verifyProperty.rows[0].max_guests
    ) {
      return NextResponse.json(
        { error: "Número de hóspedes inválido" },
        { status: 400 },
      );
    }
    // cria uma regex para validar se a data esta no formato certo
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(check_in) || !dateRegex.test(check_out)) {
      return NextResponse.json(
        { error: "Data está no formato errado" },
        { status: 400 },
      );
    }

    //função de validar data, verifica se a data não está fora do padrão, ex: 2026-02-31
    function isValidDate(dateString: string) {
      const [year, month, day] = dateString.split("-").map(Number);

      //transforma o timestamp em um objeto date em UTC
      const date = new Date(Date.UTC(year, month - 1, day));
      // verifica se a data gerada a partir do timestamp é igual a data passada pelo usuário, bloqueia datas que não existem
      return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
      );
    }
    // chama a função de validar data no checkin e checkout
    if (!isValidDate(check_in) || !isValidDate(check_out)) {
      return NextResponse.json({ error: "Data inválida" }, { status: 400 });
    }
    // transforma a data em um objeto date em UTC-3 formato timestamp
    // se checkin for maior ou igual a checkout retorna erro
    if (check_in >= check_out) {
      return NextResponse.json(
        { error: "Data de check-out deve ser depois do check-in" },
        { status: 400 },
      );
    }
    // cria uma const com a data do dia seguinte para garantiur que o usuario tenha reservado com pelo menos 1 dia de antecedência
    const NextDay = TomorrowInBrasiliaFormatted();
    if (check_in < NextDay) {
      return NextResponse.json(
        { error: "Você precisa reservar com pelo menos 1 dia de antecedência" },
        { status: 400 },
      );
    }

    // verifica o preço por noite da propriedade no banco de dados
    const pricePerNight = Number(verifyProperty.rows[0].price_per_night);
    // converte a data para dias
    const checkInDate = new Date(check_in);
    const checkOutDate = new Date(check_out);
    const nights =
      (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24);
    let total_price = 0;
    // calcula o total do preço com taxa do cartao e do pix, se não for pix ou card retorna erro
    if (paymentMethod === "pix") {
      total_price = Math.round(pricePerNight * nights);
    } else if (paymentMethod === "card") {
      total_price = Math.round(pricePerNight * nights * 1.108);
    } else {
      return NextResponse.json(
        { error: "Método de pagamento inválido" },
        { status: 400 },
      );
    }
    // verifica se o preço não é negativo
    if (!Number.isFinite(total_price) || total_price < 0) {
      return NextResponse.json({ error: "Preço inválido" }, { status: 400 });
    }

    // verifica se a propriedade está disponível para reservar no dia informado
    const verifyIfBookingExists = await pool.query(
      "SELECT id FROM airbnb.bookings WHERE property_id = $1 AND  status = 'confirmed' AND check_in < $3 AND check_out > $2",
      [property_id, check_in, check_out],
    );
    if (verifyIfBookingExists.rows.length > 0) {
      return NextResponse.json(
        { error: "Já existe uma reserva para esta data" },
        { status: 409 },
      );
    }
    //  Insert do booking
    const CreateBooking = await pool.query(
      "INSERT INTO airbnb.bookings (property_id, check_in, check_out, total_price, guests, guest_id, payment_method, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *",
      [
        property_id,
        check_in,
        check_out,
        total_price,
        guestsNumber,
        user.user_id,
        paymentMethod,
        "confirmed", 
      ],
    );

    return NextResponse.json(CreateBooking.rows[0], { status: 201 });
  } catch (error) {
    if (error instanceof DatabaseError && error.code === "23P01") {
      return NextResponse.json(
        { error: "Já existe uma reserva para esta data" },
        { status: 409 },
      );
    }
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao reservar acomodação" },
      { status: 500 },
    );
  }
}
