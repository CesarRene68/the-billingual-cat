# Nauticat Academy — Landing page

Landing page estática (HTML + CSS + JavaScript, sin frameworks ni build) para **Nauticat Academy**, clases de inglés online en vivo con el **Lic. Alex N.**

## Estructura

```
.
├── index.html                  Página completa (ES), SEO y JSON-LD
├── styles.css                  Sistema de diseño y estilos responsive
├── script.js                   Menú móvil, header, animaciones y video
├── assets/
│   ├── hero-1080.mp4           Video del hero para escritorio (15 s, loop)
│   ├── hero-720.mp4            Video del hero para móvil (15 s, loop)
│   ├── hero-poster.webp        Poster del video (WebP)
│   ├── hero-poster.jpg         Poster del video (JPEG, respaldo)
│   ├── og-image.jpg            Imagen para WhatsApp / redes (1200×630)
│   ├── apple-touch-icon.png    Icono para iOS
│   ├── favicon.svg             Favicon
│   ├── logo.svg                Logotipo (marca de gato)
│   ├── avatar-alex.svg         Placeholder ilustrado del profesor
│   └── fonts/manrope-latin.woff2
├── 18284-291012863.mp4         Video original (no se usa directamente)
├── 131161-749706760.mp4        Video original sin usar
└── 18003-287831405.mp4         Video original sin usar
```

## Ver la página en local

Con Python instalado:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000`.

> Abrir `index.html` con doble clic también funciona, pero un servidor local reproduce el video y las rutas de forma más fiable.

## Personalización

### 1. Foto real del profesor

Sustituye `assets/avatar-alex.svg` por una foto tuya. Dos opciones:

**Opción A — conservar el nombre del archivo (recomendado, cero cambios de código):**

1. Recorta la foto en cuadrado (por ejemplo 600×600 px).
2. Guárdala como `assets/avatar-alex.jpg` o `.webp`.
3. Actualiza las tres referencias en `index.html`:
   - Busca `assets/avatar-alex.svg` y reemplaza por `assets/avatar-alex.jpg`.
   - Hay 3 apariciones (hero, sección “Sobre mí” y CTA final).

**Opción B — reemplazar el SVG por un JPG manteniendo el nombre `avatar-alex.svg`:** no funciona; cambia la extensión y las referencias.

Recomendaciones de la foto: fondo limpio, buena luz, rostro visible, tono profesional y cercano. Evita fotos de stock de otra persona.

### 2. Número de WhatsApp

El número actual es **+52 1 56 1263 1458** y aparece como `5215612631458` dentro de las URLs `wa.me`. Para cambiarlo:

1. Busca `5215612631458` en `index.html`.
2. Reemplaza **todas** las apariciones por el nuevo número en formato internacional, sin `+`, sin espacios ni guiones (ej. `5215512345678`).
3. Actualiza también el teléfono visible del JSON-LD (`"+52 1 56 1263 1458"`).

Los textos de los mensajes van codificados en la URL (`?text=...`). Puedes editarlos, pero mantén el formato `%20` para espacios o usa texto sin acentos problemáticos.

### 3. Dominio y URLs absolutas

El dominio de ejemplo es `https://nauticatacademy.com/`. Si publicas en otro dominio:

1. Reemplaza todas las apariciones de `https://nauticatacademy.com/` en `index.html` (canonical, Open Graph, Twitter y JSON-LD).
2. Mantén las rutas de imagen terminadas en `/assets/...`.

### 4. Video del hero

Los videos actuales están recortados del original `18284-291012863.mp4` (segundos 15–30, sin audio, en loop). Si quieres usar otro video:

```bash
ffmpeg -i nuevo-video.mp4 -t 15 -an \
  -vf "scale=1920:1080:flags=lanczos,format=yuv420p" \
  -c:v libx264 -preset slow -crf 28 -movflags +faststart \
  assets/hero-1080.mp4

ffmpeg -i nuevo-video.mp4 -t 15 -an \
  -vf "scale=1280:720:flags=lanczos,format=yuv420p" \
  -c:v libx264 -preset slow -crf 28 -movflags +faststart \
  assets/hero-720.mp4
```

Después genera un poster nuevo a partir del primer fotograma del video recortado:

```bash
ffmpeg -ss 0 -i assets/hero-1080.mp4 -frames:v 1 -update 1 -q:v 2 assets/hero-poster.jpg
```

Convierte el poster a WebP (por ejemplo con Squoosh o ImageMagick) y guarda `assets/hero-poster.webp`. Usa el primer fotograma para que no haya salto al iniciar la reproducción.

El video se reproduce automáticamente al abrir la página y se elige la versión de 720p en pantallas de hasta 960 px. Si el navegador bloquea el autoplay, el botón o el primer toque lo inician. Si el usuario cambia a movimiento reducido, el video se pausa.

### 5. Colores y tipografía

Todo el sistema de diseño está en `styles.css`, dentro de `:root`:

```css
--navy: #071a2f;
--blue: #1d5bff;
--blue-light: #8fb6ff;
--white: #ffffff;
```

La tipografía es Manrope, autoalojada en `assets/fonts/manrope-latin.woff2`. Si cambias de fuente, actualiza el `@font-face` y el `preload` de `index.html`.

## Funcionalidad incluida

- Menú móvil con `<dialog>` (cierre con Escape, clic fuera o al elegir un enlace).
- Header transparente sobre el hero que cambia a blanco con blur al hacer scroll.
- Animaciones de aparición con `IntersectionObserver` (desactivadas con movimiento reducido).
- Reproducción automática del video (silenciado) y botón para pausar/reproducir.
- Año del footer actualizado automáticamente.
- Enlaces `wa.me` con mensajes precargados según la sección.
- SEO: metadatos, Open Graph, Twitter Card y datos estructurados `EducationalOrganization`, `Person`, `WebSite` y `FAQPage`.

## Accesibilidad

- HTML semántico, un solo `h1` y jerarquía de encabezados correcta.
- Enlace “Saltar al contenido”.
- Foco visible en todos los elementos interactivos.
- Botones con `aria-label` y `aria-expanded` en el menú.
- Contraste revisado sobre fondos claros y oscuros.
- Soporte de `prefers-reduced-motion`.

## Sin cookies ni analítica

La página no incluye cookies, píxeles ni scripts de terceros. La única salida externa es WhatsApp cuando el usuario hace clic. La fuente está autoalojada.

Si más adelante añades analítica, tendrás que actualizar el aviso de privacidad y, según el país, mostrar un consentimiento.

## Despliegue

Es un sitio 100 % estático. Publica **solo** estos elementos:

```
index.html
styles.css
script.js
assets/
```

No subas los MP4 originales de la raíz (`18284-291012863.mp4`, `131161-749706760.mp4`, `18003-287831405.mp4`): pesan unos 43 MB y la página no los usa. El `.gitignore` incluido ya los excluye y añade basura del sistema operativo.

- **Netlify / Vercel / Cloudflare Pages:** arrastrar la carpeta o conectar el repositorio; no requiere comando de build. Si arrastras la carpeta, borra antes los MP4 originales o revisa que no se publiquen.
- **GitHub Pages:** subir el contenido a la rama `gh-pages`.
- **Hosting tradicional:** subir por FTP/SSH a la raíz pública.

Después de publicar:

1. Comprueba que `https://tudominio.com/assets/hero-1080.mp4` responde correctamente.
2. Verifica el enlace de WhatsApp desde un teléfono real.
3. Pega la URL en el [validador de datos estructurados de Google](https://search.google.com/test/rich-results).
4. Revisa la vista previa social (WhatsApp, X, Facebook, LinkedIn).

## Checklist antes de publicar

- [ ] Reemplazar el avatar ilustrado por la foto real del profesor.
- [ ] Confirmar el número de WhatsApp y los mensajes precargados.
- [ ] Cambiar el dominio en canonical, Open Graph, Twitter y JSON-LD.
- [ ] Revisar textos legales/privacidad si se añaden formularios o analítica.
- [ ] Probar en móvil real: video, menú y enlaces.
- [ ] Comprobar que las afirmaciones publicadas (nativo de español, online en vivo, cualquier país) son correctas.
