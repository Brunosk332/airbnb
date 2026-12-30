"use client";

import { useState } from "react";
import SearchUsers from "../searchUsers/searchUsers";
// botão de pesquisa
export default function SearchButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex items-center">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 transition"
      >
        <svg
          // Imagem de lupa em SVG
          viewBox="0 0 24 24"
          className="w-5 h-5 text-gray-900"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M16 16l5 5" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 z-50 mt-2 w-80"
          onClick={(e) => {
            // fecha ao clicar em um usuário
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <SearchUsers />
        </div>
      )}
    </div>
  );
}
