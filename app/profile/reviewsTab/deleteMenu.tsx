"use client";
import { DeleteReview } from "@/lib/apiDelete";
import DeleteReviewSuccess from "./successMenu";
import { useRef, useState } from "react";

// types
type Props = {
  closeMenu: () => void;
  reviewId: number;
};

// caixa de confirmação para deletar uma avaliação
export default function DeleteReviewMenu({ closeMenu, reviewId }: Props) {
    // hooks
  const [error, setError] = useState("");
  const [successMenu, setSuccessMenu] = useState(false);
  const [loading, setLoading] = useState(false);
  const deletingRef = useRef(false);
   // handler
  async function DeleteHandler() {
    // verifica o Ref para prevenir que o handler não rode duas vezes
    if (deletingRef.current) {
      return;
    }
    deletingRef.current = true;
    try {
        // envia o id para a API
      const res = await DeleteReview(reviewId);
      // verifica se a API retornou sucesso
      if (!res.success) {
        setError(res.message);
        return;
      }
      setSuccessMenu(true);
    } catch {
      setError("Erro ao deletar avaliação, tente novamente");
    } finally {
      deletingRef.current = false;
      setLoading(false);
    }
  }
  //  JSX
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-review-title"
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-neutral-900 shadow-xl"
      >
        {successMenu && <DeleteReviewSuccess />}
        <h1 id="delete-review-title" className="text-2xl font-bold">
          Deletar avaliação?
        </h1>
        <p className="mt-2 text-neutral-500">
          Tem certeza que deseja deletar esta avaliação? Você não poderá
          desfazer esta ação.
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
            onClick={DeleteHandler}
            disabled={loading}
            className="w-full cursor-pointer rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
          >
            {loading ? "Deletando..." : "Deletar"}
          </button>
        </div>
      </div>
    </div>
  );
}
