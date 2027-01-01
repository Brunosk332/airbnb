"use client";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { addDays, TomorrowInBrasilia, formatDate } from "@/lib/dates";
import { ptBR } from "date-fns/locale";

// types
interface SearchDatePickerProps {
  checkIn: Date | null;
  checkOut: Date | null;
  onCheckInChange: (date: Date | null) => void;
  onCheckOutChange: (date: Date | null) => void;
}

// datepicker exclusivo para a barra de busca (não precisa de propertyId)
export default function SearchDatePicker({
  checkIn,
  checkOut,
  onCheckInChange,
  onCheckOutChange,
}: SearchDatePickerProps) {
  // ajusta o check-out automaticamente se for anterior ou igual ao check-in
  function handleCheckIn(date: Date | null) {
    onCheckInChange(date);
    if (!date) {
      onCheckOutChange(null);
      return;
    }
    if (checkOut && checkOut <= date) {
      onCheckOutChange(addDays(date, 1));
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-neutral-600">
            CHECK-IN
          </label>
          <DatePicker
            selected={checkIn}
            onChange={handleCheckIn}
            minDate={TomorrowInBrasilia()}
            dateFormat="dd/MM/yyyy"
            locale={ptBR}
            placeholderText="Selecionar data"
            value={checkIn ? formatDate(checkIn) : ""}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-900 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-neutral-600">
            CHECK-OUT
          </label>
          <DatePicker
            selected={checkOut}
            onChange={onCheckOutChange}
            minDate={checkIn ? addDays(checkIn, 1) : TomorrowInBrasilia()}
            dateFormat="dd/MM/yyyy"
            locale={ptBR}
            placeholderText="Selecionar data"
            value={checkOut ? formatDate(checkOut) : ""}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-900 focus:outline-none"
          />
        </div>
      </div>

      {(checkIn || checkOut) && (
        <button
          type="button"
          onClick={() => {
            onCheckInChange(null);
            onCheckOutChange(null);
          }}
          className="self-end text-xs font-medium text-neutral-600 underline hover:text-neutral-900"
        >
          Limpar datas
        </button>
      )}
    </div>
  );
}
