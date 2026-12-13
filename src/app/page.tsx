"use client";

import { Play, Pause, Radio, Headphones } from "lucide-react";
import { useAudio } from "@/context/AudioContext";

export default function HomePage() {
  const { isPlaying, nowPlaying, togglePlay } = useAudio();

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-hosanna-brand/40 blur-3xl" />

      <section className="relative mx-auto flex max-w-5xl flex-col items-center px-6 py-16 text-center sm:py-24">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-hosanna-cyan/30 bg-hosanna-surface/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-hosanna-cyan">
          <Radio className="h-4 w-4 animate-pulse" />
          SEÑAL EN VIVO · 104.3 FM
        </div>

        <h1 className="text-5xl font-black tracking-tight text-white sm:text-7xl">
          HOSANNA
        </h1>
        <p className="mt-1 text-xl font-bold tracking-widest text-purple-200 sm:text-2xl">
          RADIO 104.3 FM
        </p>

        <p className="mt-5 text-2xl font-bold sm:text-3xl">
          <span className="text-hosanna-yellow">con música que llena </span>
          <span className="text-hosanna-cyan">¡tu vida!</span>
        </p>

        <div className="mt-10">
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

        <div className="mt-14 w-full max-w-lg rounded-2xl border border-hosanna-brand/50 bg-hosanna-surface/70 p-6 text-left shadow-xl backdrop-blur-sm">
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
    </main>
  );
}