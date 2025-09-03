
"use client";
import { motion } from "framer-motion";

export default function ComoFunciona() {
  return (
    <main className="max-w-5xl mx-auto px-6 sm:px-10 py-20">
      <h1 className="text-4xl sm:text-5xl font-semibold">Cómo funciona la reprogramación</h1>
      <p className="mt-4 text-white/80 max-w-3xl">
        Nuestro proceso optimiza los mapas de la ECU para mejorar potencia y torque sin intervenir
        físicamente el motor. Trabajamos sobre parámetros como presión de turbo, mezcla de combustible
        y límites de par, respetando márgenes seguros del fabricante.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {[
          {
            title: "Diagnóstico",
            desc: "Escaneo y lectura de la ECU para verificar estado y compatibilidad.",
          },
          {
            title: "Ajuste del mapa",
            desc: "Calibración personalizada según tu uso (ciudad, carga, altitud).",
          },
          {
            title: "Validación",
            desc: "Pruebas de manejo y verificación de parámetros críticos.",
          },
        ].map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-6 rounded-xl glass"
          >
            <h3 className="text-xl font-semibold mb-1">{s.title}</h3>
            <p className="text-white/80">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <section className="mt-12 p-6 rounded-xl border border-white/10">
        <h2 className="text-2xl font-semibold">Elegibilidad de vehículos</h2>
        <ul className="mt-4 list-disc pl-6 space-y-2 text-white/80">
          <li>Modelos con año anterior a 2024.</li>
          <li>Sin modificaciones mecánicas extremas que comprometan la ECU.</li>
          <li>Buen estado general del motor y mantenimiento al día.</li>
        </ul>
        <p className="mt-4 text-white/80">
          ¿No estás seguro si tu vehículo es elegible? Envíanos modelo, año y motor por WhatsApp y te
          confirmamos en minutos.
        </p>
        <a
          href={`https://wa.me/573023228746?text=${encodeURIComponent("Hola, quiero saber si mi vehículo es elegible para reprogramación. Modelo/año:")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center rounded-full px-6 py-3 bg-[var(--ps-red)] text-white hover:brightness-110"
        >
          Consultar elegibilidad
        </a>
      </section>
    </main>
  );
}


