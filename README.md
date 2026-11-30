# Tracen Academy-Umamusume Landing

Misión M5, Pixel Perfect. Landing page de fans de **Umamusume: Pretty Derby** maquetada con **Tailwind CSS v4** sobre React 19 y Vite. Es responsive de móvil a escritorio, tiene modo oscuro y usa un sistema de diseño propio definido con `@theme`.

## Cómo probarlo

Necesitas Node.js 20 o superior.

```bash
npm install
npm run dev
```

Despues abre `http://localhost:5173`.

## Estructura

```
index.html                 Carga las fuentes de Google Fonts
vite.config.js             Plugin @tailwindcss/vite (no hay tailwind.config.js)
src/
├── main.jsx               Monta <App /> en el #root
├── App.jsx                Fondo, color de texto y orden de las secciones
├── index.css              @import "tailwindcss", @custom-variant dark y @theme
├── data/umas.js           Umas, pasos y carreras que se pintan con .map()
└── components/
    ├── Header.jsx         Barra sticky con enlaces y botón de modo oscuro
    ├── Hero.jsx           Título, botones y dorsal decorativo
    ├── Pasos.jsx          Cómo se juega (3 pasos)
    ├── Umas.jsx           Rejilla de tarjetas de las umas
    ├── Carreras.jsx       Calendario de carreras G1
    ├── Footer.jsx
    └── Boton.jsx          Enlace con aspecto de botón (primario / secundario)
```

## Decisiones

- **CSS-first**: toda la configuración está en `src/index.css` con `@import "tailwindcss"` y `@theme`. No existe `tailwind.config.js`.
- **Sistema de diseño en `@theme`**:
  - Colores de marca: `rosa`, `cesped` y `oro`, y los de fondo y texto para cada tema (`pista`/`papel`/`tinta` en claro, `noche`/`noche-papel`/`niebla` en oscuro).
  - Fuentes: `--font-display` (Dela Gothic One) para títulos y `--font-sans` (M PLUS Rounded 1c) para el resto.
  - `--spacing-seccion` da la utilidad `py-seccion`, el mismo espacio vertical en todas las secciones.
  - `--radius-card` y `--shadow-dorsal` (`rounded-card`, `shadow-dorsal`) para que todas las tarjetas sean iguales.
- **Mobile-first**: las clases sin prefijo son las de móvil y se añaden `sm:`, `md:` y `lg:` hacia arriba.
  - 360px: todo en una columna y los enlaces del menú ocultos (`hidden md:flex`).
  - 768px (`md:`): el hero pasa a dos columnas, los pasos a tres y aparece el menú.
  - 1280px (`lg:` / `xl:`): la rejilla de umas pasa a cuatro columnas y el calendario se pone al lado del texto.
- **Flex y Grid**:
  - Flex para lo que va en una línea: la barra de navegación, los botones, las filas del calendario y el pie.
  - Grid para lo que va en columnas: el hero, los pasos, las tarjetas de umas y la sección de carreras.
  - No hay `absolute` ni márgenes negativos para colocar nada.
- **Modo oscuro**: `@custom-variant dark (&:where(.dark, .dark *))` y un botón que hace `classList.toggle('dark')` en `<html>`. Cada color tiene su pareja `dark:`. Los textos de marca usan `rosa-claro` y `cesped-claro` en oscuro para mantener el contraste.
- **Accesibilidad**:
  - `focus-visible:ring` en todo lo interactivo.
  - El botón de tema es de 44px (`size-11`) y tiene `aria-label`.
  - La distancia de cada uma se indica con color y también con texto.
  - La animación solo se aplica con `motion-safe:`.
- **Bonus**: `@keyframes entrada` dentro de `@theme` y registrada como `--animate-entrada`, lo que crea la utilidad `animate-entrada`. Se usa en el hero.

## Uso de IA

He usado Claude para ayudarme a diseñar la estructura y generar parte de los componentes que he utilizado.

Ejemplos de prompts reales:
- "Dame consejos estéticos que combinen con la marca Umamusume"
  La IA me aconsejó sobre fuentes y paletas de colores que ha definido umamusume con su marca para poder hacerlo lo más estéticamente sólido.

- "Que pasos debo seguir para configurar tailwind correctamente en mi proyecto"
  La IA me dio los pasos necesarios para instalar todos los componentes correctamente y como realizar correctamente el repositorio de nuestro.

## Autopsia

1. Las fuentes se cargan desde Google Fonts. Si no cargan, font-display y font-sans usan la siguiente fuente de la lista sin avisar, así la página se sigue viendo bien.

2. No hay imágenes: el dorsal del hero y las tarjetas están hechas solo con utilidades. Así la página no depende de archivos externos aparte de las fuentes, por lo que nos ahorramos problemas con imagenes.
