const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";
type Props = {
    email: string
    password: string
}

export async function BecomeHostApi({email, password}: Props) {
    try {
    const res = await fetch(`${API_URL}/becomeHost`, {
        method: 'POST',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email, password}),
    })
    if (!res.ok) {
        const data = await res.json().catch(() =>({}));
        return {success : false, message: data.error ?? "Erro ao tornar-se host"}
    }
    return {success: true}
   
    } catch {
        return{ success: false, message: "Erro de conexão"}
    }
}