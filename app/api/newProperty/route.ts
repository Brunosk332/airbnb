import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { resizeSharpImage } from "@/lib/resizeImagesServer";
import { getSessionUserData } from "@/lib/auth";
import sharp from "sharp";

type RequiredImage = "cover" | "bedroom" | "bathroom" | "exterior";
type OptionalImage = "kitchen" | "living_room";

type ValidImages = Record<RequiredImage, File> &
  Partial<Record<OptionalImage, File>>;

export async function POST(request: NextRequest) {
  try {
    // busca a sessão do usuário e seus dados
    const userData = await getSessionUserData();
    // verifica se a sessão é válida
    if (!userData) {
      return NextResponse.json(
        { error: "Você precisa estar logado em uma conta" },
        { status: 401 },
      );
    }
    // verifica se o usuário é host
    if (!userData.is_host) {
      return NextResponse.json(
        { error: "Você deve ser um host para publicar propriedades" },
        { status: 403 },
      );
    }
    // Form Data, recebe tudo que o usuário enviou //
    const formData = await request.formData();
    const type = formData.get("propertyType") as string;
    const location = formData.get("location") as string;
    const pricePerNight = Number(formData.get("pricePerNight"));
    const maxGuests = Number(formData.get("maxGuests"));
    const bedrooms = Number(formData.get("bedrooms"));
    const bathrooms = Number(formData.get("bathrooms"));
    const allowsPets = formData.get("allowsPets") === "true";
    const hasWifi = formData.get("hasWifi") === "true";
    const hasParking = formData.get("hasParking") === "true";
    const description = formData.get("description") as string;
    // Imagens //
    const coverImage = formData.get("CoverImage") as File | null;
    const bedroomImage = formData.get("BedroomImage") as File | null;
    const bathroomImage = formData.get("BathroomImage") as File | null;
    const kitchenImage = formData.get("KitchenImage") as File | null;
    const livingRoomImage = formData.get("LivingRoomImage") as File | null;
    const exteriorImage = formData.get("ExteriorImage") as File | null;
    // const para definir as imagens que não são obrigatórias
    const OPTIONAL = new Set<string>(["kitchen", "living_room"]);
    if (
      !type?.trim() ||
      !location?.trim() ||
      !pricePerNight ||
      pricePerNight <= 0 ||
      !Number.isInteger(maxGuests) ||
      maxGuests <= 0 ||
      !Number.isInteger(bedrooms) ||
      bedrooms <= 0 ||
      !Number.isInteger(bathrooms) ||
      bathrooms <= 0 ||
      !description?.trim() ||
      !coverImage ||
      !bedroomImage ||
      !bathroomImage ||
      !exteriorImage
    ) {
      return NextResponse.json(
        {
          error: "Preencha todos os campos obrigatórios",
        },
        { status: 400 },
      );
    }
    // valida se as imagens são File e não são null
    function validateImages(
      images: Record<RequiredImage | OptionalImage, unknown>,
    ): ValidImages | null {
      const validImages: Record<string, File> = {};

      for (const [category, file] of Object.entries(images)) {
        // só as opcionais podem ser null
        if (file === null && OPTIONAL.has(category)) continue;
        // se uma imagem for não for file retorna null
        if (!(file instanceof File) || !file.type.startsWith("image/")) {
          return null;
        }

        validImages[category] = file;
      }

      return validImages as ValidImages;
    }
    // chama a função de validar imagens
    const images = validateImages({
      cover: coverImage,
      bedroom: bedroomImage,
      bathroom: bathroomImage,
      kitchen: kitchenImage,
      living_room: livingRoomImage,
      exterior: exteriorImage,
    });
    // verifica se a funcão retornou algo
    if (!images) {
      return NextResponse.json(
        { error: "Você deve enviar todas as imagens obrigatórias" },
        { status: 400 },
      );
    }
    // confere se cada arquivo é mesmo uma imagem com o sharp
    for (const file of Object.values(images)) {
      try {
        await sharp(Buffer.from(await file.arrayBuffer())).metadata();
      } catch {
        return NextResponse.json({ error: "Imagem inválida" }, { status: 400 });
      }
    }
    // redesenha as imagens com sharp  e depois faz upload para o cloudinary
    async function uploadImages(images: Record<string, File | null>) {
      const uploaded: Record<string, string> = {};
      for (const [category, file] of Object.entries(images)) {
        if (!file) continue;
        const resized = await resizeSharpImage(file);
        uploaded[category] = await uploadToCloudinary(resized);
      }
      return uploaded;
    }
    // Url das imagens do cloudinary //
    const imageUrl = await uploadImages(images);
    // cria uma conexão do banco com o cliente
    const client = await pool.connect();
    try {
      // começa uma mudança "temporária", onde tudo é apagado caso ocorra um erro
      await client.query("BEGIN");
      // insere a propriedade no banco de dados
      const newProperty = await client.query(
        `INSERT INTO airbnb.properties (host_id,type, location, price_per_night, max_guests, bedrooms, bathrooms, allows_pets, has_wifi, has_parking, description)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING id`,
        [
          userData.user_id,
          type,
          location,
          pricePerNight,
          maxGuests,
          bedrooms,
          bathrooms,
          allowsPets,
          hasWifi,
          hasParking,
          description,
        ],
      );
      // id da propriedade
      const propertyId = newProperty.rows[0].id;
      // insere as imagens no banco de dados
      for (const [category, url] of Object.entries(imageUrl)) {
        await client.query(
          `INSERT into airbnb.images (property_id, url, category) VALUES ($1, $2, $3)`,
          [propertyId, url, category],
        );
      }
      // se tudo der certo, confirma as mudanças
      await client.query("COMMIT");
    } catch (error) {
      // caso de erro volte para como era antes, apaga a mudança temporária
      await client.query("ROLLBACK");
      throw error;
    } finally {
      // solta a conexão com o cliente
      client.release();
    }
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        error: "Ocorreu um erro ao salvar a propriedade",
      },
      {
        status: 500,
      },
    );
  }
}
