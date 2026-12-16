
"use client";
// tela de loading
export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-linear-to from-gray-950 via-slate-950 to-black">
      <div className="flex flex-col items-center gap-5">
        <div className="h-12 w-12 animate-spin rounded-full border-4px border-white/15 border-t-white" />

        <p className="text-sm font-medium tracking-wide text-white/80">
          Carregando...
        </p>
      </div>
    </div>
  );
}
