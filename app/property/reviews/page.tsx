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
  const [commentMenu, setCommentMenu] = useState(false);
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
      <div>
        {" "}
        <ReviewsBody />
      </div>
    );
  // se o usuário tiver permissão para comentar
  if (reviewStatus === "comment")
    return (
      <div className="grid grid-cols-2">
        <button
          className="ml-4 mt-5 bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-600"
          onClick={() => {
            if (!commentMenu) {
              setCommentMenu(true);
            } else {
              setCommentMenu(false);
            }
          }}
        >
          Comentar
        </button>
        {commentMenu && (
          <div >
            <CommentBody existingReview={existingReview} />
          </div>
        )}
        <ReviewsBody />
      </div>
    );
  // se o usuáario tiver permissão para editar o comentário
  if (reviewStatus === "edit")
    return (
      <div>
        <div className="ml-4 mt-5 flex items-center gap-3">
          <button
            className="bg-pink-600 text-white px-4 py-3 font-semibold rounded-lg hover:bg-pink-700"
            onClick={() => {
              if (!commentMenu) {
                setCommentMenu(true);
              } else {
                setCommentMenu(false);
              }
            }}
          >
            Editar comentário
          </button>
          {existingReview && <DeleteButton reviewId={existingReview.id} />}
        </div>
        {commentMenu && (
          <div>
            <CommentBody existingReview={existingReview} />
          </div>
        )}
        <ReviewsBody />
      </div>
    );
}
