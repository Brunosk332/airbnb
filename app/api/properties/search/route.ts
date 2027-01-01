import pool from "@/lib/db";
import { NextResponse } from "next/server";

// API para buscar propriedades com filtros opcionais
export async function GET(request: Request) {
  try {
    // pega os filtros da URL
    const { searchParams } = new URL(request.url);
    const location = searchParams.get("location")?.trim() ?? "";
    const checkIn = searchParams.get("checkIn")?.trim() ?? "";
    const checkOut = searchParams.get("checkOut")?.trim() ?? "";
    const guests = searchParams.get("guests")?.trim() ?? "";

    // verifica o tamanho da localização
    if (location.length > 70) {
      return NextResponse.json(
        { error: "Localização muito longa" },
        { status: 400 },
      );
    }

    // verifica se o usuário preencheu as duas datas, se preencher uma precisa preencher as duas
    if ((checkIn && !checkOut) || (checkOut && !checkIn)) {
      return NextResponse.json(
        { error: "Por favor preencha todas as datas" },
        { status: 400 },
      );
    }

    // valida o formato e a ordem das datas yyyy mm dd 
    if (checkIn && checkOut) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (
        !dateRegex.test(checkIn) ||
        !dateRegex.test(checkOut) ||
        checkIn >= checkOut
      ) {
        return NextResponse.json({ error: "Datas inválidas" }, { status: 400 });
      }
    }

    // valida o número de hóspedes 
    let guestsNumber: number | null = null;
    if (guests !== "") {
      guestsNumber = Number(guests);
      if (
        !Number.isInteger(guestsNumber) ||
        guestsNumber < 1 ||
        guestsNumber > 50
      ) {
        return NextResponse.json(
          { error: "Número de hóspedes inválido" },
          { status: 400 },
        );
      }
    }

    // escapa caracteres especiais do ILIKE
    const escapedLocation = location.replace(/[\\%_]/g, "\\$&");
    const locationParam = location ? `%${escapedLocation}%` : null;

    // busca propriedades com os filtros que o usuário escolheu
    const properties = await pool.query(
      `SELECT
     p.id,
     p.type,
     p.location,
     p.price_per_night,
     i.url,
     COALESCE(AVG(r.rating), 0) AS rating,
     COUNT(r.id) AS total_reviews
   FROM airbnb.properties p
   JOIN airbnb.images i
     ON i.property_id = p.id AND i.category = 'cover'
   LEFT JOIN airbnb.reviews r
     ON r.property_id = p.id
   WHERE p.status = 'active'
     AND ($1::text IS NULL OR p.location ILIKE $1)
     AND ($2::int  IS NULL OR p.max_guests >= $2)
     AND (
       $3::date IS NULL OR $4::date IS NULL
       OR NOT EXISTS (
         SELECT 1
         FROM airbnb.bookings b
         WHERE b.property_id = p.id
           AND b.status = 'confirmed'
           AND b.check_in < $4::date
           AND b.check_out > $3::date
       )
     )
   GROUP BY p.id, i.url`,
      [locationParam || null, guestsNumber || null, checkIn || null, checkOut || null],
    );
    // retorna as propriedades encontradas
    return NextResponse.json(properties.rows, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao procurar acomodação" },
      { status: 500 },
    );
  }
}
