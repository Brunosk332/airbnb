"use client";
import CommentBody from "./commentBody";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getReviews } from "@/lib/apiReviews";
import ReviewsBody from "./reviewsBody";
import DeleteButton from "@/app/profile/reviewsTab/deleteButton";
// page
export default function ReviewPage() {
  //hooks
  const [loading, setLoading] = useState(true);
  const [reviewStatus, setReviewStatus] = useState("");
  const [commentMenu, setCommentMenu] = useState<true | false>(false);
  const [existingReview, setExistingReview] = useState<
    { id: number; stars: number; comment: string } | undefined
  >();
  const property = useParams<{ id: string }>();
  const propertyId = property.id;
  // verifica se o usuário pode comentar
  useEffect(() => {
    async function commentAvailability() {
      setLoading(true);
      const { status, data } = await getReviews(Number(propertyId));
      // permite o usuario comentar
      if (status === 201) {
        setReviewStatus("comment");
        setLoading(false);
        // permite o usuario editar seu comentario
      } else if (status === 200) {
        setExistingReview({
          id: Number(data?.review.id),
          stars: Number(data?.review.rating),
          comment: data.review.comment,
        });
        setReviewStatus("edit");
        setLoading(false);
        // nao permite o usuario editar nem comentar
      } else if (status === 403) {
        setReviewStatus("unavailable");
        setLoading(false);
        // erro no servidor/banco de dados
      } else {
        setReviewStatus("error");
        setLoading(false);
      }
    }
    commentAvailability();
  }, [propertyId]);
  // se estiver carregando
  if (loading) return <div>Carregando...</div>;
  // se não puder comentar exibe somente avaliações
  if (reviewStatus === "unavailable" || reviewStatus === "error")
    return (
      <div className="mt-6">
        <ReviewsBody />
      </div>
    );
  // se o usuário tiver permissão para comentar
  if (reviewStatus === "comment")
    return (
      <div className="mt-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="cursor-pointer rounded-lg bg-green-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-green-700"
            onClick={() => setCommentMenu(!commentMenu)}
          >
            {commentMenu ? "Fechar" : "Comentar"}
          </button>
        </div>
        {commentMenu && (
          <div className="mt-4">
            <CommentBody existingReview={existingReview} />
          </div>
        )}
        <ReviewsBody />
      </div>
    );
  // se o usuário tiver permissão para editar o comentário
  if (reviewStatus === "edit")
    return (
      <div className="mt-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="cursor-pointer rounded-lg bg-green-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-green-700"
            onClick={() => setCommentMenu(!commentMenu)}
          >
            {commentMenu ? "Fechar" : "Editar comentário"}
          </button>
          {existingReview && <DeleteButton reviewId={existingReview.id} />}
        </div>
        {commentMenu && (
          <div className="mt-4">
            <CommentBody existingReview={existingReview} />
          </div>
        )}
        <ReviewsBody />
      </div>
    );
}
