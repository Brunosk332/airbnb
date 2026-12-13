import { BecomeHostApi } from "@/lib/apiBecomeHost"
import { useState, useRef } from "react";
type Props = {
    closeMenu: () => void
}

export default function BecomeHost({ closeMenu }: Props) {
    const [successMenu, setSuccessMenu] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading]= useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const isSubmitting = useRef(false);
    async function BecomeHostHandler(){
        // returns if the handler is still running
        if (isSubmitting.current) return;
        isSubmitting.current = true
        setLoading(true)
        try {
        // API call
        const res = await BecomeHostApi({email, password});
        if (!res.success) {
           setError(res.message);
           return
        }
        setSuccessMenu(true);
        } finally {
            isSubmitting.current = false
            setLoading(false)
        }
    }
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
                <p className="mt-4 text-sm font-medium text-red-600">
                    Esta ação não poderá ser desfeita. Primeiro teremos que verificar se é você mesmo.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                    <input
                        type="email"
                        placeholder="E-mail"
                        aria-label="E-mail"
                        autoComplete="email"
                        onChange={(e) => setEmail(e.target.value)}
                        className="rounded-lg border border-neutral-300 px-4 py-3"
                    />
                    <input
                        type="password"
                        placeholder="Senha"
                        aria-label="Senha"
                        autoComplete="current-password"
                        onChange={(e) => setPassword(e.target.value)}
                        className="rounded-lg border border-neutral-300 px-4 py-3"
                    />
                </div>
                {error && <p className="mt-4 text-sm text-red-600">{error}</p> }
                <div className="mt-4 flex flex-col gap-3 sm:flex-row-reverse">

                    <button
                    //onClick={BecomeHostHandler}
                        type="submit"
                        disabled={loading}
                        onClick={BecomeHostHandler}
                        className="flex-1 cursor-pointer rounded-lg bg-pink-600 px-4 py-3 font-semibold text-white transition hover:bg-neutral-700"
                    >
                        {loading ? "Verificando..." : "Tornar-se host"}
                    </button>
                    <button
                        type="button"
                        onClick={closeMenu}
                        className="flex-1 cursor-pointer rounded-lg border border-neutral-300 px-4 py-3 font-semibold transition hover:bg-neutral-100"
                    >
                        Não, retornar
                    </button>
                </div>
                {successMenu && (
                            <div
                                onClick={closeMenu}
                                className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
                            >
                                <div
                                    onClick={(e) => e.stopPropagation()}
                                    role="dialog"
                                    aria-modal="true"
                                    aria-labelledby="success-title"
                                    className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-neutral-900 shadow-xl"
                                >
                                    <span className="text-5xl"></span>
                    
                                    <h1 id="success-title" className="mt-4 text-2xl font-bold">
                                        Sucesso!
                                    </h1>
                                    <p className="mt-2 text-neutral-500">Agora você pode:</p>
                    
                                    <ul className="mt-6 flex flex-col gap-3 text-left">
                                        <li>🏠 Publicar seus imóveis</li>
                                        <li>📸 Adicionar fotos dos ambientes</li>
                                        <li>🛏️ Informar quartos, camas e comodidades</li>
                                        <li>🧳 Receber reservas de hóspedes</li>
                                    </ul>
                    
                                    <button
                                        type="button"
                                        onClick={closeMenu}
                                        className="mt-8 w-full cursor-pointer rounded-lg bg-pink-600 px-4 py-3 font-semibold text-white transition hover:bg-neutral-700"
                                    >
                                        Começar
                                    </button>
                                </div>
                            </div>
                        )
                    }
            </div>
        </div>
    )
}