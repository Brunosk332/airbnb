import {
  updateProfileDescription,
  updateProfilePicture,
  verifyProfileData,
} from "@/lib/apiProfile";
import type { User } from "../context/AuthContext";
import { useEffect, useState, useRef } from "react";
import { resizeAvatar } from "@/lib/resizeImagesClient";
import Image from "next/image";
interface Props {
  user: User;
  initial: string;
}
export default function AboutMe({ user, initial }: Props) {
  // inicial do nome do usuário
  const MAX_DESC = 700;
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [successMenu, setSuccessMenu] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const profileEmpty = !user.description && !user.avatarUrl
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);
  function startEditing() {
    setDescription(user.description ?? "");
    setFile(null);
    setPreview(null);
    setError("");
    setSuccessMenu(false);
    setEditing(true);
  }
    function cancelEditing() {
      setFile(null);
      setPreview(null);
      setError("");
      setEditing(false);
    }
    async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
      const selected = e.target.files?.[0];
      if (!selected) {
        return;
      }
      if (!["image/jpeg", "image/png", "image/webp"].includes(selected.type)) {
        setError("Use uma imagem JPG, PNG ou WEBP");
        return;
      }
      try {
        setError("");
        const resized = await resizeAvatar(selected);
        setFile(resized);
        setPreview(URL.createObjectURL(resized));
      } catch {
        setError("Não foi possíveel processar a imagem");
      }
    }
    async function saveHandler() {
      const newDescription = description.trim();
      const changedDescription = newDescription !== (user.description ?? "");
      if (!file && !changedDescription) {
        setEditing(false);
        return;
      }
      setSaving(true);
      setError("");
      const [avatarRes, descriptionRes] = await Promise.all([
        file ? updateProfilePicture(file) : null,
        changedDescription ? updateProfileDescription(newDescription) : null,
      ]);
      setSaving(false);
      if (avatarRes && !avatarRes.success) {
        setError(avatarRes.message);
        return;
      }
      if (descriptionRes && !descriptionRes.message) {
        setError(descriptionRes.message);
        return;
      }
      setError("");
      setSuccessMenu(true);
      return;
    }
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Sobre mim</h2>
           {!editing && ( 
          <button
             onClick={startEditing}
            className="border rounded-full px-4 py-2 text-sm font-medium hover:bg-neutral-50"
          >
            Editar
          </button>
           )} 
        </div>

        <div className="grid md:grid-cols-[1fr_320px] gap-8">
          {/* Cartão do usuário */}
          <div className="border rounded-2xl p-8 flex flex-col items-center text-center">
            {user.avatarUrl ? (
              <Image
                src={user.avatarUrl}
                alt={`Foto de ${user.name}`}
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-3xl font-bold text-green-800">
                {initial}
              </div>
            )}
            <p className="text-xl font-bold mt-4">{user.name ?? "Visitante"}</p>
            <p className="text-neutral-500">Hóspede</p>
          </div>

          {/* Coluna da direita */}
          <div>
            {editing ? (
              <div className="space-y-4">
                <h3 className="text-xl font-bold">
                  {profileEmpty ? "Preencha seu perfil" : "Editar perfil"}
                </h3>

                <div>
                  <p className="text-sm font-medium mb-2">Foto de perfil</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="border rounded-lg px-4 py-2 text-sm font-medium hover:bg-neutral-50"
                  >
                    {user.avatarUrl ? "Trocar foto" : "Escolher foto"}
                  </button>
                  {file && (
                    <p className="text-xs text-neutral-500 mt-1 truncate">
                      {file.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="text-sm font-medium block mb-2"
                  >
                    Descrição
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={MAX_DESC}
                    rows={5}
                    placeholder="Conte um pouco sobre você..."
                    className="w-full border rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-neutral-300"
                  />
                  <p className="text-xs text-neutral-500 text-right">
                    {description.length}/{MAX_DESC}
                  </p>
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <div className="flex gap-3">
                  <button
                    onClick={saveHandler}
                    disabled={saving}
                    className="bg-pink-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-pink-700 transition-colors disabled:opacity-60"
                  >
                    {saving ? "Salvando..." : "Salvar"}
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    disabled={saving}
                    className="border rounded-lg px-6 py-3 font-semibold hover:bg-neutral-50"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : profileEmpty ? (
              <>
                <h3 className="text-xl font-bold mb-2">Preencha seu perfil</h3>
                <p className="text-neutral-600 mb-4">
                  O perfil do Airbnb é uma parte importante do processo de
                  reserva. Complete o seu para ajudar outros anfitriões e
                  hóspedes a conhecer você melhor.
                </p>
                <button
                   onClick={startEditing}
                  className="bg-pink-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-pink-700 transition-colors"
                >
                  Comece já
                </button>
              </>
            ) : (
              <>
                <h3 className="text-xl font-bold mb-2">Sobre mim</h3>
                {successMenu && (
                  <p className="text-sm text-green-700 mb-2">
                    Perfil atualizado!
                  </p>
                )}
                <p className="text-neutral-600 whitespace-pre-line">
                  {user.description || "Você ainda não escreveu uma descrição."}
                </p>
              </>
            )}
          </div>
        </div>

        <hr className="my-8" />
      </div>
    );
  }
