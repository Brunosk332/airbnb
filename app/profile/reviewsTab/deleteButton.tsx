import { useState } from "react";
import DeleteReviewMenu from "./deleteMenu";
// botão para deletar um comentário
export default function DeleteButton({reviewId}: {reviewId: number}) {
  const [deleteMenu, setDeleteMenu] = useState<number | null>();
  return (
    <div>
      {deleteMenu && ( // abre o menu de delete
        <div>
         <DeleteReviewMenu reviewId={deleteMenu} closeMenu={() => setDeleteMenu(null)} /> 
        </div>
      )}
    <button
      onClick={() => setDeleteMenu(reviewId)}
      className="bg-neutral-700 text-white rounded-lg px-5 py-3 mt-auto font-semibold hover:bg-neutral-600 
ransition-colors"
    >
      Deletar
    </button>
    </div>
  );
}
