import Grid from "@/app/components/home-list/grid";
import { getPropertiesByUser } from "@/lib/apiUsers";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function PropertiesGrid() {
  const { id } = useParams<{ id: string }>();
  const [properties, setProperties] = useState<
    React.ComponentProps<typeof Grid>["properties"]
  >([]);
  const [error, setError] = useState("");
  useEffect(() => {
    async function getProperties() {
      setError("");
      const res = await getPropertiesByUser(id);
      if (!res.success) {
        setError("Erro ao buscar as propriedades do usuário");
        return;
      }
      setProperties(res.data);
    }
    getProperties();
  }, [id]);
  if (error) {
    return (
      <div className="my-6 flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center">
        <p className="text-sm font-semibold text-red-700">{error}</p>
        <p className="mt-1 text-xs text-red-600/80">
          Verifique sua conexão ou tente recarregar a página.
        </p>
      </div>
    );
  }
  return (
    <div>
      <Grid properties={properties} className="grid-cols-2 lg:grid-cols-3" />
    </div>
  );
}
