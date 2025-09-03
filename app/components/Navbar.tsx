"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { FiZap, FiGrid, FiHome, FiBookOpen } from "react-icons/fi";

const nav = [
  { href: "/", label: "Inicio", icon: <FiHome className="inline mr-1" /> },
  { href: "/como-funciona", label: "Cómo funciona", icon: <FiBookOpen className="inline mr-1" /> },
  { href: "/#beneficios", label: "Beneficios", icon: <FiZap className="inline mr-1" /> },
  { href: "/galeria", label: "Galería", icon: <FiGrid className="inline mr-1" /> },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b border-white/10 bg-black/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <LogoBox />
          <span className="font-semibold tracking-tight">Performance Solutions</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm hover:text-white/90 ${pathname === item.href ? "text-white" : "text-white/80"}`}
            >
              <span className="inline-flex items-center">{item.icon}{item.label}</span>
            </Link>
          ))}
          <a
            href={`https://wa.me/573023228746?text=${encodeURIComponent("Hola Performance Solutions, quiero programar una reprogramación para mi Toyota.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center rounded-full px-4 py-2 bg-[var(--ps-red)] text-white text-sm font-medium hover:brightness-110"
          >
            Programar repro
          </a>
        </nav>
      </div>
    </header>
  );
}

function LogoBox() {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className="h-8 w-8 rounded bg-[var(--ps-red)]" aria-label="Logo" />;
  }
  return (
    <Image
      src="/imagenes_toyota/logo.jpeg"
      alt="Performance Solutions"
      width={32}
      height={32}
      className="h-8 w-8 object-contain rounded"
      priority
      onError={() => setFailed(true)}
    />
  );
}


