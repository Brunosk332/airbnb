const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";
// Types
type Props = {
  email: string;
  password: string;
};
// chamada à API
export async function BecomeHostApi({ email, password }: Props) {
  try {
    const res = await fetch(`${API_URL}/becomeHost`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    // verifica se o envio ocorreu com sucesso
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return {
        success: false,
        message: data.error ?? "Erro ao tornar-se host",
      };
    }
    return { success: true };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
// função para checar se o usuário é host
export async function checkHost() {
  try {
    // chama a API
    const res = await fetch(`${API_URL}/checkHost`);
    // verifica se a API retornou algo
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return {
        success: false,
        message: data.error ?? "erro ao verificar se o usuário é host",
        status: res.status
      };
    }
    // retorna se o usuário é host
    const data = await res.json().catch(() => ({}));
    return { success: true, data };
  } catch {
    return { success: false, message: "Erro de conexão"};
  }
}

// função para buscar os hóspedes das propriedades do usuário
export async function getMyGuests() {
  try {
    // chama a API
    const res = await fetch(`${API_URL}/me/guests`, {
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    // verifica se a API retornou sucesso
    if (!res.ok) {
      return {
        success: false,
        message: data.error ?? "Erro ao buscar hóspedes",
      };
    }
    // retorna a resposta da API
    return { success: true, data };
  } catch {
    return { success: false, message: "Erro de conexão" };
  }
}
