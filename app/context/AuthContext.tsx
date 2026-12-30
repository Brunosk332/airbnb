"use client";
import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

//types
export interface User {
  userId: number;
  name: string;
  email: string;
  isHost: boolean;
  description: string;
  avatarUrl: string;
  descriptionUpdatedAt: string | null;
  avatarUpdatedAt: string | null;
  resetTime: string;
}
type AuthResult = {
  success: boolean;
  message?: string;
};

interface AuthContextType {
  // Usuário logado ou null se não houver sessão.
  user: User | null;
  loadingFetch: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (
    name: string,
    email: string,
    password: string,
  ) => Promise<AuthResult>;
  logout: () => Promise<AuthResult>;
}
// cria um Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);
// const com erro fixo
const NETWORK_ERROR = "Erro de conexão. Tente novamente.";

// Converte o formato da API 'is_host' para o formato do front 'isHost'.
function toUser(data: {
  user_id: number;
  name: string;
  email: string;
  is_host: boolean;
  description: string;
  description_updated_at: string | null;
  avatar_updated_at: string | null;
  avatar_url: string;
  reset_time: string;
}): User {
  return {
    userId: data.user_id,
    name: data.name,
    email: data.email,
    isHost: data.is_host,
    description: data.description,
    avatarUrl: data.avatar_url,
    descriptionUpdatedAt: data.description_updated_at,
    avatarUpdatedAt: data.avatar_updated_at,
    resetTime: data.reset_time,
  };
}
// função principal
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loadingFetch, setLoadingFetch] = useState(true);
  const router = useRouter();
  // Ao carregar o site, verifica se já existe sessão ativa
  useEffect(() => {
    async function fetchUser() {
      try {
        // chama a API para verificar o usuário logado
        const res = await fetch("/api/me");
        // seta o user com oque a api retornou
        setUser(res.ok ? toUser(await res.json()) : null);
      } catch {
        setUser(null);
      } finally {
        setLoadingFetch(false);
      }
    }
    fetchUser();
  }, []);
  // Cadastra um novo usuário e já o deixa logado.
  async function register(
    name: string,
    email: string,
    password: string,
  ): Promise<AuthResult> {
    try {
      // chama a API de cadastro, enviando nome, email e password
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      // json que a api retornou
      const data = await res.json().catch(() => ({}));
      // verifica se o cadastro foi concluído com sucesso
      if (!res.ok) {
        return { success: false, message: data.error ?? "Erro ao cadastrar" };
      }
      // chama a API de logar o usuáario enviando o email e password
      const logIn = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      // verifica se o login ocorreu com sucesso
      if (!logIn.ok) {
        return {
          success: false,
          message:
            "Sua conta foi criada, mas houve um erro ao entrar na conta, volte e entre manualmente",
        };
      }
      // define o usuário com o usuário recém criado
      setUser(toUser(data));
      return { success: true };
    } catch {
      return { success: false, message: NETWORK_ERROR };
    }
  }

  // Entra na conta do usuário.
  async function login(email: string, password: string): Promise<AuthResult> {
    try {
      // chama a API de login
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      // verifica se tudo ocorreu com sucesso
      if (!res.ok) {
        return {
          success: false,
          message: data.error ?? "Erro ao fazer login. Tente novamente.",
        };
      }
      // seta o user com oque a api devolveu
      setUser(toUser(data));
      return { success: true };
    } catch {
      return { success: false, message: NETWORK_ERROR };
    }
  }

  // Encerra a sessão e limpa o usuário, menu atualiza sem recarregar a página
  async function logout(): Promise<AuthResult> {
    try {
      // chama a API de logout
      const res = await fetch("/api/logout", { method: "DELETE" });
      // verifica se tudo ocorreu com sucesso
      if (!res.ok) {
        return { success: false, message: "Não foi possível sair." };
      }
      // seta o user com null
      setUser(null);
      router.push("/")
      return { success: true };
    } catch {
      return { success: false, message: NETWORK_ERROR };
    }
  }

  return (
    <AuthContext.Provider
      value={{ user, loadingFetch, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Hook para acessar a autenticação. Só funciona dentro do AuthProvider.
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error("useAuth precisa estar dentro de um AuthProvider");
  return context;
}
