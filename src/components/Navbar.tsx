"use client";

import Link from "next/link";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "50200000000";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-hosanna-brand/40 bg-hosanna-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white p-0.5 ring-2 ring-hosanna-cyan/60">
            <Image
              src="/images/logo-principal.jpg"
              alt="Logo Hosanna Radio 104.3 FM"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-wider text-white">
              HOSANNA
            </span>
            <span className="text-xs font-semibold text-hosanna-cyan">
              104.3 FM
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-purple-100/80 md:flex">
          <Link href="/" className="transition hover:text-hosanna-cyan">
            Inicio
          </Link>
          <Link href="#programacion" className="transition hover:text-hosanna-cyan">
            Programación
          </Link>
          <Link href="#contacto" className="transition hover:text-hosanna-cyan">
            Contacto
          </Link>
        </nav>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-hosanna-cyan px-4 py-2 text-xs font-bold text-hosanna-bg transition hover:bg-hosanna-cyan-light sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Pide tu canción</span>
        </a>
      </div>
    </header>
  );
}