const API_URL = // URL das apis utizadas
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api/me/myData";
// função para verificar os dados opcionais do perfil do usuário
export async function verifyProfileData() {
  try {
    // chama a API
    const res = await fetch(`${API_URL}/checkOptionalData`);
    // verifica se a API retornou algo com sucesso
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { success: false, message: data.error };
    }
    // retorna sucesso e os dados do usuário
    const data = await res.json().catch(() => ({}));
    return { success: true, data };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
// função para atualizar a foto de perfil do usuário
export async function updateProfilePicture(file: File) {
  try {
    // cria um objeto formData para enviar o arquivo 
    const formData = new FormData();
    formData.append("file", file);
    // envia a foto para a API
    const res = await fetch(`${API_URL}/updateProfilePicture`, {
      method: "POST",
      body: formData,
    });
    // verifica se a API retornou sucesso
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { success: false, message: data.error };
    }
    // retorna sucesso
    return { success: true };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
 // função para atualizar a descrição do perfil do usuário
export async function updateProfileDescription(description: string) {
  try {
    // envia a descrição para a API
    const res = await fetch(`${API_URL}/updateDescription`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description }),
    });
    // verifica se a API retornou sucesso
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { success: false, message: data.error };
    }
    // retorna sucesso
    return { success: true };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
