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
export async function getSimplifiedUserProperties() {
  try {
    // chama a API
    const res = await fetch(`${API_URL}/properties/simplified/user/`);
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
    const res = await fetch(`${API_URL}/newProperty`, {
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
// função para buscar propriedades
export async function getProperty(id: string) {
  try {
    // chama a API enviando o id da propriedade
    const res = await fetch(`${API_URL}/properties/${id}`, {
      method: "GET",
    });
    // verifica se a propriedade foi retornada pela api
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return {
        success: false,
        message: data.error ?? "Erro ao buscar propriedade",
      };
    }
    // devolve os dados da propriedade
    const data = await res.json().catch(() => ({}));
    return { success: true, data };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
// função para buscar propriedades filtradas por localização, datas e hóspedes
export async function searchProperty(filters: {
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}) {
  try {
    // monta a query string só com os filtros preenchidos
    const params = new URLSearchParams();
    if (filters.location) params.set("location", filters.location);
    if (filters.checkIn) params.set("checkIn", filters.checkIn);
    if (filters.checkOut) params.set("checkOut", filters.checkOut);
    if (filters.guests) params.set("guests", filters.guests);
    // monta uma const com os parametros preenchidos
    const query = params.toString();
    // envia os dados para a API
    const res = await fetch(`${API_URL}/properties/search?${query}`, {
      method: "GET",
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    //  verifica se a api retornou sucesso
    if (!res.ok) {
      return {
        success: false,
        message: data.error ?? "Erro ao buscar propriedades",
      };
    }
    // retorna os dados
    return { success: true, data };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
