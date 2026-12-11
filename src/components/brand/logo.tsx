import type { CSSProperties } from "react";
import {
  HEART_FACETS,
  HEART_VIEWBOX,
  JOYERIA_PATH,
  JOYERIA_STROKE,
  JOYERIA_VIEWBOX,
  SPARKLE_PATH,
  WORDMARK_LETTERS,
  WORDMARK_VIEWBOX,
} from "./logo-paths";

const box = (v: { x: number; y: number; w: number; h: number }) => `${v.x} ${v.y} ${v.w} ${v.h}`;

/** «SILVIA SALAS». Con `animated`, cada letra sube desde su propia línea base. */
export function Wordmark({ className, animated }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox={box(WORDMARK_VIEWBOX)} className={className} fill="currentColor" aria-hidden="true">
      {WORDMARK_LETTERS.map(({ d, x }, i) => (
        <g key={x + d.length} transform={`translate(${x})`}>
          <path
            d={d}
            fillRule="evenodd"
            className={animated ? "letra" : undefined}
            style={animated ? ({ "--i": i } as CSSProperties) : undefined}
          />
        </g>
      ))}
    </svg>
  );
}

export function JoyeriaText({ className }: { className?: string }) {
  return (
    <svg
      viewBox={box(JOYERIA_VIEWBOX)}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={JOYERIA_STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={JOYERIA_PATH} />
    </svg>
  );
}

/** Corazón facetado del logotipo, con sus dos destellos opcionales. */
export function HeartMark({ className, sparkles }: { className?: string; sparkles?: boolean }) {
  const viewBox = sparkles ? "0 -115 588 660" : `0 0 ${HEART_VIEWBOX.w} ${HEART_VIEWBOX.h}`;
  return (
    <svg viewBox={viewBox} className={className} fill="currentColor" aria-hidden="true">
      {HEART_FACETS.map((d) => (
        <path key={d.slice(0, 24)} d={d} />
      ))}
      {sparkles && (
        <>
          <path d={SPARKLE_PATH} transform="translate(512 -69)" />
          <path d={SPARKLE_PATH} transform="translate(156 498)" />
        </>
      )}
    </svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="-38 -38 76 76" className={className} fill="currentColor" aria-hidden="true">
      <path d={SPARKLE_PATH} />
    </svg>
  );
}

/** Logotipo horizontal de la cabecera y el pie. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`flex flex-col items-center ${className ?? ""}`}>
      <Wordmark className="w-full" />
      <JoyeriaText className="mt-[6%] w-[34%]" />
    </span>
  );
}
