import { notFound } from "next/navigation";
import { SlidePage } from "./SlidePage";
import { slides } from "@/data/slides";

export function SlideRoute({ index }: { index: number }) {
  const slide = slides[index];

  if (!slide) {
    notFound();
  }

  return <SlidePage slide={slide} />;
}
