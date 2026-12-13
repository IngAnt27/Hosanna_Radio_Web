"use client";

import { Play, Pause, Volume2, VolumeX , Loader2 } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import Image from "next/image";
export function PlayerBar() {
  const {
    isPlaying,
    isLoading,
    volume,
    isMuted,
    nowPlaying,
    togglePlay,
    setVolume,
    toggleMute,
  } = useAudio();

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-hosanna-brand/50 bg-hosanna-purple/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-hosanna-bg">
  {nowPlaying.art ? (
    <img
      src={nowPlaying.art}
      alt={nowPlaying.title}
      className="h-full w-full object-cover"
    />
  ) : (
    <Image
      src="/images/logo-secundario.jpg"
      alt="Hosanna Radio 104.3 FM"
      fill
      className="object-cover"
    />
  )}
</div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-400" />
                EN VIVO
              </span>
              <span className="truncate text-xs text-purple-200/80">
                {nowPlaying.streamerName}
              </span>
            </div>
            <p className="truncate text-sm font-semibold text-white">
              {nowPlaying.title}
            </p>
            <p className="truncate text-xs text-purple-200/80">
              {nowPlaying.artist}
            </p>
          </div>
        </div>

        <button
          onClick={togglePlay}
          disabled={isLoading}
          aria-label={isPlaying ? "Pausar radio" : "Reproducir radio"}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-hosanna-cyan text-hosanna-bg transition hover:bg-hosanna-cyan-light disabled:opacity-60"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : isPlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          )}
        </button>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            onClick={toggleMute}
            className="text-purple-200 transition hover:text-white"
            aria-label={isMuted ? "Activar sonido" : "Silenciar"}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="h-1.5 w-24 cursor-pointer accent-hosanna-cyan"
          />
        </div>
      </div>
    </footer>
  );
}