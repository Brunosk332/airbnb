"use client";

import { useRef, useState } from "react";

// número do WhatsApp que vai receber as mensagens
const WHATSAPP_NUMBER = "5554999123680";

// opções que o usuário pode selecionar
const LABELS: Record<string, string> = {
  reserva: "Dúvida sobre reserva",
  anfitriao: "Suporte ao anfitrião",
  conta: "Problemas com a conta",
  outro: "Outro assunto",
};

// formulário de contato via WhatsApp
export default function ContactForm() {
  // hooks
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("reserva");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  // ref para evitar clique duplo no envio
  const submittingRef = useRef(false);

  // handler de envio do formulário
  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    // verifica o ref para impedir que rode duas vezes
    if (submittingRef.current) {
      return;
    }
    submittingRef.current = true;
    try {
      setError("");

      // verifica se nome e mensagem foram preenchidos
      if (!name.trim() || !message.trim()) {
        setError("Preencha todos os campos obrigatórios.");
        return;
      }

      // verifica se a mensagem tem pelo menos 10 caracteres
      if (message.trim().length < 10) {
        setError("A mensagem deve ter pelo menos 10 caracteres.");
        return;
      }

      // monta o texto e o link do WhatsApp com a mensagem preenchida
      const text = `Olá! Meu nome é ${name.trim()}.\nAssunto: ${LABELS[subject] ?? subject}\n\n${message.trim()}`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      setWhatsappUrl(url);
      // abre o WhatsApp em uma nova aba do navegador
      window.open(url, "_blank", "noopener,noreferrer");
    } finally {
      submittingRef.current = false;
    }
  }

  // limpa os campos para enviar uma nova mensagem
  function handleReset() {
    setName("");
    setSubject("reserva");
    setMessage("");
    setError("");
    setWhatsappUrl("");
  }

  // exibe a tela de confirmação, se o usuáario quer enviar a mensagem no whatsapp ou enviar outra mensagem quando o link do WhatsApp é gerado
  if (whatsappUrl) {
    // JSX do formulário
  return (
      <div className="rounded-3xl border border-neutral-200 p-8 text-center">
        <h2 className="text-2xl font-bold text-neutral-900">
          Abrindo WhatsApp!
        </h2>
        <p className="mt-2 text-neutral-600">
          Se a conversa não abriu automaticamente, clique no botão abaixo para
          enviar sua mensagem.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
          >
            Abrir no WhatsApp
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-neutral-300 px-6 py-3 font-semibold text-neutral-800 transition-colors hover:bg-neutral-50"
          >
            Nova mensagem
          </button>
        </div>
      </div>
    );
  }

  // JSX do formulário
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-3xl border border-neutral-200 p-6"
    >
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium mb-1">
          Nome
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome completo"
          className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm focus:border-neutral-900 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium mb-1"
        >
          Assunto
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm focus:border-neutral-900 focus:outline-none"
        >
          <option value="reserva">Dúvida sobre reserva</option>
          <option value="anfitriao">Suporte ao anfitrião</option>
          <option value="conta">Problemas com a conta</option>
          <option value="outro">Outro assunto</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium mb-1"
        >
          Mensagem
        </label>
        <textarea
          id="contact-message"
          rows={5}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Conte como podemos ajudar..."
          className="w-full resize-none rounded-lg border border-neutral-300 p-3 text-sm focus:border-neutral-900 focus:outline-none"
        />
        <p className="text-right text-xs text-neutral-500">
          {message.length}/1000
        </p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        className="mt-2 w-full rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
      >
        Enviar pelo WhatsApp
      </button>
    </form>
  );
}
