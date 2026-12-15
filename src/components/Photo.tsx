import Image from "next/image";
import type { CSSProperties } from "react";
import type { ImageRef } from "@/lib/types";

type Props = {
  image?: ImageRef;
  /** What the photo should show; displayed while there is no real photo yet. */
  placeholder: string;
  className?: string;
  sizes: string;
  priority?: boolean;
  /** Fill the positioned parent instead of using the image's own size. */
  fill?: boolean;
  style?: CSSProperties;
};

/** A Sanity photo, or a labeled placeholder until Blanca uploads one. */
export function Photo({ image, placeholder, className = "", sizes, priority, fill, style }: Props) {
  if (image) {
    return (
      <Image
        src={image.url}
        alt={image.alt}
        {...(fill ? { fill: true } : { width: image.width, height: image.height })}
        style={style}
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={placeholder}
      className={`grid place-items-center rounded-[20px] border-2 border-dashed border-[#555] bg-graphite-2 p-6 text-center text-[15px] text-[#aaa] ${className}`}
    >
      {placeholder}
    </div>
  );
}
