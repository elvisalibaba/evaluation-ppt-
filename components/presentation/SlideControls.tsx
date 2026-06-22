"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function SlideControls({ previous, next }: { previous?: string; next?: string }) {
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") && next) {
        event.preventDefault();
        router.push(next);
      }

      if ((event.key === "ArrowLeft" || event.key === "PageUp") && previous) {
        event.preventDefault();
        router.push(previous);
      }

      if (event.key.toLowerCase() === "p") {
        window.print();
      }

      if (event.key.toLowerCase() === "f") {
        void toggleFullscreen();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, previous, router]);

  return (
    <nav className="slide-controls no-print" aria-label="Navigation de la présentation">
      {previous ? (
        <Link href={previous} className="control-button" aria-label="Diapositive précédente" title="Diapositive précédente">
          ←
        </Link>
      ) : (
        <span className="control-placeholder" />
      )}

      <button type="button" className="control-button" onClick={() => window.print()} aria-label="Exporter PDF" title="Exporter PDF">
        PDF
      </button>

      <button type="button" className="control-button" onClick={() => void toggleFullscreen()} aria-label="Plein écran" title="Plein écran">
        ⛶
      </button>

      {next ? (
        <Link href={next} className="control-button" aria-label="Diapositive suivante" title="Diapositive suivante">
          →
        </Link>
      ) : (
        <span className="control-placeholder" />
      )}
    </nav>
  );
}

async function toggleFullscreen() {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen?.();
    return;
  }

  await document.exitFullscreen?.();
}
