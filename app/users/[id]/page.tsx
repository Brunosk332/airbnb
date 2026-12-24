"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getUserById } from "@/lib/apiUsers";
import User, { type User as UserType} from "./users";

export default function UserPage() {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<UserType | null>(null)
  const [error, setError] = useState("")
  useEffect(() => {
    async function getUser() {
    const res = await getUserById(id)
    if (!res.success){
      setError(res.data.error)
      return
    }
    setUser(res.data)
  }
  getUser();
  }, [id]);


  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
  if (!user) return <p className="p-10 text-center text-gray-500">Carregando...</p>;

  return <User user={user} />;
}