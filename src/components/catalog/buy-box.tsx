"use client";

import { useState } from "react";
import { BagIcon, WhatsAppIcon } from "@/components/brand/icons";
import type { Product } from "@/data/products";
import { flyToBag } from "@/lib/fly";
import { cart, openPanel } from "@/lib/store";
import { messages, whatsappUrl } from "@/lib/whatsapp";

type Props = { product: Pick<Product, "slug" | "name" | "variants" | "availability"> };

export function BuyBox({ product }: Props) {
  const [variant, setVariant] = useState(product.variants?.options[0]);
  const soldOut = product.availability === "agotado";

  return (
    <div>
      {product.variants && (
        <fieldset className="mb-8">
          <legend className="mb-3">{product.variants.name}</legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.options.map((option) => (
              <label
                key={option}
                className="grid min-h-11 min-w-12 place-items-center border border-tinta/25 px-4 text-[0.9375rem] transition-colors duration-300 hover:border-tinta has-checked:border-tinta has-checked:bg-rubor has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
              >
                <input
                  type="radio"
                  name="variante"
                  value={option}
                  checked={variant === option}
                  onChange={() => setVariant(option)}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
        {!soldOut && (
          <button
            type="button"
            className="btn btn-rosa flex-1"
            onClick={(event) => {
              flyToBag(event.currentTarget);
              cart.add(product.slug, variant);
              setTimeout(() => openPanel("bolsa"), 750);
            }}
          >
            <BagIcon className="size-5" /> Añadir a la bolsa
          </button>
        )}
        <a
          href={whatsappUrl(
            soldOut
              ? messages.availability(product.name, product.slug)
              : messages.product(product.name, product.slug),
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-claro flex-1"
        >
          <WhatsAppIcon className="size-5" /> {soldOut ? "Preguntar cuándo vuelve" : "Consultar por WhatsApp"}
        </a>
      </div>
    </div>
  );
}
