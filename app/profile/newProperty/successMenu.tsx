import { Tab } from "../profileTab";
// types
type Props = {
  closeMenu: () => void;
  setTab: (tab: Tab) => void;
};
// page com parâmetro para fechar o menu e para mudar de aba
export default function SuccessMenu({ closeMenu, setTab }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-success-title"
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-neutral-900 shadow-xl"
      >
        <span className="text-5xl"></span>

        <h1 id="property-success-title" className="mt-4 text-2xl font-bold">
          Propriedade publicada!
        </h1>
        <p className="mt-2 text-neutral-500">Agora os hóspedes podem:</p>

        <ul className="mt-6 flex flex-col gap-3 text-left">
          <li>🏠 Ver o seu imóvel</li>
          <li>📸 Conferir as fotos dos ambientes</li>
          <li>🛏️ Consultar quartos, camas e comodidades</li>
          <li>🧳 Receber hóspedes</li>
        </ul>

        <button
          type="button"
          onClick={closeMenu}
          className="mt-8 w-full cursor-pointer rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-neutral-700"
        >
          Voltar
        </button>
        <button
          type="button"
          onClick={() => {closeMenu(); setTab("reviews")}}
          className="mt-8 w-full cursor-pointer rounded-lg bg-green-600 px-4 py-3 font-semibold text-white 
transition hover:bg-neutral-700"
        >
          Ver propriedades
        </button>
      </div>
    </div>
  );
}
