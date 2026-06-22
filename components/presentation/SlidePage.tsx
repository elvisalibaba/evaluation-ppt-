import Image from "next/image";
import Link from "next/link";
import { SlideControls } from "./SlideControls";
import { SlideVisual } from "./SlideVisual";
import { presentationMeta, slides, type SlideContentBlock, type SlideData } from "@/data/slides";

type ContentSection = {
  heading?: string;
  blocks: Exclude<SlideContentBlock, { type: "heading" }>[];
};

export function SlidePage({ slide }: { slide: SlideData }) {
  const index = slides.findIndex((item) => item.path === slide.path);
  const previous = index > 0 ? slides[index - 1].path : undefined;
  const next = index < slides.length - 1 ? slides[index + 1].path : undefined;
  const progress = `${((index + 1) / slides.length) * 100}%`;

  return (
    <main className={`presentation-shell tone-${slide.tone}`}>
      <DeckTopbar slide={slide} />

      <section className="slide-stage" aria-label={slide.sourceHeading}>
        {slide.layout === "cover" ? <CoverSlide slide={slide} /> : <ContentSlide slide={slide} />}
      </section>

      <aside className="slide-rail no-print" aria-label="Liste des diapositives">
        {slides.map((item) => (
          <Link key={item.path} href={item.path} className={item.path === slide.path ? "active" : ""} aria-label={item.sourceHeading}>
            {item.number}
          </Link>
        ))}
      </aside>

      <div className="deck-progress no-print" aria-hidden="true">
        <span style={{ width: progress }} />
      </div>

      <SlideControls previous={previous} next={next} />
    </main>
  );
}

function DeckTopbar({ slide }: { slide: SlideData }) {
  return (
    <header className="deck-topbar no-print">
      <Link href="/slides/01" className="brand-lockup" aria-label="Retour à la première diapositive">
        <span className="brand-mark">
          <Image src="/images/pnc-hero.png" alt="Police R.D.C." width={44} height={52} priority={slide.number === "01"} />
        </span>
        <span>
          <strong>{presentationMeta.institution}</strong>
          <small>{presentationMeta.project}</small>
        </span>
      </Link>
      <div className="deck-counter" aria-label={`${slide.number} sur ${slides.length}`}>
        <span>{slide.number}</span>
        <small>/ {String(slides.length).padStart(2, "0")}</small>
      </div>
    </header>
  );
}

function CoverSlide({ slide }: { slide: SlideData }) {
  const lines = slide.blocks.filter((block): block is Extract<SlideContentBlock, { type: "line" }> => block.type === "line");

  return (
    <article className="slide-card cover-card">
      <div className="flag-stripe" />
      <div className="cover-grid" />

      <section className="cover-identity">
        <Image src="/images/pnc-hero.png" alt="Police R.D.C." width={156} height={182} priority />
        <div>
          <p>{presentationMeta.institution}</p>
          <strong>{presentationMeta.ministry}</strong>
        </div>
      </section>

      <section className="cover-main">
        <p className="slide-kicker">{slide.sourceHeading}</p>
        <h1>{slide.title}</h1>
        <div className="cover-details">
          {lines.map((line) => (
            <p key={line.text}>{line.text}</p>
          ))}
        </div>
      </section>

      <footer className="slide-footer">
        <span>{presentationMeta.project}</span>
        <span>{presentationMeta.year}</span>
        <span>{presentationMeta.presenter}</span>
      </footer>
    </article>
  );
}

function ContentSlide({ slide }: { slide: SlideData }) {
  const sections = groupContent(slide.blocks);

  return (
    <article className={`slide-card layout-${slide.layout}`}>
      <div className="flag-stripe" />
      <section className="slide-copy">
        <header className="slide-heading">
          <p className="slide-kicker">{slide.sourceHeading}</p>
          <h1>{slide.title}</h1>
        </header>

        {slide.layout === "divider" ? (
          <div className="divider-panel">
            <span>{slide.number}</span>
            <strong>{slide.title}</strong>
          </div>
        ) : (
          <div className={`content-sections content-${slide.layout}`}>
            {sections.map((section, index) => (
              <section className="content-section" key={`${section.heading ?? "section"}-${index}`}>
                {section.heading && <h2>{section.heading}</h2>}
                {section.blocks.map((block, blockIndex) => renderBlock(block, slide.layout, blockIndex))}
              </section>
            ))}
          </div>
        )}
      </section>

      <SlideVisual slide={slide} />

      <footer className="slide-footer">
        <span>{presentationMeta.project}</span>
        <span>{presentationMeta.year}</span>
        <span>{presentationMeta.presenter}</span>
      </footer>
    </article>
  );
}

function groupContent(blocks: SlideContentBlock[]) {
  const sections: ContentSection[] = [];
  let current: ContentSection = { blocks: [] };

  for (const block of blocks) {
    if (block.type === "heading") {
      if (current.heading || current.blocks.length > 0) {
        sections.push(current);
      }
      current = { heading: block.text, blocks: [] };
      continue;
    }

    current.blocks.push(block);
  }

  if (current.heading || current.blocks.length > 0) {
    sections.push(current);
  }

  return sections;
}

function renderBlock(block: Exclude<SlideContentBlock, { type: "heading" }>, layout: SlideData["layout"], index: number) {
  if (block.type === "paragraph") {
    return (
      <p className="content-paragraph" key={`${block.text}-${index}`}>
        {block.text}
      </p>
    );
  }

  if (block.type === "line") {
    return (
      <p className="line-chip" key={`${block.text}-${index}`}>
        {block.text}
      </p>
    );
  }

  return (
    <ul className={`content-list ${layout === "timeline" ? "timeline-list" : ""}`} key={`list-${index}`}>
      {block.items.map((item, itemIndex) => (
        <li key={item}>
          <span className="list-marker">{layout === "timeline" ? String(itemIndex + 1).padStart(2, "0") : ""}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
