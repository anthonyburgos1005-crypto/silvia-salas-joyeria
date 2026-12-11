"use client";

import { useRef, useState, ViewTransition } from "react";
import Image from "next/image";
import type { Product } from "@/data/products";

/** En móvil se desliza; en escritorio las fotos se apilan y se amplían con un clic. */
export function Gallery({ product }: { product: Pick<Product, "slug" | "name" | "images"> }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (i: number) =>
    track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  return (
    <div>
      <ul
        ref={track}
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          setActive(Math.round(scrollLeft / clientWidth));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:block lg:space-y-6 lg:overflow-visible"
      >
        {product.images.map((image, i) => {
          const figure = (
            <div className="absolute inset-0">
              <Zoomable>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  quality={85}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: image.focus }}
                />
              </Zoomable>
            </div>
          );
          return (
            <li
              key={image.alt}
              className={`relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden bg-champagne ${
                i % 2 === 1 ? "lg:ml-auto lg:w-[72%]" : ""
              }`}
            >
              {i === 0 ? (
                <ViewTransition name={`joya-${product.slug}`} share="joya" default="none">
                  {figure}
                </ViewTransition>
              ) : (
                figure
              )}
            </li>
          );
        })}
      </ul>
      {product.images.length > 1 && (
        <div className="mt-4 flex justify-center gap-1 lg:hidden">
          {product.images.map((image, i) => (
            <button
              key={image.alt}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ver foto ${i + 1} de ${product.images.length}`}
              aria-current={active === i}
              className="grid h-11 w-12 place-items-center"
            >
              <span className={`h-0.5 w-full transition-colors duration-500 ${active === i ? "bg-rosa" : "bg-tinta/15"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Con ratón, un clic amplía la foto y el movimiento la recorre. */
function Zoomable({ children }: { children: React.ReactNode }) {
  const [zoomed, setZoomed] = useState(false);

  const aim = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.parentElement?.getBoundingClientRect();
    if (!box) return;
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    event.currentTarget.style.transformOrigin = `${x}% ${y}%`;
  };

  return (
    <div
      data-cursor={zoomed ? "Alejar" : "Ampliar"}
      className={`absolute inset-0 transition-transform duration-700 ease-seda ${zoomed ? "scale-[2]" : ""}`}
      onPointerUp={(event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        if (!zoomed) aim(event);
        setZoomed(!zoomed);
      }}
      onPointerMove={(event) => zoomed && aim(event)}
      onPointerLeave={() => setZoomed(false)}
    >
      {children}
    </div>
  );
}
