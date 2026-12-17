import type { ImageRef } from "@/lib/types";
import { Photo } from "@/components/Photo";

/** Renders nothing until Blanca uploads photos. */
export function Gallery({ images }: { images: ImageRef[] }) {
  if (images.length === 0) return null;
  return (
    <section data-bg="graphite" className="band bg-graphite">
      <div className="container-site">
        <h2 className="h-section">
          Mis asesoradas en <span className="text-brand">acción</span>
        </h2>
        <div className="mt-6.5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {images.map((img) => (
            <Photo
              key={img.url}
              image={img}
              placeholder={img.alt}
              sizes="(min-width: 768px) 25vw, 50vw"
              className="aspect-square w-full rounded-[14px]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
