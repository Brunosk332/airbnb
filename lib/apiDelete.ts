const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

// função para desativar uma propriedade do usuário
export async function DeactivateProperty(propertyId: number) {
  try {
    // chama a API enviando o id da propriedade
    const res = await fetch(`${API_URL}/properties/deactivate`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ propertyId }),
    });
    const data = await res.json().catch(() => ({}));
    // verifica se a API retornou sucesso
    if (!res.ok) {
      return {
        success: false,
        message: data.error ?? "Erro ao desativar propriedade",
      };
    }
    // retorna sucesso
    return { success: true };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
// função para reativar uma propriedade desativada
export async function ReactivateProperty(propertyId: number) {
  try {
    // chama a API enviando o id da propriedade
    const res = await fetch(`${API_URL}/properties/activate`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ propertyId }),
    });
    const data = await res.json().catch(() => ({}));
    // verifica se a API retornou sucesso
    if (!res.ok) {
      return {
        success: false,
        message: data.error ?? "Erro ao reativar propriedade",
      };
    }
    // retorna sucesso
    return { success: true };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
// função para deletar uma avaliação do usuário
export async function DeleteReview(reviewId: number) {
  try {
    // chama a API enviando o id da avaliação
    const res = await fetch(`${API_URL}/delete/comment`, {
      method: "DELETE",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(reviewId),
    });
    const data = await res.json().catch(() => ({}));
    // verifica se a API retornou sucesso
    if (!res.ok) {
      return {
        succcess: false,
        message: data.error ?? "Erro ao deletar Avaliação",
      };
    }
    // retorna sucesso
    return { success: true };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
// função para cancelar uma reserva do usuário
export async function CancelBooking(bookingId: number) {
  try {
    // chama a API e envia o id da reserva
    const res = await fetch(`${API_URL}/delete/booking`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(bookingId),
    });
    const data = await res.json().catch(() => ({}));
    // verifica se a API retornou sucesso
    if (!res.ok) {
      return {
        success: false,
        message: data.error ?? "Erro ao cancelar reserva",
      };
    }
    // retorna sucesso
    return { success: true };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
