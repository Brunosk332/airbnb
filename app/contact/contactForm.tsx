"use client";

import { useState } from "react";

// formulário de contato
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("reserva");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Preencha todos os campos obrigatórios.");
      return;
    }

    if (message.trim().length < 10) {
      setError("A mensagem deve ter pelo menos 10 caracteres.");
      return;
    }

    setSent(true);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setSubject("reserva");
    setMessage("");
    setError("");
    setSent(false);
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-neutral-200 p-8 text-center">
        <h2 className="text-2xl font-bold text-neutral-900">
          Mensagem enviada!
        </h2>
        <p className="mt-2 text-neutral-600">
          Obrigado pelo contato, {name}. Nossa equipe retornará para{" "}
          <span className="font-medium text-neutral-900">{email}</span> em
          breve.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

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
          htmlFor="contact-email"
          className="block text-sm font-medium mb-1"
        >
          E-mail
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="voce@exemplo.com"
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
        Enviar mensagem
      </button>
    </form>
  );
}
