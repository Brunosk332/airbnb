"use client";
import { DeactivateProperty } from "@/lib/apiDelete";
import { useRef, useState } from "react";
import DeactivateSuccess from "./successDeactivate";
// type
type Props = {
    propertyId: number;
    closeMenu: () => void;
}
// caixa de confirmação para desativar uma propriedade
export default function DeactivatePropertyMenu({propertyId, closeMenu}: Props) {
  const [successMenu, setSuccessMenu] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const deactivatingRef = useRef(false);

  // chama a API para desativar a propriedade
  async function DeactivateHandler() {
    // ref para evitar que o handler corra duas vezes
    if (deactivatingRef.current) return;
    deactivatingRef.current = true;
    setLoading(true);
    setError("");
    try {
      // envia o id para a API
      const res = await DeactivateProperty(propertyId);
      // verifica se retornou sucesso
      if (!res.success) {
        setError(res.message);
        return;
      }
      setSuccessMenu(true);
    } catch {
      setError("Erro ao desativar propriedade, tente novamente mais tarde");
    } finally {
      deactivatingRef.current = false;
      setLoading(false);
    }
  }
  // JSX
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="deactivate-property-title"
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-neutral-900 shadow-xl"
      >
        {successMenu && <DeactivateSuccess />}
        <h1 id="deactivate-property-title" className="text-2xl font-bold">
          Desativar propriedade?
        </h1>
        <p className="mt-2 text-neutral-500">
          Tem certeza que deseja desativar esta propriedade? Ela não irá aparecer para novas reservas.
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
            onClick={DeactivateHandler}
            disabled={loading}
            className="w-full cursor-pointer rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
          >
            {loading ? "Desativando..." : "Confirmar"}
          </button>
        </div>
      </div>
    </div>
  );
}
