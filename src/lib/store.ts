"use client";

import { useSyncExternalStore } from "react";
import { getProduct, type Product } from "@/data/products";

/* Bolsa de compra guardada en este navegador, más el panel que está abierto. */

export interface CartItem {
  slug: string;
  variant?: string;
  quantity: number;
}

export type PanelName = "bolsa" | "busqueda" | "menu" | null;

const KEY = "silvia-salas:bolsa";
const EMPTY: CartItem[] = [];
const MAX = 20;

let items: CartItem[] | null = null;
let panel: PanelName = null;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((listener) => listener());

function isItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.slug === "string" &&
    getProduct(item.slug) !== undefined &&
    Number.isInteger(item.quantity) &&
    (item.quantity as number) > 0 &&
    (item.variant === undefined || typeof item.variant === "string")
  );
}

function read(): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isItem) : [];
  } catch {
    return [];
  }
}

const snapshot = () => (items ??= read());

function write(next: CartItem[]) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Sin almacenamiento (modo privado): la bolsa dura lo que dure la visita.
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    items = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const same = (a: CartItem, slug: string, variant?: string) => a.slug === slug && a.variant === variant;

export const cart = {
  add(slug: string, variant?: string) {
    const current = snapshot();
    const found = current.some((item) => same(item, slug, variant));
    write(
      found
        ? current.map((item) =>
            same(item, slug, variant) ? { ...item, quantity: Math.min(MAX, item.quantity + 1) } : item,
          )
        : [...current, { slug, variant, quantity: 1 }],
    );
  },
  setQuantity(slug: string, variant: string | undefined, quantity: number) {
    write(
      snapshot().flatMap((item) => {
        if (!same(item, slug, variant)) return [item];
        return quantity < 1 ? [] : [{ ...item, quantity: Math.min(MAX, quantity) }];
      }),
    );
  },
  clear: () => write([]),
};

export const openPanel = (name: PanelName) => {
  panel = name;
  emit();
};

/** Cierra solo si el panel indicado sigue siendo el abierto. */
export const closePanel = (name: PanelName) => {
  if (panel === name) openPanel(null);
};

export const useCart = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);
export const usePanel = () =>
  useSyncExternalStore(
    subscribe,
    () => panel,
    () => null,
  );

export interface CartLine extends CartItem {
  product: Product;
}

export const toLines = (cartItems: CartItem[]): CartLine[] =>
  cartItems.flatMap((item) => {
    const product = getProduct(item.slug);
    return product ? [{ ...item, product }] : [];
  });
