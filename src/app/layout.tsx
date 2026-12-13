import type { Metadata } from "next";
import "./globals.css";
import { AudioProvider } from "@/context/AudioContext";
import { Navbar } from "@/components/Navbar";
import { PlayerBar } from "@/components/PlayerBar";

export const metadata: Metadata = {
  title: "Hosanna Radio 104.3 FM | Con música que llena ¡tu vida!",
  description: "Escucha Hosanna Radio 104.3 FM en vivo las 24 horas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-hosanna-bg pb-28 text-white antialiased">
        <AudioProvider>
          <Navbar />
          {children}
          <PlayerBar />
        </AudioProvider>
      </body>
    </html>
  );
}