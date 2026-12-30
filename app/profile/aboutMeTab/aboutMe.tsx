import {
  updateProfileDescription,
  updateProfilePicture,
} from "@/lib/apiProfile";
import type { User } from "../../context/AuthContext";
import { useEffect, useState, useRef } from "react";
import { resizeAvatar } from "@/lib/resizeImagesClient";
import Image from "next/image";
import ProfileSuccessMenu from "./aboutMeSuccessMenu";
import Grid from "@/app/components/home-list/grid";
import { getSimplifiedUserProperties } from "@/lib/apiProperties";
// types
interface Props {
  user: User;
  initial: string;
  onNewProperty: () => void;
}
// página principal do perfil
export default function AboutMe({ user, initial, onNewProperty }: Props) {
  // hooks
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [successMenu, setSuccessMenu] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const profileEmpty = !user.description && !user.avatarUrl;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);
  const [processing, setProcessing] = useState(false);
  const [properties, setProperties] = useState<
    React.ComponentProps<typeof Grid>["properties"]
  >([]);

  // se a descrição do usuário  for muito grande ela será colocada embaixo do cartão do perfil
  const longDescription =
    !editing &&
    ((user.description?.length ?? 0) > 300 ||
      (user.description?.split("\n").length ?? 0) > 6);
  // roda automaticamente para limpar o preview da foto caso o usuário envie uma foto e vá para outra página sem clicar em cancelar ou enviar
  useEffect(() => {
    async function loadProperties() {
      try {
        const res = await getSimplifiedUserProperties();
        if (!res.success) {
          setError("Erro ao buscar propriedades");
          return;
        }
        setProperties(res.data);
        return;
      } catch {
        setError("Erro ao buscar propriedades");
      }
    }
    loadProperties();
  }, []);
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);
  // função que é ativada quando o usuáario clica em "Editar"
  function startEditing() {
    setDescription(user.description ?? "");
    setFile(null);
    setPreview(null);
    setError("");
    setSuccessMenu(false);
    setEditing(true);
  }
  // função que é ativada quando o usuário clica em "Cancelar" no menu de edição, limpa as alterações
  function cancelEditing() {
    setFile(null);
    setPreview(null);
    setError("");
    setEditing(false);
  }
  // handler para processar as imagens que o usuário envia
  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    try {
      setProcessing(true);
      const selected = e.target.files?.[0];
      // se o usuário não enviou uma imagem, para o handler
      if (!selected) {
        return;
      }
      // verifica se é uma imagem jpg, png ou webp
      if (!["image/jpeg", "image/png", "image/webp"].includes(selected.type)) {
        setError("Use uma imagem JPG, PNG ou WEBP");
        return;
      }
      setError("");
      // redesenha a imagem em 300x300
      const resized = await resizeAvatar(selected);
      setFile(resized);
      // define a foto de preview com a foto que o usuário enviou
      setPreview(URL.createObjectURL(resized));
    } catch {
      setError("Não foi possível processar a imagem");
    } finally {
      setProcessing(false);
    }
  }
  // handler para salvar o perfil
  async function saveHandler() {
    if (submittingRef.current) {
      return;
    }
    submittingRef.current = true;
    try {
      // tira os espaços antes e depois da descrição
      const newDescription = description.trim();
      // verifica se a descrição nova é igual a antiga
      const changedDescription = newDescription !== (user.description ?? "");
      // se não tiver arquivo ou descrição nova, retorna
      if (!file && !changedDescription) {
        setEditing(false);
        return;
      }
      // verifica se o usuário pode alterar a foto de perfil
      if (
        file &&
        user.avatarUpdatedAt &&
        Date.parse(user.avatarUpdatedAt) > Date.parse(user.resetTime)
      ) {
        setError(
          "Você só pode atualizar a foto de perfil uma vez a cada 3 dias",
        );
        return;
      }
      // verifica se o usuário pode alterar a descrição
      if (
        changedDescription &&
        user.descriptionUpdatedAt &&
        Date.parse(user.descriptionUpdatedAt) > Date.parse(user.resetTime)
      ) {
        setError("Você só pode atualizar sua descrição uma vez a cada 3 dias");
        return;
      }
      setSaving(true);
      setError("");
      // envia os dados para a api, somente os que foram modificados
      const [avatarRes, descriptionRes] = await Promise.all([
        file ? updateProfilePicture(file) : null,
        changedDescription ? updateProfileDescription(newDescription) : null,
      ]);
      setSaving(false);
      // verifica se as APIs retornaram sucesso
      if (avatarRes && !avatarRes.success) {
        setError(avatarRes.message);
        return;
      }
      if (descriptionRes && !descriptionRes.success) {
        setError(descriptionRes.message);
        return;
      }

      setError("");
      setSuccessMenu(true);
    } catch {
      setError("Não foi possível salvar. Tente novamente.");
    } finally {
      setSaving(false);
      submittingRef.current = false;
    }
  }
  // JSX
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

      <div
        className={
          longDescription
            ? "flex flex-col gap-8"
            : "grid md:grid-cols-[1fr_320px] gap-8"
        }
      >
        {/* Cartão do usuário */}
        <div
          className={`border rounded-3xl p-8 flex flex-col items-center text-center ${
            longDescription ? "w-full" : "self-start"
          }`}
        >
          {user.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt={`Foto de ${user.name}`}
              width={150}
              height={150}
              className="w-26 h-26 rounded-full object-cover"
            />
          ) : (
            <div className="w-26 h-26 rounded-full bg-green-100 flex items-center justify-center text-3xl font-bold text-green-800">
              {initial}
            </div>
          )}
          <p className="text-xl font-bold mt-4">{user.name ?? "Visitante"}</p>
          <p className="text-neutral-500">Hóspede</p>
        </div>

        {/* Sobre mim / edição */}
        <div className="min-w-0">
          {editing ? (
            <div className="space-y-4">
              <h3 className="text-xl font-bold">
                {profileEmpty ? "Preencha seu perfil" : "Editar perfil"}
              </h3>

              <div className="flex items-center gap-4">
                <div className="min-w-0">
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
                    <p className="text-xs text-neutral-500 mt-1 truncate max-w-40">
                      {file.name}
                    </p>
                  )}
                </div>

                {preview && (
                  <Image
                    src={preview}
                    alt="Prévia da nova foto"
                    width={104}
                    height={104}
                    unoptimized
                    className="w-26 h-26 shrink-0 rounded-full object-cover border"
                  />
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
                  maxLength={1000}
                  rows={5}
                  placeholder="Conte um pouco sobre você..."
                  className="w-full border rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-neutral-300"
                />
                <p className="text-xs text-neutral-500 text-right">
                  {description.length}/{1000}
                </p>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <div className="flex gap-3">
                <button
                  onClick={saveHandler}
                  disabled={saving || processing}
                  className="bg-green-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-green-700 transition-colors disabled:opacity-60"
                >
                  {processing
                    ? "Carregando imagem..."
                    : saving
                      ? "Salvando..."
                      : "Salvar"}
                </button>
                <button
                  onClick={cancelEditing}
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
                O perfil do Earthbnb é uma parte importante do processo de
                reserva. Complete o seu para ajudar outros anfitriões e hóspedes
                a conhecer você melhor.
              </p>
              <button
                onClick={startEditing}
                className="bg-green-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-green-700 transition-colors"
              >
                Comece já
              </button>
            </>
          ) : (
            <>
              <h3 className="text-xl font-bold mb-2">Sobre mim</h3>
              <p className="text-neutral-600 w-full whitespace-pre-line break-all">
                {user.description || "Você ainda não escreveu uma descrição."}
              </p>
            </>
          )}
        </div>
      </div>
      <h2 className="text-2xl font-semibold my-8">Minhas propriedades</h2>

      {properties.length > 0 ? (
        <Grid properties={properties} className="grid-cols-2 lg:grid-cols-3" />
      ) : (
        <div className="flex flex-col items-center text-center max-w-sm mx-auto mt-12">
          <h3 className="text-xl font-bold mb-2">
            Anuncie seu primeiro espaço
          </h3>
          <p className="text-neutral-600 mb-6">
            Publique sua propriedade com fotos, preço e comodidades para começar
            a receber hóspedes.
          </p>
          <button
            type="button"
            onClick={onNewProperty}
            className="bg-green-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-green-700"
          >
            Publicar propriedade
          </button>
        </div>
      )}
      <hr className="my-8" />
      {successMenu && <ProfileSuccessMenu />}
    </div>
  );
}
