# 387 Social: landing demo bilingüe

[English](README.md) · [Русский](README.ru.md) · **Español**

Landing demo de **387 Social**, un estudio de redes sociales ficticio de Sarajevo (Bosnia y
Herzegovina). Es un sitio estático escrito a mano, sin paso de compilación ni dependencias en
tiempo de ejecución.

- Demo en bosnio (idioma principal): <https://wnselin.github.io/smmAgency/>
- Demo en inglés: <https://wnselin.github.io/smmAgency/en/>
- Repositorio: <https://github.com/wnselin/smmAgency>

![Vista previa de la página principal en bosnio](docs/preview.jpg)

## Qué es

Dos páginas estáticas con la misma estructura: bosnio en `/index.html` (`lang="bs"`) e inglés en
`/en/index.html` (`lang="en"`). Ambas explican qué hace el estudio, los tres pasos de su proceso,
muestran un plan mensual ilustrativo de cuatro piezas tipográficas, para quién es adecuado, tres
preguntas frecuentes y cómo contactar.

La agencia, sus clientes y sus resultados son inventados. Todos los datos de contacto son de
relleno:

- Correo: `hello@387social.example` (dominio reservado `.example`)
- Teléfono: `+387 33 000 000`
- Dirección: `Ulica fikcije 387, 71000 Sarajevo, Bosna i Hercegovina`
- Horario: `Pon–Pet, 09:00–17:00` / `Mon–Fri, 09:00–17:00 (CET)`

El pie de cada página lo indica una sola vez en el idioma de esa página. No hay formulario de
contacto, boletín, analítica, aviso de cookies, píxeles de seguimiento ni inserciones de terceros.
Las únicas acciones son enlaces `mailto:` y `tel:`.

## Qué incluye

- **Diseño editorial.** Concepto «cartel de Sarajevo con libro de redacción»: tinta, papel cálido y
  un único verde tomado del logotipo aportado; titulares en grotesca expandida, línea central verde
  en la portada y un corte diagonal. Los títulos nombran cada sección sin numeración decorativa
  `01 / 02 / 03`. Los servicios, las fases de trabajo y los criterios de encaje se presentan como
  bloques editoriales y prosa, no como listas repetidas.
- **Texto que aporta información.** Cada frase expone un hecho, una instrucción o una opinión clara.
  Ninguna frase se repite entre bloques y los títulos no son poesía de plantilla. Las preguntas
  frecuentes son tres y distintas, y la instrucción de contacto pide lo que el estudio necesita.
- **Una foto, un lugar.** La foto de Shutter Speed, bajo licencia de Pexels, se convierte a duotono
  de tinta y menta y aparece una sola vez, en la portada. El plan mensual ilustrativo usa cuatro
  piezas tipográficas (carrusel, publicación, reel, encuesta) y está marcado `Ilustrativni primjer` /
  `Illustrative example`, no como caso de cliente.
- **Sin peticiones externas.** Fuentes, estilos, scripts e imágenes se sirven desde este repositorio.
- **Fuentes alojadas aquí.** Archivo Expanded y Archivo en WOFF2 recortados (65 752 bytes en total),
  con las letras bosnias `č ć đ š ž` y sus mayúsculas. El texto de la licencia está en
  `assets/fonts/licenses/`.
- **Adaptable y accesible.** Elementos semánticos, enlace para saltar al contenido, `:focus-visible`
  visible, `<details>` nativos para las preguntas frecuentes y el menú móvil, etiquetas en el
  selector de idioma, soporte de `prefers-reduced-motion`, áreas táctiles de al menos 44 px y textos
  `alt` con sentido. La página funciona sin JavaScript; el pequeño script solo cierra el menú móvil
  abierto al pulsar un enlace, Escape, hacer clic fuera o cambiar el ancho de la ventana.
- **Metadatos SEO.** Títulos y descripciones únicos, URL canónicas, `hreflang` para `bs`, `en` y
  `x-default`, tarjetas Open Graph y Twitter con portada de 1200×630, `sitemap.xml`, `robots.txt` y
  manifiesto web. El JSON-LD describe el `ProfessionalService` ficticio, el `WebSite` y el `FAQPage`
  visible; no incluye valoraciones, reseñas, precios ni premios.

## Estructura del proyecto

```text
.
├── index.html                 Portada en bosnio (idioma principal)
├── en/index.html              Portada en inglés
├── 404.html                   Página 404 bilingüe (enlaces bajo /smmAgency/)
├── assets/
│   ├── css/styles.css         Única hoja de estilos y todos los tokens
│   ├── js/main.js             Mejora del menú móvil (719 bytes)
│   ├── fonts/                 WOFF2 recortados y licenses/ (OFL)
│   └── img/                   Marca, iconos, variantes de la foto de portada y portada OG
├── docs/preview.jpg           Captura usada en este README
├── README.md, README.ru.md, README.es.md
├── robots.txt, sitemap.xml, site.webmanifest, .nojekyll
├── favicon.ico, favicon-32.png, apple-touch-icon.png
├── .gitignore                 Mantiene fuera de git los insumos locales y las notas internas
└── LICENSE                    MIT
```

Los archivos de trabajo locales y las notas internas del proyecto están excluidos por `.gitignore`
y no se publican. Solo se confirman los derivados de `assets/img/`.

## Ejecutar en local

No hace falta compilar. Sirve la raíz del repositorio y abre las páginas:

```sh
python3 -m http.server 8080
# http://localhost:8080/        versión en bosnio
# http://localhost:8080/en/     versión en inglés
```

`404.html` usa rutas absolutas `/smmAgency/...` porque GitHub Pages puede servirla desde cualquier
nivel de profundidad. Para verla en local bajo la misma ruta:

```sh
mkdir -p /tmp/site && ln -s "$PWD" /tmp/site/smmAgency
(cd /tmp/site && python3 -m http.server 8081)
# http://localhost:8081/smmAgency/404.html
```

## Materiales y créditos

- **Fuentes:** Archivo (Omnibus-Type), bajo SIL Open Font License 1.1. El texto de la licencia está
  en `assets/fonts/licenses/`.
- **Foto:** «Shutter Speed», Pexels #15406294, bajo licencia de Pexels. Convertida a duotono de tinta
  y menta y colocada una sola vez en la portada.
- **Logotipo:** aportado por el propietario del proyecto para esta demo. Al quitar el fondo oscuro
  se conservan el «387» blanco y la figura verde.
- **Marca:** «387 Social» es una marca ficticia de demostración. El sitio no representa a ninguna
  agencia, cliente ni resultado real.

## Licencia

El código se publica bajo la licencia MIT, `Copyright (c) 2026 wnselin`. Véase [LICENSE](LICENSE).
Las fuentes y la foto de terceros mantienen sus propias licencias, indicadas arriba.
