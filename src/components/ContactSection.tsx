"use client";

import { useState } from "react";
import { Send, MapPin, Radio, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "50200000000";

type MessageType = "Petición de canción" | "Saludo al aire" | "Petición de oración";

export function ContactSection() {
  const [name, setName] = useState("");
  const [type, setType] = useState<MessageType>("Petición de canción");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const text = `Hola Hosanna 104.3 FM!%0A*Tipo:* ${type}%0A*Nombre:* ${encodeURIComponent(
      name
    )}%0A*Mensaje:* ${encodeURIComponent(message)}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-hosanna-brand/40 px-6 py-16 sm:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Información y redes sociales */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hosanna-cyan">
              <MessageCircle className="h-4 w-4" />
              Cabina en Directo
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Conecta con nosotros
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-purple-200/80">
              Envíanos tu canción favorita, un saludo para tu familia o una
              petición de oración. ¡Nos encanta escucharte!
            </p>

            <div className="mt-8 space-y-4 text-sm text-purple-100/90">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hosanna-surface text-hosanna-cyan">
                  <Radio className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Frecuencia</p>
                  <p className="text-purple-200/80">104.3 FM · Señal Online 24/7</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hosanna-surface text-hosanna-yellow">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Ubicación</p>
                  <p className="text-purple-200/80">Guatemala</p>
                </div>
              </div>
            </div>
          </div>

          {/* Redes sociales */}
          <div className="mt-10">
            <p className="text-xs font-bold uppercase tracking-wider text-purple-200/70">
              Síguenos en redes
            </p>
          <div className="mt-3 flex gap-3">
  <a
    href="https://facebook.com"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
    className="flex h-11 w-11 items-center justify-center rounded-full border border-hosanna-brand/60 bg-hosanna-surface text-purple-100 transition hover:border-hosanna-cyan hover:text-hosanna-cyan"
  >
    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  </a>

  <a
    href="https://instagram.com"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="flex h-11 w-11 items-center justify-center rounded-full border border-hosanna-brand/60 bg-hosanna-surface text-purple-100 transition hover:border-hosanna-cyan hover:text-hosanna-cyan"
  >
    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  </a>

  <a
    href="https://youtube.com"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="YouTube"
    className="flex h-11 w-11 items-center justify-center rounded-full border border-hosanna-brand/60 bg-hosanna-surface text-purple-100 transition hover:border-hosanna-cyan hover:text-hosanna-cyan"
  >
    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  </a>
</div>
          </div>
        </div>

        {/* Formulario hacia WhatsApp */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-hosanna-brand/50 bg-hosanna-surface/70 p-6 shadow-xl sm:p-8"
        >
          <h3 className="text-xl font-bold text-white">
            Escribe a cabina por WhatsApp
          </h3>
          <p className="mt-1 text-xs text-purple-200/80">
            Tu mensaje se abrirá listo para enviar en WhatsApp.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200"
              >
                Tu nombre
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. María López"
                className="w-full rounded-xl border border-hosanna-brand/60 bg-hosanna-bg/80 px-4 py-3 text-sm text-white placeholder-purple-300/40 outline-none transition focus:border-hosanna-cyan"
              />
            </div>

            <div>
              <label
                htmlFor="type"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200"
              >
                Motivo del mensaje
              </label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value as MessageType)}
                className="w-full rounded-xl border border-hosanna-brand/60 bg-hosanna-bg/80 px-4 py-3 text-sm text-white outline-none transition focus:border-hosanna-cyan"
              >
                <option value="Petición de canción">Petición de canción</option>
                <option value="Saludo al aire">Saludo al aire</option>
                <option value="Petición de oración">Petición de oración</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe el nombre de la canción, tu saludo o petición..."
                className="w-full resize-none rounded-xl border border-hosanna-brand/60 bg-hosanna-bg/80 px-4 py-3 text-sm text-white placeholder-purple-300/40 outline-none transition focus:border-hosanna-cyan"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-hosanna-cyan px-6 py-3.5 text-sm font-extrabold text-hosanna-bg transition hover:bg-hosanna-cyan-light"
            >
              <Send className="h-4 w-4" />
              Enviar a cabina por WhatsApp
            </button>
          </div>
        </form>
      </div>

      {/* Pie de página */}
     <div className="mt-16 border-t border-hosanna-brand/30 pt-6 text-center text-xs text-purple-200/60">
  © 2026 Hosanna Radio 104.3 FM. Todos los derechos reservados.
</div>
    </section>
  );
}