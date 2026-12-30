"use client";
import Image from "next/image";
import PropertiesGrid from "./properties";
import { useEffect, useState } from "react";
import { getUserById } from "@/lib/apiUsers";
// types
export type User = {
  id: number;
  name: string;
  description: string | null;
  avatar_url: string | null;
  is_host: boolean;
};
// componente users
export default function User({ id }: { id: string }) {
  // hooks
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "?";
  // useEffect para procurar o usuário, roda toda vez que o id muda
  useEffect(() => {
    async function getUser() {
      try {
        // procura pelo usuário
        const res = await getUserById(id);
        // se der erro ao buscar o usuário
        if (!res.success) {
          setError(res.message);
          return;
        }
        // define o usuário com o usuário que foi retornado da API
        setUser(res.data);
      } catch {
        setError("Erro ao buscar usuário, tente novamente");
      }
    }
    getUser();
  }, [id]);
  // descrição grande vai para baixo do cartão
  const longDescription =
    (user?.description?.length ?? 0) > 300 ||
    (user?.description?.split("\n").length ?? 0) > 6;
  // se houver erro
  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
  // se o usuário for null
  if (!user)
    return <p className="p-10 text-center text-gray-500">Carregando...</p>;

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10">
      <h2 className="mb-6 text-2xl font-semibold">Sobre {user.name}</h2>

      <div
        className={
          longDescription
            ? "flex flex-col gap-8"
            : "grid gap-8 md:grid-cols-[1fr_460px]"
        }
      >
        {/* Cartão do usuário */}
        <div
          className={`flex flex-col items-center rounded-3xl border p-8 text-center ${
            longDescription ? "w-full" : "self-start"
          }`}
        >
          {user.avatar_url ? (
            <Image
              src={user.avatar_url}
              alt={`Foto de ${user.name}`}
              width={150}
              height={150}
              className="h-26 w-26 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-26 w-26 items-center justify-center rounded-full bg-green-100 text-3xl font-bold text-green-800">
              {initial}
            </div>
          )}
          <p className="mt-4 text-xl font-bold">{user.name}</p>
          <p className="text-neutral-500">
            {user.is_host ? "Anfitrião" : "Hóspede"}
          </p>
        </div>

        {/* Sobre */}
        <div className="min-w-0">
          <h3 className="mb-2 text-xl font-bold">Sobre mim</h3>
          <p className="w-full whitespace-pre-line break-all text-neutral-600">
            {user.description ||
              "Este usuário ainda não escreveu uma descrição."}
          </p>
        </div>
      </div>
      <hr className="my-8" />
      {user.is_host && <PropertiesGrid userId={id}/>}
    </main>
  );
}
