"use client";

import React, { createContext, useContext, useRef, useState, useEffect } from "react";
import type { NowPlaying } from "@/types/radio";

interface AudioContextType {
  isPlaying: boolean;
  isLoading: boolean;
  volume: number;
  isMuted: boolean;
  nowPlaying: NowPlaying;
  togglePlay: () => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

const STREAM_URL =
  process.env.NEXT_PUBLIC_STREAM_URL ||
  "https://stream.zeno.fm/0r0xa792kwzuv";
const AZURACAST_API_URL = process.env.NEXT_PUBLIC_AZURACAST_API_URL || "";

const DEFAULT_METADATA: NowPlaying = {
  title: "Señal en Vivo",
  artist: "Hosanna Radio 104.3 FM",
  art: "",
  isLive: true,
  streamerName: "AutoDJ",
  listeners: 0,
};

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolumeState] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [nowPlaying, setNowPlaying] = useState<NowPlaying>(DEFAULT_METADATA);

  useEffect(() => {
    if (!AZURACAST_API_URL) return;

    const fetchMetadata = async () => {
      try {
        const res = await fetch(AZURACAST_API_URL);
        if (!res.ok) return;
        const data = await res.json();

        setNowPlaying({
          title: data.now_playing?.song?.title || "Sin título",
          artist: data.now_playing?.song?.artist || "Hosanna Radio 104.3 FM",
          art: data.now_playing?.song?.art || "",
          isLive: Boolean(data.live?.is_live),
          streamerName: data.live?.is_live
            ? data.live.streamer_name
            : "AutoDJ",
          listeners: data.listeners?.current || 0,
        });
      } catch (error) {
        console.error("Error obteniendo metadatos:", error);
      }
    };

    fetchMetadata();
    const interval = setInterval(fetchMetadata, 15000);
    return () => clearInterval(interval);
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      audio.src = "";
      setIsPlaying(false);
    } else {
      try {
        setIsLoading(true);
        audio.src = STREAM_URL;
        audio.volume = isMuted ? 0 : volume;
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("No se pudo iniciar la reproducción:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const setVolume = (vol: number) => {
    setVolumeState(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
    if (vol > 0 && isMuted) setIsMuted(false);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.volume = nextMuted ? 0 : volume;
    }
  };

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        isLoading,
        volume,
        isMuted,
        nowPlaying,
        togglePlay,
        setVolume,
        toggleMute,
      }}
    >
      {children}
      <audio ref={audioRef} preload="none" />
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio debe usarse dentro de un AudioProvider");
  }
  return context;
}