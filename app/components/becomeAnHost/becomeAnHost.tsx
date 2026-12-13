type Props = {
    closeMenu: () => void
}

export default function BecomeHost({ closeMenu }: Props) {
    return (
        <div
            onClick={closeMenu}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="become-host-title"
                className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-neutral-900 shadow-xl"
            >
                <span className="text-5xl">🏡</span>

                <h1 id="become-host-title" className="mt-4 text-2xl font-bold">
                    Deseja tornar-se um host?
                </h1>
                <p className="mt-2 text-neutral-500">
                    Como host, você poderá publicar seus imóveis e receber hóspedes.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row-reverse">
                    <button
                        type="button"
                        className="flex-1 cursor-pointer rounded-lg bg-pink-600 px-4 py-3 font-semibold text-white transition hover:bg-neutral-700"
                    >
                        Tornar-se host
                    </button>
                    <button
                        type="button"
                        onClick={closeMenu}
                        className="flex-1 cursor-pointer rounded-lg border border-neutral-300 px-4 py-3 font-semibold transition hover:bg-neutral-100"
                    >
                        Não, retornar
                    </button>
                </div>
            </div>
        </div>
    )
}