"use client";

import Image from "next/image";
import { History, Clock } from "lucide-react";
import { useAudio } from "@/context/AudioContext";

export function RecentSongsSection() {
  const { songHistory } = useAudio();

  return (
    <section className="mx-auto max-w-6xl border-t border-hosanna-brand/40 px-6 py-16">
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hosanna-cyan">
          <History className="h-4 w-4" />
          Recién sonaron
        </span>
        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
          Últimas canciones
        </h2>
      </div>

      <div className="divide-y divide-hosanna-brand/40 overflow-hidden rounded-2xl border border-hosanna-brand/50 bg-hosanna-surface/60">
        {songHistory.map((song) => (
          <div
            key={song.id}
            className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-hosanna-surface"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-hosanna-bg">
                {song.art ? (
                  <img
                    src={song.art}
                    alt={song.title}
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
                <p className="truncate text-sm font-bold text-white">
                  {song.title}
                </p>
                <p className="truncate text-xs text-purple-200/80">
                  {song.artist}
                </p>
              </div>
            </div>

            {song.playedAt && (
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-purple-200/70">
                <Clock className="h-3.5 w-3.5 text-hosanna-yellow" />
                {song.playedAt}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}