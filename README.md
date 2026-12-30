# Silvia Salas Joyería

Web de la marca: inicio editorial, catálogo con filtros y búsqueda, ficha por joya y pedidos por WhatsApp.
Next.js 16, React 19, TypeScript, Tailwind CSS 4 y Motion.

## Ponerla en marcha

```bash
npm install
npm run dev      # desarrollo, en http://localhost:3000
npm run build    # versión de producción
npm start        # sirve la versión de producción
```

Antes de publicar, copia `.env.example` como `.env.local` y pon tu dominio en `NEXT_PUBLIC_SITE_URL`.
Lo usan el SEO, el sitemap y los enlaces a joyas de los mensajes de WhatsApp.

## Qué editar

| Quiero cambiar… | Archivo |
| --- | --- |
| WhatsApp, Instagram, Facebook, descripción | `src/data/site.ts` |
| Pulseras: nombre, precio, cierre y diseño | `src/data/pulseras.ts` y las fotos en `public/pulseras/` |
| Collares: nombre, precio y diseño | `src/data/collares.ts` y las fotos en `public/collares/` |
| Sets: nombre, precio y opciones | `src/data/sets.ts` y las fotos en `public/sets/` |
| Otras joyas (de muestra) | `src/data/products.ts` |
| Categorías y sus fotos | `src/data/categories.ts` |
| Piezas destacadas del inicio | `src/components/home/featured.tsx` |
| Políticas | `src/app/politicas/` |
| Colores y tipografías | `src/app/globals.css` y `src/app/layout.tsx` |

### Añadir una joya

1. Copia sus fotos en `src/assets/photos/` (verticales 4:5, de unos 1500 px de ancho).
2. Impórtalas en `src/data/products.ts` y añade un bloque a `products`.
3. `price` es un número en soles (`129.9`) o `null` para mostrar «Precio a consultar».

## Pendiente antes de publicar

- **Catálogo de muestra.** Las pulseras, los collares y los sets son reales. Los demás nombres, textos y fotos son de ejemplo. Esas fotos son de
  Unsplash (licencia gratuita) y no corresponden a piezas de la marca: hay que sustituirlas.
- **Precios y disponibilidad.** Todas las piezas figuran «a consultar».
- **Tipografías.** El manual usa Qeilab y Cocogoose, que son de pago. Se usan Italiana y Urbanist, libres
  y cercanas. Con las licencias, se cambian en `src/app/layout.tsx`.
- **Políticas.** Faltan plazos de entrega, medios de pago y cambios.

## Publicación

Cada cambio que llega a `main` se publica solo en GitHub Pages (`.github/workflows/publicar.yml`).

Mientras el catálogo sea de muestra, la web pide a los buscadores que no la indexen. Cuando las joyas
sean reales, borra la línea `NEXT_PUBLIC_PREVIEW` de ese archivo.
