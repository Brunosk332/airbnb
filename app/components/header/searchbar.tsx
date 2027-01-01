"use client"

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import SearchDatePicker from "../datepicker/searchDatepicker";
import { formatDate, toYyyyMmDd } from "@/lib/dates";

export function SearchBar() {
  // hooks
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState<Date | null>(null);   
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState<number>(0);
  const [openMenu, setOpenMenu] = useState<"dates" | "guests" | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // fecha o menu aberto ao clicar fora da barra de busca
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // handler da busca, monta os parametros e redireciona para /search com os parametros na url
  function handleSearch() {
    setOpenMenu(null);
    // se o usuário não preencheu nada, não faz a pesquisa
    if(!location  && !checkIn && !checkOut && !guests) return;
        // monta os parametros com os valores que o usuário escolheu
    const params = new URLSearchParams();
    if (location.trim()) params.set("location", location.trim());
    if (checkIn && checkOut) {
      params.set("checkIn", toYyyyMmDd(checkIn));
      params.set("checkOut", toYyyyMmDd(checkOut));
    }
    // se guests for maior que 0 coloca o guests na url 
    if (guests > 0) params.set("guests", String(guests));
    const url = params.toString();
    router.push(url ? `/search?${url}` : "/search");
  }

  // texto exibido no campo de datas
  const datesLabel =
    checkIn && checkOut
      ? `${formatDate(checkIn)} - ${formatDate(checkOut)}`
      : checkIn
        ? formatDate(checkIn)
        : "Insira as datas";

  return (
    <div ref={barRef} className="relative w-fit mx-auto">
      <div className="flex items-center border rounded-full shadow-md hover:shadow-md transition bg-white">
        {/* Onde */}
        <label className="flex flex-col px-10 py-3 cursor-pointer rounded-full hover:bg-gray-200 transition">
          <span className="text-sm font-bold text-gray-900">Onde</span>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onFocus={() => setOpenMenu(null)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
            placeholder="Buscar destinos"
            className="bg-transparent text-base text-gray-700 placeholder:text-gray-500 focus:outline-none w-40"
          />
        </label>

        <div className="h-8 w-px bg-gray-300" />

        {/* Quando */}
        <button
          type="button"
          onClick={() => setOpenMenu(openMenu === "dates" ? null : "dates")}
          className="flex flex-col text-left px-10 py-3 rounded-full hover:bg-gray-200 transition"
        >
          <span className="text-sm font-bold text-gray-900">Quando</span>
          <span className="text-base text-gray-500 whitespace-nowrap">
            {datesLabel}
          </span>
        </button>

        <div className="h-8 w-px bg-gray-300" />

        {/* Quem */}
        <button
          type="button"
          onClick={() => setOpenMenu(openMenu === "guests" ? null : "guests")}
          className="flex flex-col text-left pl-10 pr-20 py-3 rounded-full hover:bg-gray-200 transition"
        >
          <span className="text-sm font-bold text-gray-900">Quem</span>
          <span className="text-base text-gray-500 whitespace-nowrap">
            {guests > 0
              ? `${guests} ${guests === 1 ? "hóspede" : "hóspedes"}`
              : "Hóspedes?"}
          </span>
        </button>

        {/* Botão buscar */}
        <button
          type="button"
          onClick={handleSearch}
          aria-label="Buscar"
          className="flex items-center justify-center w-14 h-14 bg-green-600 rounded-full hover:bg-green-700 transition -ml-14 mr-1 shrink-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>
        </button>
      </div>

      {/* Popover do DatePicker de busca */}
      {openMenu === "dates" && (
        <div className="absolute left-1/2 -translate-x-1/2 z-50 mt-3 w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl">
          <SearchDatePicker
            checkIn={checkIn}
            checkOut={checkOut}
            onCheckInChange={setCheckIn}
            onCheckOutChange={setCheckOut}
          />
        </div>
      )}

      {/* Popover de Hóspedes */}
      {openMenu === "guests" && (
        <div className="absolute right-0 z-50 mt-3 w-64 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-neutral-900">Hóspedes</p>
              <p className="text-xs text-neutral-500">Quantas pessoas?</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setGuests(Math.max(0, guests - 1))}
                disabled={guests === 0}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 text-lg hover:border-neutral-900 disabled:opacity-40"
              >
                -
              </button>
              <span className="w-5 text-center font-medium">{guests}</span>
              <button
                type="button"
                onClick={() => setGuests(Math.min(20, guests + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 text-lg hover:border-neutral-900"
              >
                +
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}