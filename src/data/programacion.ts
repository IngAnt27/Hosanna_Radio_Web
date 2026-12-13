export type DayGroup = "Lunes a Viernes" | "Sábado" | "Domingo";

export interface ProgramItem {
  id: string;
  title: string;
  host: string;
  time: string;
  description: string;
  days: DayGroup;
}

export const DAY_GROUPS: DayGroup[] = [
  "Lunes a Viernes",
  "Sábado",
  "Domingo",
];

export const SCHEDULE_DATA: ProgramItem[] = [
  {
    id: "1",
    title: "Amanecer con Propósito",
    host: "Cabina Hosanna",
    time: "06:00 - 09:00",
    description: "Alabanza, reflexión matutina y saludos para iniciar el día.",
    days: "Lunes a Viernes",
  },
  {
    id: "2",
    title: "Música que Llena tu Vida",
    host: "AutoDJ / En Vivo",
    time: "09:00 - 12:00",
    description: "Selección continua de adoración y éxitos cristianos.",
    days: "Lunes a Viernes",
  },
  {
    id: "3",
    title: "Tarde de Peticiones",
    host: "Cabina Hosanna",
    time: "15:00 - 18:00",
    description: "Espacio interactivo para tus canciones favoritas y saludos por WhatsApp.",
    days: "Lunes a Viernes",
  },
  {
    id: "4",
    title: "Noche de Adoración",
    host: "AutoDJ",
    time: "20:00 - 23:00",
    description: "Música instrumental y adoración para cerrar la jornada en paz.",
    days: "Lunes a Viernes",
  },
  {
    id: "5",
    title: "Sábado Juvenil 104.3",
    host: "Equipo Juvenil",
    time: "10:00 - 13:00",
    description: "Ritmos frescos, entrevistas y dinámicas en vivo.",
    days: "Sábado",
  },
  {
    id: "6",
    title: "Clásicos que Inspiran",
    host: "Cabina Hosanna",
    time: "16:00 - 19:00",
    description: "Los himnos y canciones que marcaron generaciones.",
    days: "Sábado",
  },
  {
    id: "7",
    title: "Domingo en Familia",
    host: "Cabina Hosanna",
    time: "08:00 - 12:00",
    description: "Mensaje dominical, alabanza congregacional y oración.",
    days: "Domingo",
  },
];