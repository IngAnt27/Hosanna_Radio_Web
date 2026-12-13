"use client";
import { ScheduleSection } from "@/components/ScheduleSection";
import Image from "next/image";
import { Play, Pause, Radio, Headphones } from "lucide-react";
import { RecentSongsSection } from "@/components/RecentSongsSection";
import { useAudio } from "@/context/AudioContext";
import { ContactSection } from "@/components/ContactSection";
export default function HomePage() {
  const { isPlaying, nowPlaying, togglePlay } = useAudio();

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-hosanna-brand/40 blur-3xl" />

      <section className="relative mx-auto flex max-w-5xl flex-col items-center px-6 py-14 text-center sm:py-20">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-hosanna-cyan/30 bg-hosanna-surface/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-hosanna-cyan">
          <Radio className="h-4 w-4 animate-pulse" />
          SEÑAL EN VIVO · 104.3 FM
        </div>

        {/* Logotipo oficial */}
        <div className="relative mb-8 h-52 w-52 overflow-hidden rounded-3xl border border-hosanna-brand/60 shadow-2xl shadow-hosanna-purple/60 ring-1 ring-hosanna-cyan/30 sm:h-64 sm:w-64">
          <Image
            src="/images/logo-secundario.jpg"
            alt="Hosanna Radio 104.3 FM - Con música que llena ¡tu vida!"
            fill
            className="object-cover"
            priority
          />
        </div>

        <h1 className="sr-only">Hosanna Radio 104.3 FM</h1>

        <div className="mt-2">
          <button
            onClick={togglePlay}
            className="inline-flex items-center gap-3 rounded-full bg-hosanna-cyan px-9 py-4 text-base font-extrabold text-hosanna-bg shadow-lg shadow-hosanna-cyan/25 transition hover:scale-105 hover:bg-hosanna-cyan-light"
          >
            {isPlaying ? (
              <>
                <Pause className="h-5 w-5 fill-current" />
                Pausar transmisión
              </>
            ) : (
              <>
                <Play className="h-5 w-5 fill-current" />
                Escuchar en vivo
              </>
            )}
          </button>
        </div>

        <div className="mt-12 w-full max-w-lg rounded-2xl border border-hosanna-brand/50 bg-hosanna-surface/70 p-6 text-left shadow-xl backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-hosanna-yellow">
              Sonando ahora
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-purple-200/80">
              <Headphones className="h-3.5 w-3.5 text-hosanna-cyan" />
              {nowPlaying.streamerName}
            </span>
          </div>

          <p className="mt-3 text-xl font-bold text-white">
            {nowPlaying.title}
          </p>
          <p className="mt-0.5 text-sm text-purple-200/80">
            {nowPlaying.artist}
          </p>
        </div>
      </section>
      <ScheduleSection/>
      <ContactSection/>
      <RecentSongsSection/>
    </main>
  );
}