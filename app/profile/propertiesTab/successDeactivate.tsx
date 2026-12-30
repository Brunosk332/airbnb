export default function DeactivateSuccess() {
  // reinicia a página
  function reloadPage() {
    window.location.reload();
  }
  // páagina de sucesso ao desativar uma propriedadade
  return (
    <div
      onClick={(e) => {
        // reinicia a pagina quando alguem clica fora da caixa
        if (e.target === e.currentTarget) reloadPage();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
        <div className="bg-white rounded-2xl py-15 px-20">
      <h1 id="deactivate-property-title" className="text-2xl font-bold">
        Propriedade desativada!
      </h1>
      <p className="mt-2 text-neutral-500">
        Sua propriedade foi desativada com sucesso.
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
