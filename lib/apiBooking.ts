const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";
// função que converte as datas para a data da API
function toAPIDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
// função para reservar propriedades
export async function bookings(
  property_id: number,
  checkIn: Date,
  checkOut: Date,
  paymentMethod: "pix" | "card",
  guests: number,
  
) {
  try {
    // envia para a API as datas de reserva
    const res = await fetch(`${API_URL}/bookings`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        property_id,
        check_in: toAPIDate(checkIn),
        check_out: toAPIDate(checkOut),
        paymentMethod,
        guests,
      }),
    });
    // Verifica se foi possível reservar
    if (!res.ok) {
      const data = await res.json().catch(() =>({}));
      return { success: false, message: data.error ?? data.message };
    }
    
    const data = await res.json().catch(() => ({}));
    return {...data,  success: true };
  } catch {
    return { success: false };
  }
}
// função para buscar as propriedades que o usuário reservou anteriormente
export async function pastBookings(){
  try{
    // busca as reservas 
    const res = await fetch(`${API_URL}/bookings/past`);
    // verifica se foi possível buscar as reservas
    if (!res.ok){
      const data = await res.json().catch(() => ({}))
      return {success: false, message: data.error}
    }
    // retorna as reservar
    const data = await res.json().catch(() => ({}))
    return {success: true, data}
  } catch{
    return {success: false, message: "Erro de conexão" }
  }
}
// função para buscar as propriedades que o usuário ainda vai visitar ou está visitando
export async function currentBookings(){
  try{
    // busca as reservaas
    const res = await fetch(`${API_URL}/bookings/current`);
    // verifica se foi possível buscar as reservas
    if (!res.ok){
      const data = await res.json().catch(() => ({}));
      return {success: false, message: data.error ?? "Erro ao buscar reservas"}
    }
    // retorna as reservas
    const data = await res.json().catch(() => ({}));
    return {success: true, data}
  } catch{
    return {success: false, message: "Erro de conexão"}
  }
} 