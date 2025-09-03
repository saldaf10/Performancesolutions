import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

export const revalidate = 0; // always read directory at request time in dev

function getImages() {
  const dir = path.join(process.cwd(), "public", "imagenes_toyota");
  if (!fs.existsSync(dir)) return [] as string[];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f) && !f.toLowerCase().includes('logo'))
    .map((f) => `/imagenes_toyota/${f}`);
}

export default function Galeria() {
  const images = getImages();
  return (
    <main className="max-w-7xl mx-auto px-6 sm:px-10 py-14">
      <h1 className="text-4xl font-semibold">Galería</h1>
      <p className="text-white/80 mt-2">Tus resultados, nuestra pasión. Esta galería se actualiza automáticamente con las imágenes en la carpeta <code className="px-1 py-0.5 bg-white/10 rounded">public/imagenes_toyota</code>.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8" id="galeria">
        {images.length === 0 && (
          <p className="text-white/70">No hay imágenes aún. Agrega archivos a <code className="px-1 py-0.5 bg-white/10 rounded">public/imagenes_toyota</code>.</p>
        )}
        {images.map((src) => (
          <div key={src} className="relative h-80 sm:h-96 rounded-xl overflow-hidden">
            <Image src={src} alt="Galería Performance Solutions" fill className="object-cover" />
          </div>
        ))}
      </div>
    </main>
  );
}


