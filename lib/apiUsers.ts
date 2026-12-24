const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

export async function getPropertiesByUser(userId: number) {
  try {
    // chama a API
    const res = await fetch(`${API_URL}/properties/simplified/${userId}`);
    // verifica se as propriedades vieram
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return {
        success: false,
        message: data.error ?? "erro ao buscar propriedades",
      };
    }
    // retorna as propriedades
    const data = await res.json().catch(() => ({}));
    return { success: true, data };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
export async function getUserProfile(name: string) {
  try {
    // envia o nome para a API
    const res = await fetch(`${API_URL}/users/getProfile`, {
      method: "POST",
      headers: { "Content-Type": "aapplication/json" },
      body: JSON.stringify({ name }),
    });
    const data = await res.json().catch(() => ({}));
    // verifica se a API retornou sucesso
    if (!res.ok) {
      return {
        success: false,
        message: data.error ?? "erro ao buscar usuários",
      };
    }
    // retorna os usuários
    return { success: true, data };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
export async function getUserById(id: string) {
  try {
    const res = await fetch(`/api/users/getProfileById/${id}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok)
      return {
        success: false,
        message: data.error ?? "Erro ao buscar usuário",
      };
    return { success: true, data };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
