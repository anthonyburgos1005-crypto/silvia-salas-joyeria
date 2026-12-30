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
| Joyas: nombre, categoría, precio y modelos | `src/data/joyas.ts` y las fotos en `public/joyas/` |
| Categorías y sus apartados | `src/data/categories.ts` |
| Piezas destacadas del inicio | `src/data/portada.ts` |
| Políticas | `src/app/politicas/` |
| Colores y tipografías | `src/app/globals.css` y `src/app/layout.tsx` |

### Añadir una joya

1. Copia su foto en `public/joyas/` con un código nuevo (`251.jpg`, vertical 4:5, 1200 × 1500).
2. Copia un bloque de `src/data/joyas.ts` y cambia sus datos.
3. `precio` es un número en soles (`129.9`); sin él se muestra «Precio a consultar».

## Pendiente antes de publicar

- **Fotos de ambiente.** Las de la portada, Nosotros y Contacto son de Unsplash (licencia gratuita).
- **Precios y disponibilidad.** Todas las piezas figuran «a consultar».
- **Tipografías.** El manual usa Qeilab y Cocogoose, que son de pago. Se usan Italiana y Urbanist, libres
  y cercanas. Con las licencias, se cambian en `src/app/layout.tsx`.
- **Políticas.** Faltan plazos de entrega, medios de pago y cambios.

## Publicación

Cada cambio que llega a `main` se publica solo en GitHub Pages (`.github/workflows/publicar.yml`).

La web está abierta a los buscadores. Las categorías sin joyas quedan fuera hasta que tengan alguna.
Para ocultarla entera, añade `NEXT_PUBLIC_PREVIEW: "true"` a las variables de ese archivo.
