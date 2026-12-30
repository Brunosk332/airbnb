"use client";
import { ReactivateProperty } from "@/lib/apiDelete";
import { useRef, useState } from "react";
import ReactivateSuccess from "./successReactivate";
// type
type Props = {
  propertyId: number;
  closeMenu: () => void;
};

// caixa de confirmação para reativar uma propriedade
export default function ReactivatePropertyMenu({
  propertyId,
  closeMenu,
}: Props) {
  const [successMenu, setSuccessMenu] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const reactivatingRef = useRef(false);

  // chama a API para reativar a propriedade
  async function ReactivateHandler() {
    // ref para evitar o handler de correr duas vezes
    if (reactivatingRef.current) return;
    reactivatingRef.current = true;
    setLoading(true);
    setError("");
    try {
       // envia o id para a API
      const res = await ReactivateProperty(propertyId);
      // verifica se a API retornou sucesso
      if (!res.success) {
        setError(res.message);
        return;
      }
      setSuccessMenu(true);
    } catch {
      setError("Erro ao reativar propriedade, tente novamente mais tarde");
    } finally {
      reactivatingRef.current = false;
      setLoading(false);
    }
  }
   // JSX
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reactivate-property-title"
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-neutral-900 shadow-xl"
      >
        {successMenu && <ReactivateSuccess />}
        <h1 id="reactivate-property-title" className="text-2xl font-bold">
          Reativar propriedade?
        </h1>
        <p className="mt-2 text-neutral-500">
          Tem certeza que deseja reativar esta propriedade? Ela voltará a
          aparecer para novas reservas.
        </p>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={closeMenu}
            disabled={loading}
            className="w-full cursor-pointer rounded-lg border px-4 py-3 font-semibold transition hover:bg-neutral-50 disabled:opacity-60"
          >
            Voltar
          </button>
          <button
            type="button"
            onClick={ReactivateHandler}
            disabled={loading}
            className="w-full cursor-pointer rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
          >
            {loading ? "Reativando..." : "Confirmar"}
          </button>
        </div>
      </div>
    </div>
  );
}
