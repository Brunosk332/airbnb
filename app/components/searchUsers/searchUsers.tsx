"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getUserProfile } from "@/lib/apiUsers";

type UserData = {
  id: number;
  name: string;
  description: string;
  avatar_url: string | null;
  is_host: boolean;
};

export default function SearchUsers() {
  const [name, setName] = useState("");
  const [users, setUsers] = useState<UserData[]>([]);
  const [searchedQuery, setSearchedQuery] = useState("");
  const nameFormatted = name.trim();
  const loading = Boolean(nameFormatted) && searchedQuery !== nameFormatted;
  const [error, setError] = useState("");

  useEffect(() => {
    if (!nameFormatted) {
      return;
    }
    let cancelled = false;
    // espera parar de digitar por 1 segundo
    const timer = setTimeout(async () => {
      const res = await getUserProfile(nameFormatted);
      if (cancelled) {
        return;
      }
      setSearchedQuery(nameFormatted);
      if (!res.success) {
        setError(res.data.message);
        return;
      }
      setError("");
      setUsers(res.data);
    }, 1000);
    return () => {
      cancelled = true
      clearTimeout(timer);
    };
  }, [nameFormatted]);

  return (
    <div className="relative w-full max-w-sm">
      <input
        value={name}
        onChange={(e) => {
          const next = e.target.value;
          setName(next);
          if (!next.trim()) {
            setUsers([]);
            setError("");
          }
        }}
        placeholder="Pesquisar"
        className="w-full rounded-lg bg-gray-100 px-4 py-2 outline-none border border-neutral-400"
      />

      {name && (
        <div className="absolute z-50 mt-2 max-h-96 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white py-2 shadow-lg">
          {loading ? (
            <p className="px-4 py-2 text-gray-500">Carregando...</p>
          ) : error ? (
            <p className="px-4 py-2 text-red-600">{error}</p>
          ) : users.length === 0 && loading === false ? (
            <p className="px-4 py-2 text-gray-500">Nenhum usuário encontrado</p>
          ) : (
            users.map((user) => (
              <Link
                key={user.id}
                href={`/users/${user.id}`}
                onClick={() => setName("")}
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100"
              >
                {user.avatar_url ? (
                  <Image
                    src={user.avatar_url}
                    width={44}
                    height={44}
                    alt=""
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-200 font-bold text-gray-500">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate font-semibold text-gray-900">
                    {user.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {user.is_host ? "Anfitrião" : "Hóspede"}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
