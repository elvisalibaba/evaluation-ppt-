import Image from "next/image";
import type { SlideData } from "@/data/slides";

export function SlideVisual({ slide }: { slide: SlideData }) {
  return (
    <aside className={`slide-visual visual-${slide.layout}`} aria-hidden="true">
      <div className="visual-scanline" />
      <div className="visual-nodes">
        {Array.from({ length: 12 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="visual-emblem">
        <Image src="/images/pnc-hero.png" alt="" width={132} height={154} priority={slide.number === "01"} />
      </div>
      <div className="visual-number">
        <strong>{slide.number}</strong>
        <span>{slide.title}</span>
      </div>
    </aside>
  );
}
