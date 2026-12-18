import type { User } from "../context/AuthContext";
interface Props {
        user: User
        initial: string
      };
export default function AboutMe({ user, initial }: Props) {
    // inicial do nome do usuário
    //const initial = user?.name?.charAt(0).toUpperCase() ?? "?";
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Sobre mim</h2>
          <button className="border rounded-full px-4 py-2 text-sm font-medium hover:bg-neutral-50">
            Editar
          </button>
        </div>
  
        <div className="grid md:grid-cols-[1fr_320px] gap-8">
          <div className="border rounded-2xl p-8 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-3xl 
  font-bold text-green-800">
              {initial}
            </div>
            <p className="text-xl font-bold mt-4">{name ?? "Visitante"}</p>
            <p className="text-neutral-500">Hóspede</p>
          </div>
  
          <div>
            <h3 className="text-xl font-bold mb-2">Preencha seu perfil</h3>
            <p className="text-neutral-600 mb-4">
              O perfil do Airbnb é uma parte importante do processo de reserva.
              Complete o seu para ajudar outros anfitriões e hóspedes a conhecer
              você melhor.
            </p>
            <button className="bg-pink-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-pink-700 
  transition-colors">
              Comece já
            </button>
          </div>
        </div>
  
        <hr className="my-8" />
  
        <button className="flex items-center gap-2 text-neutral-700 hover:underline">
          Mostrar avaliações que eu escrevi
        </button>
      </div>
    );
  }