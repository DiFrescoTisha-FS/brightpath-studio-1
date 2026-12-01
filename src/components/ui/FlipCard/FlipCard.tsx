// src/components/ui/FlipCard/FlipCard.tsx
import { Link } from 'react-router-dom';
import React, { useEffect, useId, useRef, useState } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';
import './FlipCard.css';
import BrightPathGradientTitle from '@/components/BrightPathGradientTitle';

// Define the type for a single bullet point object
interface BulletPoint {
  text?: string;
  list_item_text?: string;
  bullet_point?: string;
  bullet_text?: string;
}

interface FlipCardProps {
  mainHeading: string;
  subheading: string;
  backCardTitle: string;
  backCardButtonText: string;
  iconUrl: string;
  iconAlt: string;
  bulletPoints: BulletPoint[];
  frontCardDescription: string;
}

/**
 * One "Our Process" phase card (CLAUDE.md item 34).
 *
 * - The shown face is React state (`flipped`). A tap or click anywhere on a face toggles it, as do
 *   the "Explore this phase" / "Flip back" buttons (keyboard: Enter or Space).
 * - A mouse still flips on hover: pointer enter shows the back, pointer leave shows the front.
 *   Only `pointerType === 'mouse'` counts, so touch never triggers hover (no sticky hover), and
 *   there is no CSS :hover flip. Taps produce one `click`, the only toggle event, so a tap can't
 *   toggle twice.
 * - The hidden face is `aria-hidden`, its controls are taken out of the tab order, and it takes
 *   no pointer events (FlipCard.css), so a hidden "Let's Talk" can't be tapped.
 * - "Let's Talk" navigates without flipping the card (its click doesn't reach the face).
 */
/** Slightly after the 325ms visibility swap in FlipCard.css. */
const FACE_SWAP_MS = 340;

const FlipCard: React.FC<FlipCardProps> = ({
  mainHeading,
  subheading,
  backCardTitle,
  backCardButtonText,
  iconUrl,
  iconAlt,
  bulletPoints,
  frontCardDescription,
}) => {
  const [flipped, setFlipped] = useState(false);
  const frontButtonRef = useRef<HTMLButtonElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const backId = useId();
  const phaseName = [mainHeading, subheading].filter(Boolean).join(': ');

  const toggle = () => {
    // Keep keyboard focus on a visible control: if focus was inside this card, it follows the flip.
    moveFocus.current = Boolean(containerRef.current?.contains(document.activeElement));
    setFlipped((value) => !value);
  };

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    // The incoming face becomes visible halfway through the turn (FlipCard.css), and a hidden
    // element can't take focus, so wait for it; with reduced motion the swap is instant.
    // Retry briefly in case the style change lands a frame late.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = (flipped ? backButtonRef : frontButtonRef).current;
    let timer = 0;
    const started = Date.now();
    const tryFocus = () => {
      target?.focus({ preventScroll: true });
      if (target && document.activeElement !== target && Date.now() - started < 800) {
        timer = window.setTimeout(tryFocus, 40);
      }
    };
    timer = window.setTimeout(tryFocus, reduce ? 0 : FACE_SWAP_MS);
    return () => window.clearTimeout(timer);
  }, [flipped]);

  const onButton = (event: React.MouseEvent) => {
    event.stopPropagation();
    toggle();
  };

  return (
    <div
      ref={containerRef}
      className={`flip-card-container w-full mx-auto${flipped ? ' is-flipped' : ''}`}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setFlipped(true); }}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') setFlipped(false); }}
      // One handler for the whole card, so every tap toggles exactly once, whichever face the
      // browser hit-tests mid-turn (WebKit still hits the face that is turning away).
      onClick={toggle}
    >

      <div className="flip-card relative w-full h-full transition-transform duration-700 transform-style-3d">

        {/* FRONT SIDE OF CARD */}
        <div
          className="flip-card-front flip-card-face--front absolute w-full h-full backface-hidden p-3 sm:p-4 flex flex-col items-center justify-center"
          aria-hidden={flipped || undefined}
        >
          {/* Icon */}
          <div className="mb-1">
            <img
              src={iconUrl}
              /* WordPress often omits alt text for these phase icons, and React
                 drops the attribute entirely when the value is undefined. They
                 sit beside the phase title, so an empty alt is correct. */
              alt={iconAlt ?? ""}
              className="w-full max-w-[180px] h-8 sm:h-10 object-contain drop-shadow-lg"
            />
          </div>

          <div className="flex flex-col items-center justify-start">
            <BrightPathGradientTitle
              as="span"
              emphasis="none"
              textColor="text-foreground"
              className="card-heading text-center block">
              {mainHeading}
            </BrightPathGradientTitle>
            <BrightPathGradientTitle
              as="span"
              textColor="text-foreground"
              gradientWords={["Planning", "Prototyping", "Implementation", "Refining", "Deployment", "Support", "Updates"]}
              emphasis="solid"
              className="card-subheading tracking-wide text-center block">
              {subheading}
            </BrightPathGradientTitle>
            {frontCardDescription && (
              <p className="mt-1 services-body text-center card-text line-clamp-2">{frontCardDescription}</p>
            )}
          </div>

          <button
            ref={frontButtonRef}
            type="button"
            className="flip-card-cue flip-card-cue--front"
            aria-expanded={flipped}
            aria-controls={backId}
            tabIndex={flipped ? -1 : undefined}
            onClick={onButton}
          >
            <RotateCw aria-hidden="true" className="flip-card-cue__icon" />
            Explore this phase<span className="sr-only">: {phaseName}</span>
          </button>
        </div>

        {/* BACK SIDE OF CARD */}
        <div
          id={backId}
          className="flip-card-back flip-card-face--back absolute inset-0 backface-hidden p-3 sm:p-4 flex flex-col justify-between text-[#10192b] rotate-y-180 overflow-hidden"
          aria-hidden={!flipped || undefined}
        >
          <div
            className="absolute inset-0 z-0 opacity-10"
            style={{
              backgroundImage: `url('/images/back-texture-overlay.jpg')`,
              backgroundSize: "cover",
            }}
          />

          <div className="relative z-10">
            <h3 className="card-subheading text-center mb-2 text-[#10192b]">
              {backCardTitle}
            </h3>

            <ul className="space-y-3 list-disc list-inside text-[#10192b] card-text">
              {bulletPoints.slice(0, 3).map((point, index) => {
                const p = point;
                return (
                  <li key={index} className="card-text text-[#10192b]">
                    {p.text || p.list_item_text || p.bullet_point || p.bullet_text || ""}
                  </li>
                );
              })}
            </ul>

            <button
              ref={backButtonRef}
              type="button"
              className="flip-card-cue flip-card-cue--back card-text mt-1"
              tabIndex={flipped ? undefined : -1}
              onClick={onButton}
            >
              <RotateCcw aria-hidden="true" className="flip-card-cue__icon" />
              Flip back<span className="sr-only">: {phaseName}</span>
            </button>
          </div>

          {/* One control (it was a <button> inside a <Link>: two tab stops). Its click stops
              here, so following the link never flips the card. */}
          <Link
            to="/contact"
            className="flip-card-cta block text-center w-full mx-0 py-1.5 card-text relative z-10"
            tabIndex={flipped ? undefined : -1}
            onClick={(event) => event.stopPropagation()}
          >
            {backCardButtonText}
          </Link>
        </div>

      </div>
    </div>
  );
};

export default FlipCard;
