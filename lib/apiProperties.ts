//retirar do authcontxext a criaçao de propriedades ee colocar neste arquivo
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

export async function getUserProperties(){
    try {
    // chama a API
    const res = await fetch(`${API_URL}/properties/userProperties`);
    // verifica se as propriedades vieram
    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        return{success: false, message: data.error ?? "erro ao buscar propriedades"}
    }
    // retorna as propriedades
    const data = await res.json().catch(() => ({}));
    return {success: true, data}
    } catch {
        return {success: false, message: "Erro de conexão"}
    }
}