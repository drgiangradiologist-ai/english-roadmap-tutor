"use client";
import { useState } from "react";
import { ILLUSTRATIONS } from "@/content/vocab-b2/illustrations";

/** Photo from `image`; when there is none or it fails to load, the 3D picture of the emoji, or the emoji itself. */
export function Picture({ emoji, image, className, textClass = "text-7xl" }: { emoji: string; image?: string; className: string; textClass?: string }) {
  const [failed, setFailed] = useState(false);
  const picture = ILLUSTRATIONS[emoji];
  if (image && !failed) {
    // eslint-disable-next-line @next/next/no-img-element -- any https host may be used; next/image needs a fixed list
    return <img src={image} alt="" draggable={false} className="h-full w-full rounded-3xl object-cover" onError={() => setFailed(true)} />;
  }
  // eslint-disable-next-line @next/next/no-img-element -- small bundled file, already the right size
  if (picture) return <img loading="lazy" src={picture.src} width={picture.width} height={picture.height} alt="" draggable={false} className={`object-contain drop-shadow-lg ${className}`} />;
  return <span aria-hidden className={textClass}>{emoji}</span>;
}
