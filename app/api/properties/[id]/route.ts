import pool from "../../../../lib/db";
import { NextResponse } from "next/server";
// devolve a propriedade de acordo com o id dela
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  // recebe o id da propriedade
  const { id } = await params;

  // verifica se o id da propriedade é número
  const propertyId = Number(id);
  if (!Number.isInteger(propertyId) || propertyId < 1) {
    return NextResponse.json(
      { error: "id de propriedade inválido" },
      { status: 400 },
    );
  }

  try {
    // seleciona a propriedade e as imagens
    const propertyResult = await pool.query(
      `SELECT p.id, p.type, p.location, p.price_per_night, p.allows_pets, p.max_guests, p.bedrooms, p.bathrooms, p.has_wifi, p.has_parking, p.description, p.beds, p.status, u.name, u.avatar_url, (SELECT json_agg(json_build_object('url', i.url, 'category', i.category) ORDER BY CASE i.category WHEN 'cover' THEN 0 ELSE 1 END) FROM airbnb.images i WHERE i.property_id = p.id) AS images FROM airbnb.properties p JOIN airbnb.users u ON u.id = p.host_id WHERE p.id = $1`,
      [propertyId],
    );

    // se a propriedade não existir retorna erro
    if (propertyResult.rows.length === 0) {
      return NextResponse.json(
        { error: "Propriedade não encontrada" },
        { status: 404 },
      );
    }
    // devolve os dados da propriedade
    const property = {
      ...propertyResult.rows[0],
    };

    // retorna os dados da propriedade
    return NextResponse.json(property);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar propriedade" },
      { status: 500 },
    );
  }
}
