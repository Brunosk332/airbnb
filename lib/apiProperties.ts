//retirar do authcontxext a criaçao de propriedades ee colocar neste arquivo
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

export async function getUserProperties() {
  try {
    // chama a API
    const res = await fetch(`${API_URL}/properties/userProperties`);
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
// Cria uma nova propriedade, e envia o formulário com as imagens.
export async function newProperty(formData: FormData) {
  try {
    const res = await fetch("/api/newProperty", {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return {
        success: false,
        message: data.error ?? "Erro ao criar propriedade",
      };
    }
    return { success: true };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
