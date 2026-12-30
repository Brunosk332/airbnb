export default function ProfileSuccessMenu() {
  function reloadPage() {
    window.location.reload();
  }
  // página de sucesso ao alterar a descrição do perfil
  return (
    <div
      onClick={(e) => {
        // reinicia a pagina quando alguem clica fora da caixa
        if (e.target === e.currentTarget) reloadPage();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-success-title"
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-neutral-900 shadow-xl"
      >
        <span className="text-5xl"></span>

        <h1 id="profile-success-title" className="mt-4 text-2xl font-bold">
          Perfil atualizado!
        </h1>
        <p className="mt-2 text-neutral-500">
          Suas alterações foram salvas com sucesso.
        </p>

        <button // reinicia a pagina quando alguem  clica no Voltar
          type="button"
          onClick={reloadPage}
          className="mt-8 w-full cursor-pointer rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-neutral-700"
        >
          Voltar
        </button>
      </div>
    </div>
  );
}
