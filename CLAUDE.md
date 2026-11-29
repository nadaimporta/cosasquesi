# Cosas que sí — CLAUDE.md

Contexto técnico del proyecto para trabajar aquí con Claude Code. (Trasladado
desde `Documentación/resumen-tecnico.txt`, mayo 2026.)

## Qué es

Site de productos curados con enlaces de afiliado a Amazon. El contenido
(productos) se gestiona desde Notion sin tocar código. Público en
cosasquesi.com, deployado en Vercel.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS 3
- `@notionhq/client` 2 (SDK oficial de Notion)
- `@vercel/analytics` (analytics sin cookies)
- Fuentes: Geist (sans) + Playfair Display (serif), desde Google Fonts
- Repo: github.com/nadaimporta/cosasquesi (privado)

## Estructura de carpetas relevante

```
src/
  app/                      → rutas (App Router de Next.js)
    page.tsx                → homepage, lista todos los productos
    productos/[slug]/       → página de producto individual
    categorias/[categoria]/ → productos filtrados por categoría
    colecciones/[slug]/     → colecciones editoriales
    sobre-nosotros/         → página estática
    aviso-legal/            → página estática
  components/
    products/               → ProductCard, ProductGrid, ProductFilter
    collections/            → CollectionCard, CollectionGrid
    layout/                 → Header, Footer, AffiliateDisclosure
    ui/                     → FadeIn, Grain, CursorGlow, ClickSound, etc.
  lib/
    notion.ts               → conexión a Notion, mapeo de datos
    products.ts             → helpers para obtener productos
    collections.ts          → helpers para colecciones
    affiliate.ts            → construcción de URLs de afiliado Amazon
    amazon-image.ts         → scraping de imagen desde Amazon (fallback)
    categories.ts           → mapa de categorías
    types.ts                → tipos TypeScript (Product, Collection, etc.)
  data/collections/         → JSONs de colecciones editoriales (estáticas)
```

## Cómo fluyen los datos

1. Los productos viven en una base de datos de Notion:
   "Productos — Cosas que sí" (ID: `00c704accd9e45c9a1c29f0cc90b67bd`).

2. Campos principales por producto:
   - Nombre (título)
   - Marca (texto)
   - ASIN (código Amazon, 10 caracteres — de la URL amazon.es/dp/XXXXXXXXXX)
   - Categoría (select): tech, hogar, workspace, carry, libros, comics,
     lifestyle, relojes, viaje, moda, hedonismos
   - Tags (multi-select)
   - Precio (número, euros)
   - Descripción (texto largo)
   - Slug (texto, sin espacios — define la URL del producto)
   - Imagen URL (URL — si se deja vacía, intenta scrapearse de Amazon via ASIN)
   - Publicado (checkbox — solo aparece en la web si está marcado)
   - Me flipa (checkbox — aparece en homepage con badge especial)
   - Fecha publicación (fecha) — define el orden: los más recientes salen
     primero. Rellenarla siempre; sin fecha, el producto sale al final.

3. En cada request, Next.js llama a Notion via su SDK oficial y mapea los
   datos al tipo `Product`. Solo se devuelven los que tienen `Publicado = true`.

4. Los enlaces a Amazon llevan el tag de afiliado (`jesusterres-21`) añadido
   automáticamente por `affiliate.ts`:
   `https://www.amazon.es/dp/{ASIN}?tag=jesusterres-21&linkCode=as2`
   Si el producto no tiene ASIN, se usa el campo URL como enlace directo.

5. Las colecciones editoriales (Escritorio minimalista, Home Office Goals,
   Everyday Carry) son JSONs estáticos en `src/data/collections/`, no vienen
   de Notion.

## Imágenes

- Lo ideal: rellenar "Imagen URL" en Notion con la URL directa de Amazon
  (clic derecho sobre la foto del producto → Copiar dirección de imagen).
- Fallback automático: si no hay Imagen URL, `amazon-image.ts` intenta
  scrapear la imagen de amazon.es usando el ASIN. Amazon suele bloquearlo,
  así que se recomienda siempre poner la URL manualmente.
- Timeout: el scraping tiene un límite de 5 segundos para no bloquear el
  render de la página.
- Next.js sirve todas las imágenes externas optimizadas (`remotePatterns: "*"`).
- Algunos productos tienen padding personalizado por slug en `ProductCard.tsx`
  para que la imagen quede bien encuadrada (ej. Köln Concert: `p-[15%]`).

## Variables de entorno

Archivo: `.env.local` (no se sube a git)

```
NOTION_API_KEY=secret_...          # API key de la integración de Notion
NOTION_PRODUCTS_DATABASE_ID=...    # ID de la base de datos de productos
NEXT_PUBLIC_AMAZON_AFFILIATE_TAG=jesusterres-21 # tag de afiliado Amazon
```

En Vercel estas variables están configuradas en el panel del proyecto.

## Despliegue (producción)

- Vercel conectado al repo de GitHub (`nadaimporta/cosasquesi`, rama `main`).
- Cada push a `main` dispara un deploy automático en Vercel.
- El dominio cosasquesi.com apunta a Vercel.
- Analytics: `@vercel/analytics`, sin cookies, integrado en el layout.

## Caché / revalidación

- La homepage tiene `export const revalidate = 60` → Next.js regenera la
  página en background cada 60 segundos (ISR). Los cambios en Notion pueden
  tardar hasta 1 minuto en aparecer en producción sin necesidad de redeploy.
- En la práctica, para ver cambios inmediatos en producción basta con hacer
  un push vacío o redeploy manual desde el panel de Vercel.
- En desarrollo (`npm run dev` en localhost:3000 o :3001), los datos se
  obtienen frescos de Notion en cada recarga.

## Cómo trabajamos

**Reparto:** Notion guarda los productos y todo el contenido (se sincroniza
solo y se puede usar desde el móvil). GitHub guarda el código y estos
documentos (pull al empezar, push al acabar). Vercel despliega solo desde `main`.

### Añadir un producto, de la idea a la web
1. **Elegir.** Jesús marca "Elegido" en la tabla
   [Candidatos Cosas que sí](https://app.notion.com/p/f5b9d8add2554430987cd7c6bea8d6a5).
   Desde el móvil puede dejar una fila nueva sin Grupo (el buzón): Claude la
   recoge al empezar la sesión.
2. **Enlace.** Amazon: solo el ASIN (la web monta el enlace con el tag
   `jesusterres-21`). Otra tienda: enlace de seguimiento en el campo URL.
3. **Ficha en borrador** (Claude), en "Productos — Cosas que sí", con Publicado
   sin marcar: nombre, marca, categoría, tags, precio, slug y descripción.
4. **Imagen** (Claude), desde la página del producto. Comprobar que sea una
   buena foto, no la de un ejemplar usado.
5. **Subtitular:** lo escribe Jesús en Notion. Si está vacío, no se muestra.
6. **Precio y stock** en Amazon. Si aparece "No disponible", no publicar.
7. **Verlo con el diseño real:** `SHOW_DRAFTS=true` en `.env.local` y
   `npm run dev` enseñan los borradores con la etiqueta "Borrador" (solo en
   local, nunca en producción). Si una imagen se ve grande, se ajusta su
   encuadre por slug en `ProductCard.tsx` y `productos/[slug]/page.tsx`: es un
   cambio de código, con commit y push.
8. **Publicar:** Jesús pone Fecha publicación (define el orden) y marca
   Publicado. La web lo recoge en ~1 minuto, sin deploy. Después, Claude
   comprueba en cosasquesi.com que la ficha responde y enlaza bien.

### Cómo se escriben los textos
- **Descripción** (la escribe Claude): neutra, dos o tres frases, qué es y para
  qué sirve. Los hechos salen de la web oficial del fabricante o de la
  editorial (si no se puede abrir, de la ficha del vendedor, indicándolo). Los
  textos de Jesús sirven para saber qué destacar, no como fuente; si la fuente
  los contradice, manda la fuente y se le avisa. Parafrasear, nunca copiar la
  sinopsis; no inventar datos; sin "yo" ni opiniones. Modelo (AeroPress Go):
  «Presión manual, café sin amargor en 2 minutos y todo el kit (émbolo, filtros
  y cuchara) encaja dentro de su propia taza. Mochila, oficina o camping: buen
  café sin prisas ni enchufes.»
- **Subtitular** (campo `Subtitular`, lo escribe siempre Jesús): la frase
  personal. Claude no la rellena ni la propone. Se muestra en la ficha en serif
  cursiva, encima de la descripción. Ejemplo: «El momento del café es el mejor
  momento del día y no se hable más, yo hace tiempo que no salgo de casa sin mi
  Go.» Rasgos vistos hasta ahora: empieza en un detalle concreto, mezcla frase
  larga y corta, cierra hablado y sin moraleja, firma el objeto como propio
  ("mi Go"). Se evita el vocabulario de autoayuda y los llamados a comprar.

### Entre los dos Macs (Lobo y Playa)
- Se trabaja desde los dos, también el código. Los hilos de Claude no se
  comparten.
- **Claude, al empezar cada sesión:** `git pull --rebase` (avisar si hay
  cambios sin subir o conflictos) y mirar el buzón.
- **Claude, al terminar o cuando Jesús vaya a cambiar de Mac:** `git status` y,
  si hay cambios, proponer commit y push. Commits pequeños, directos a `main`.
  Si hay conflicto al hacer pull, parar y avisar; no resolverlo a ciegas.
- `.env.local` y `SHOW_DRAFTS=true` no viajan por GitHub: se ponen a mano en
  cada Mac.

### Cambios de código
Editar en `src/`, verificar con `npm run dev`, y `git add` + `git commit` +
`git push` (Vercel despliega solo en 1-2 minutos).

### Plan en curso: más productos y afiliación (a 29 de noviembre de 2026)
- **Hecho:** 4 fichas publicadas (Braun BC02, Para los míos, Mona, Mungyo);
  tabla de 47 candidatos sacados de las guías de Claves; Amazon Afiliados con
  la información fiscal enviada; ShopMy aceptado (cuenta a nombre de Jesús);
  Awin revisado (solo Sézane, Dyson, Fnac y Casa del Libro tienen programa en
  España).
- **Pendiente:**
  - Tradedoubler: cuenta creada pero sin email de activación; soporte sin
    respuesta.
  - Braun BC02: "No disponible" en Amazon; decidir si se deja o se quita.
  - Subtitulares de las 4 fichas publicadas.
  - Borradores de los candidatos: 36 con enlace (faltan imágenes) y 6 de la
    guía de 2025 sin enlace.
  - Probar en ShopMy los 4 publicados sin afiliación (Frédéric Malle, Setago,
    Zubi, Raventós) y apuntar si hay comisión.
- **Decisiones abiertas de Jesús:** cómo contar la afiliación (la guía de 2023
  decía que no eran enlaces de afiliado); dejar el Showroom fuera (descuentos
  para suscriptores); ShopMy a nombre personal o de la SC (consultar al gestor).

## Notas

- El campo "Me flipa" es el equivalente a un staff pick: aparece en la
  homepage con un badge especial y está pensado para destacar lo mejor.
- El slug define la URL pública: `cosasquesi.com/productos/{slug}`.
  Usar solo minúsculas y guiones, sin espacios ni caracteres especiales.
- Las colecciones no tienen backend en Notion; si se quieren editar hay que
  tocar los JSONs en `src/data/collections/`.
