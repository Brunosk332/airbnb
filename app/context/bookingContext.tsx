"use client"
import { createContext, useContext, useState, ReactNode } from "react";
// type com oque o booking guarda
type BookingDates = {
    checkIn: Date | null;
    checkOut: Date | null;
    setCheckIn: (date: Date | null) => void;
    setCheckOut: (date: Date | null) => void;
  };
// cria um context
const context = createContext<BookingDates | null>(null);
// função principal onde será guardado o checkin e checkout
export function BookingDatesProvider({ children }: { children: ReactNode }) {
    const [checkIn, setCheckIn] = useState<Date | null>(null);
    const [checkOut, setCheckOut] = useState<Date | null> (null);
    return (
        <context.Provider value={{ checkIn, setCheckIn, checkOut, setCheckOut }}>
            {children}
        </context.Provider>

    );
}
// atalho para o ler oque o context  guardou
export function useBookingDates() {
    const contexts = useContext(context);
    if (!contexts)
        throw new Error("useBookingDates precisa estar denntro de  BookingDatesProvider");
    return contexts;
}