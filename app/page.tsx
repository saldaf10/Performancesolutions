"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiInfo, FiTrendingUp, FiShield, FiZap } from "react-icons/fi";

const whatsappHref = (() => {
  const phone = "573023228746"; // international format without +
  const text = encodeURIComponent(
    "Hola Performance Solutions, quiero programar una reprogramación para mi Toyota. ¿Tienen disponibilidad esta semana?"
  );
  return `https://wa.me/${phone}?text=${text}`;
})();

export default function Home() {
  return (
    <div className="min-h-[100svh] text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/imagenes_toyota/performancesolutionsco_482603491_18362844622133531_4366214000428153555_n.jpg"
            alt="Toyota en carretera"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-28 sm:py-36">
          <div className="flex items-center gap-3 mb-8">
            <Image src="/imagenes_toyota/logo.jpeg" alt="logo" width={40} height={40} className="rounded" />
            <span className="tracking-widest text-xs uppercase opacity-80">Tuned by Performance Solutions</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-semibold max-w-4xl leading-[1.05]"
          >
            Desbloquea hasta el 33% más de potencia y 40% más de torque
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 max-w-2xl text-lg text-white/80"
          >
            Reprogramación segura sin modificar el motor. Servicio en el área metropolitana de Medellín. Modelos elegibles: vehículos con año modelo anterior a 2024.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-medium bg-[var(--ps-red)] text-white hover:brightness-110 transition shadow-lg"
            >
              Programar mi repro
              <svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a
              href="#beneficios"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-medium glass"
            >
              <FiInfo className="mr-2" /> ¿Por qué con nosotros?
            </a>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section id="beneficios" className="max-w-7xl mx-auto px-6 sm:px-10 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Potencia real",
              desc: "Incrementos medibles: hasta 33% HP y 40% Nm.",
              icon: <FiTrendingUp />,
            },
            {
              title: "Motor intacto",
              desc: "No reemplazamos piezas ni abrimos el motor.",
              icon: <FiShield />,
            },
            {
              title: "Conducción superior",
              desc: "Respuesta más ágil y consumos optimizados.",
              icon: <FiZap />,
            },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-xl glass"
            >
              <div className="h-10 w-10 rounded-md bg-[var(--ps-red)]/20 border border-white/10 grid place-items-center mb-4 text-[var(--ps-red)]">
                {f.icon}
              </div>
              <h3 className="text-xl font-semibold mb-1">{f.title}</h3>
              <p className="text-white/80">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="galeria" className="max-w-7xl mx-auto px-6 sm:px-10 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            "/imagenes_toyota/performancesolutionsco_467434838_18349489189133531_5999290847518167146_n.jpg",
            "/imagenes_toyota/performancesolutionsco_496630742_18370694236133531_7117093942512398726_n.jpg",
            "/imagenes_toyota/performancesolutionsco_482603491_18362844622133531_4366214000428153555_n.jpg",
          ].map((src, idx) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
                             className="relative h-80 sm:h-96 rounded-xl overflow-hidden"
            >
              <Image src={src} alt="Toyota camioneta" fill className="object-cover" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 opacity-30 bg-[radial-gradient(600px_200px_at_50%_-20%,var(--ps-red),transparent)]" />
        <div className="max-w-5xl mx-auto px-6 sm:px-10 pb-28">
          <div className="glass rounded-2xl p-8 sm:p-10 text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold">Listo para sentir la diferencia</h2>
            <p className="mt-3 text-white/80">Agenda tu reprogramación hoy mismo en Medellín y el Valle de Aburrá.</p>
            <div className="mt-6 flex justify-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-medium bg-[var(--ps-red)] text-white hover:brightness-110 transition shadow-lg"
              >
                Programar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Performance Solutions · Medellín, Colombia
      </footer>
    </div>
  );
}
