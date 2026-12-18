# Puente Colgante — Actualización v8

## Cómo instalar (5 minutos)

1. **Borrá** del proyecto:
   - la carpeta `src/`
   - la carpeta `public/`
   - el archivo `tailwind.config.mjs` (con Tailwind v4 no se usa; los colores están en `src/styles/global.css`)
2. **Descomprimí** este zip (si `vidcer2.mp4` te sirve, guardalo antes fuera del proyecto) en la raíz del proyecto (reemplaza `astro.config.mjs` y crea `src/` y `public/` nuevos).
3. No hay dependencias nuevas: `package.json` queda igual. Corré `npm run dev` y listo.
4. Commit + push → Vercel redeploya solo.

> El video original `vidcer2.mp4` (37 MB) ya no va en el proyecto. Guardalo aparte si lo querés: de ahí salieron los 4 clips de variedades (~250 KB cada uno).

## Novedades v8

- Hero tríptico más liviano: sin etiquetas de columna ni columna de datos, bajada de una línea y un degradado suave detrás del texto para que se lea mejor.

## Novedades v7

- Hero definitivo: **tríptico** (rama · chacra · cosecha a pantalla completa). Se borraron las otras variantes y sus videos.
- Nuevo componente **`src/components/ui/SelloGiratorio.astro`**: sello circular con texto que gira y un centro (video, imagen o logo).
  - En *Identidad*, reemplaza al cartel "Desde 2000": "VALLE DEL CHUBUT · DESDE 2000 · EL SABOR DE TRELEW" con video de cerezas.
  - En *ChocoCerezas*: "CHOCOCEREZAS · HECHAS EN TRELEW · PUENTE COLGANTE" con el logo.
  - Para sumarlo en otro lado: `<SelloGiratorio texto="..." video="/videos/hero-cerezas.mp4" class="absolute ... size-36" />` (o `src="/img/..."`, o `imagen={importDeAssets}`; `fondo="transparente"` para usarlo sobre fotos).

## Dónde se edita todo

**`src/data/site.ts`** concentra los datos del sitio:

- `whatsapp` y `email` → completalos y se activan solos los botones de WhatsApp, el envío del formulario y los links del footer.
- `temporadaTexto` y `mesesTemporada` → texto de temporada y meses en que se muestra "Temporada activa".
- `PUNTOS_VENTA` → ciudades y puntos (cada uno con su link "Cómo llegar").
- `VARIEDADES`, `ETAPAS` (línea de tiempo) y `FAQS`.

Cambiá también el `site` de `astro.config.mjs` y las URLs de `public/robots.txt` y `public/sitemap.xml` cuando tengan dominio propio.

## Estructura

```
src/
├── assets/            fotos optimizadas automáticamente por Astro (WebP + srcset)
│   ├── fotos/
│   └── instagram/
├── components/
│   ├── ui/            Icon.astro, IconReact.tsx, SectionHeading.astro
│   ├── layout/        Header (transparente → sólido al scrollear, menú mobile), Footer
│   ├── home/          Hero, Stats (cinta de ciudades), Identidad, QuehacemosCards,
│   │                  TimelineProcess.tsx, Variedades, MapaPuntosVenta.tsx, Exportacion, CTAFinal
│   ├── nosotros/      HeroNosotros, Historia, Familia, Valle, Productores, Filosofia
│   └── contacto/      HeroContacto, ContactoClientes, FormularioDistribuidores.tsx, FAQ, MapaChacra
├── data/              site.ts (datos), icons.ts (íconos), mapa-mundo.ts (mapa de puntos)
├── layouts/           BaseLayout (SEO, Open Graph, JSON-LD, animaciones al scroll)
├── pages/             index, nosotros, contacto, 404
└── styles/global.css  tokens de marca, tipografía, botones, animaciones
public/
├── fonts/             Playfair Display + Inter (self-hosted, licencia OFL)
├── videos/            hero, chacra y 4 clips de variedades (+ posters)
├── img/               logo optimizado
├── og-image.jpg       imagen al compartir el link
└── favicons, robots.txt, sitemap.xml
```

## Pendiente antes de publicar con el cliente

- [ ] Confirmar con Julio las descripciones de las 4 variedades (los nombres salen de su video).
- [ ] Confirmar los meses de temporada (hoy: diciembre a febrero).
- [ ] WhatsApp y email comerciales → `src/data/site.ts`.
- [ ] Conectar el formulario a Web3Forms / Formspree (hoy, sin WhatsApp ni email cargados, funciona en modo demo).
- [ ] Ubicación exacta de la chacra para el mapa (`MapaChacra.astro`).
- [ ] Quién es "Paco" (la cita del Río Chubut) y si se puede nombrar.
- [ ] Países concretos de exportación y certificaciones, si tienen.
