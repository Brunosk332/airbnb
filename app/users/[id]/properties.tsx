import Grid from "@/app/components/home-list/grid";
import { getPropertiesByUser } from "@/lib/apiUsers";
import { useEffect, useState } from "react";
//componente
export default function PropertiesGrid({userId}: {userId: string}) {
  // hooks
  const [properties, setProperties] = useState<
    React.ComponentProps<typeof Grid>["properties"]
  >([]);
  const [error, setError] = useState("");
  // useEffect para buscar as propriedades, roda novamente quando o id muda
  useEffect(() => {
    async function getProperties() {
      setError("");
      const res = await getPropertiesByUser(userId);
      if (!res.success) {
        setError("Erro ao buscar as propriedades do usuário");
        return;
      }
      setProperties(res.data);
    }
    getProperties();
  }, [userId]);
  // retorna caso houver erro
  if (error) {
    return (
      <div className="my-6 flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center">
        <p className="text-sm font-semibold text-red-700">{error}</p>
        <p className="mt-1 text-xs text-red-600/80">
          Verifique sua conexão ou tente novamente.
        </p>
      </div>
    );
  }
  // JSX
  return (
    <div>
      <Grid properties={properties} className="grid-cols-2 lg:grid-cols-3" />
    </div>
  );
}
