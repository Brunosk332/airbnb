"use client";

import { useState } from "react";
import SearchUsers from "../searchUsers/searchUsers";
// botão de pesquisa
export default function SearchButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 font-medium hover:bg-gray-100"
      >
        <svg
        // Imagem de lupa em SVG
          viewBox="0 0 24 24"
          width="20"
          height="20"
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
