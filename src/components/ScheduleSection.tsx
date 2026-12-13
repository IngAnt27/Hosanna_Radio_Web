"use client";

import { useState } from "react";
import { Clock, Mic2, Calendar } from "lucide-react";
import { DAY_GROUPS, SCHEDULE_DATA, type DayGroup } from "@/data/programacion";

export function ScheduleSection() {
  const [selectedDay, setSelectedDay] = useState<DayGroup>("Lunes a Viernes");

  const filteredPrograms = SCHEDULE_DATA.filter(
    (item) => item.days === selectedDay
  );

  return (
    <section
      id="programacion"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 sm:py-20"
    >
      <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hosanna-cyan">
            <Calendar className="h-4 w-4" />
            Nuestra Parrilla
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            Programación
          </h2>
          <p className="mt-2 max-w-xl text-sm text-purple-200/80">
            Acompáñanos durante todo el día con programas diseñados para edificar y alegrar tu jornada.
          </p>
        </div>

        {/* Selector de días */}
        <div className="flex flex-wrap gap-2">
          {DAY_GROUPS.map((day) => {
            const isActive = selectedDay === day;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  isActive
                    ? "bg-hosanna-cyan text-hosanna-bg shadow-md shadow-hosanna-cyan/20"
                    : "border border-hosanna-brand/60 bg-hosanna-surface/60 text-purple-100 hover:border-hosanna-cyan/60 hover:text-white"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lista de programas */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
        {filteredPrograms.map((program) => (
          <article
            key={program.id}
            className="group rounded-2xl border border-hosanna-brand/50 bg-hosanna-surface/60 p-6 transition hover:border-hosanna-cyan/60 hover:bg-hosanna-surface"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-hosanna-bg/80 px-3 py-1 text-xs font-semibold text-hosanna-yellow">
                <Clock className="h-3.5 w-3.5" />
                {program.time}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-hosanna-cyan">
                <Mic2 className="h-3.5 w-3.5" />
                {program.host}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold text-white group-hover:text-hosanna-cyan transition">
              {program.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-purple-200/80">
              {program.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}