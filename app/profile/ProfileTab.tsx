"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useAuth, type User } from "../context/AuthContext";
import PastBookings from "./pastBookings";
import Bookings from "./bookingsTab/bookings";
import PropertyBody from "./newProperty/propertyBody";
import Reviews from "./reviewsTab/reviewsTab";
import MyProperties from "./propertiesTab/properties";
import { getNextTab, setNextTab } from "./nextTab";
import AboutMe from "./aboutMeTab/aboutMe";
import Guests from "./guestsTab/guestsTab";

// types
export type Tab =
  | "aboutMe"
  | "bookings"
  | "pastBookings"
  | "connections"
  | "newProperty"
  | "reviews"
  | "properties"
  | "guests";

// page
export default function ProfileTabs() {
  // useState que define as abas, a aba que abrirá automaticamente será a que está em getNextTab, e se não tiver nada nela, abre a aba do perfil
  const [activeTab, setActiveTab] = useState<Tab>(
    () => getNextTab() ?? "aboutMe",
  );
  const { user } = useAuth();
  //inicial do nome do usuário
  const initial = user?.name?.charAt(0).toUpperCase() ?? "?";
  // abas de navegação
  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "aboutMe", label: "Sobre mim", icon: "" },
    { id: "bookings", label: "Viagens", icon: "📝" },
    { id: "pastBookings", label: "Viagens anteriores", icon: "🧳" },
    { id: "connections", label: "Conexões", icon: "👥" },
    { id: "properties", label: "Minhas Propriedades", icon: "🏠" },
    { id: "newProperty", label: "Nova propriedade", icon: "➕" },
    { id: "reviews", label: "Avaliações", icon: "⭐" },
    { id: "guests", label: "Hóspedes", icon: "🛎️" },
  ];
  useEffect(() => {
    setNextTab(null);
  }, []);
  // seção de navegação
  return (
    <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] max-w-6xl w-full mx-auto px-4 py-10 gap-8">
      {/* Sidebar */}
      <div className="md:sticky md:top-24 md:self-start">
        <h1 className="text-3xl font-semibold mb-6">Perfil</h1>
        <nav className="flex flex-col gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium cursor-pointer ${
                activeTab === tab.id ? "bg-neutral-100" : "hover:bg-neutral-50"
              }`}
            >
              {tab.id === "aboutMe" ? (
                <span className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold">
                  {initial}
                </span>
              ) : (
                <span className="text-xl">{tab.icon}</span>
              )}
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Conteúdo */}
      <div>
        {activeTab === "aboutMe" && (
          <AboutMeTab
            initial={initial}
            user={user}
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === "bookings" && <BookingsTab />}
        {activeTab === "pastBookings" && <PastBookingsTab />}
        {activeTab === "connections" && <ConectionsTab />}
        {activeTab === "properties" && (
          <PropertiesTab setActiveTab={setActiveTab} />
        )}
        {activeTab === "newProperty" && (
          <NewPropertyTab setActiveTab={setActiveTab} />
        )}
        {activeTab === "reviews" && <ReviewsTab />}
        {activeTab === "guests" && <GuestsTab />}
      </div>
    </div>
  );
}
// perfil do usuário
function AboutMeTab({
  initial,
  user,
  setActiveTab,
}: {
  initial: string;
  user: User | null;
  setActiveTab: (tab: Tab) => void;
}) {
  if (!user) {
    return <div>Usuário não encontrado.</div>;
  }
  return (
    <div>
      <AboutMe
        user={user}
        initial={initial}
        onNewProperty={() => setActiveTab("newProperty")}
      />
    </div>
  );
}
function BookingsTab() {
  return <Bookings />;
}

// viagens anteriores
function PastBookingsTab() {
  return <PastBookings />;
}
// conexões / amigos
function ConectionsTab() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-8">Conexões</h2>
      <div className="flex flex-col items-center text-center max-w-sm mx-auto mt-12">
        <div className="relative w-64 h-40 mb-6">
          <Image
            src="https://picsum.photos/400/250?random=51"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <p className="text-neutral-700 mb-6">
          Ao participar de uma experiência ou convidar alguém para uma viagem,
          você encontra os perfis de outros hóspedes aqui.{" "}
          <span className="underline cursor-pointer">Saiba mais</span>
        </p>
        <button className="bg-green-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-green-700 transition-colors">
          Reservar uma viagem
        </button>
      </div>
    </div>
  );
}
function PropertiesTab({ setActiveTab }: { setActiveTab: (tab: Tab) => void }) {
  return (
    <div>
      <MyProperties tab={setActiveTab} />
    </div>
  );
}
function NewPropertyTab({
  setActiveTab,
}: {
  setActiveTab: (tab: Tab) => void;
}) {
  return (
    <div>
      <PropertyBody tab={setActiveTab} />
    </div>
  );
}
function ReviewsTab() {
  return (
    <div>
      <Reviews />
    </div>
  );
}
function GuestsTab() {
  return (
    <div>
      <Guests />
    </div>
  );
}
