export default function CancelSuccess() {
  // reinicia a página
  function reloadPage() {
    window.location.reload();
  }
  // página de sucesso ao cancelar uma reserva
  return (
    <div
      onClick={(e) => {
        // reinicia a página quando alguém clica fora da caixa
        if (e.target === e.currentTarget) reloadPage();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      <div className="bg-white rounded-2xl py-15 px-20">
        <h1 id="reactivate-property-title" className="text-2xl font-bold">
          Reserva cancelada!
        </h1>
        <p className="mt-2 text-neutral-500">
          Esta reserva foi cancelada com sucesso.
        </p>
        <button
          type="button"
          onClick={reloadPage}
          className="mt-8 w-full cursor-pointer rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          Voltar
        </button>
      </div>
    </div>
  );
}
