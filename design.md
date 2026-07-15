# Design System — AuthKit Local Email Finder

Adaptacion del sistema visual **AuthKit** para el Buscador de correos de negocios locales.

> Frosted glass cathedral at midnight

## Identidad

- **Tono:** dark, producto de lanzamiento, vidrio esmerilado sobre lienzo midnight.
- **Estrategia:** fondo casi negro `#05060f`, superficies translucidas con bordes inset azul hielo, texto luminoso, y un solo acento violeta `#663af3` para el CTA principal.
- **Sensacion:** tarjetas de vidrio flotando sobre un grid de blueprint con spotlight cónico.

## Colores

| Nombre | Valor | Token Tailwind | Uso |
|--------|-------|----------------|-----|
| Midnight Canvas | `#05060f` | `bg-midnight-canvas` | Fondo de pagina |
| Steel Plate | `#2f343e` | `bg-steel-plate` | Paneles elevados |
| Fog Veil | `#9da7ba` | `text-fog-veil` | Texto ayuda, notas |
| Moon Mist | `#c7d3ea` | `text-moon-mist` | Body secundario, labels |
| Frost Glow | `#d1e4fa` | `text-frost-glow` | Body principal, links, iconos |
| Ice Highlight | `#d8ecf8` | `text-ice-highlight` | Headlines, gradiente |
| Pure White | `#ffffff` | `text-pure-white` | Texto maximo enfasis |
| Void Violet | `#663af3` | `bg-void-violet` | CTA principal |
| Blueprint Blue | `#b6d9fc` | `text-blueprint-blue` | Acentos decorativos |
| Glass Edge | `#bad7f71f` | `border-glass-edge` | Bordes inset |
| Luminous Fill | `#c7d3ea1f` | `bg-luminous-fill` | Fondos de badge/tag |

## Gradientes

- **Headline gradient:** `linear-gradient(0deg, #d8ecf8 0%, #98c0ef 100%)` — solo en titulos display y wordmark.
- **Spotlight:** `conic-gradient(at 50% 0%, transparent 45%, rgba(124,145,182,0.3) 49%, rgba(124,145,182,0.5) 50%, transparent 55%)`.
- **Divider lines:** `linear-gradient(90deg, transparent, rgba(186,215,247,0.12), transparent)`.

## Tipografia

- **Untitled Sans** (fallback Inter): body, UI, botones, inputs.
- **aeonikPro** (fallback Space Grotesk): display headings, titulos grandes.
- **dotDigital** (fallback JetBrains Mono): labels en uppercase con tracking 0.10em.

### Escala usada

| Rol | Tamano | Line-height | Tracking | Uso |
|-----|--------|-------------|----------|-----|
| eyebrow | 15px | 1.2 | 0.10em | Section markers |
| caption | 12px | 1.33 | — | Headers de tabla |
| body-sm | 14px | 1.43 | — | Emails, URLs |
| body | 16px | 1.5 | -0.16px | Texto formularios |
| subheading | 18px | 1.33 | — | Subtitulos |
| heading | 28px | 1.14 | — | Titulos de seccion |
| heading-lg | 44px | 1.16 | — | Titulos grandes |
| display | 48px+ | 1.17 | — | Hero title |

## Radios

| Elemento | Valor |
|----------|-------|
| Cards, modals | `16px` |
| Badges, inputs | `6px` |
| Buttons | `999px` |
| Icon containers | `9999px` |

## Componentes clave

### Glass Card

- Background: `rgba(186, 214, 247, 0.03)`.
- Border radius: `16px`.
- Shadow stack: inset frost + dark halo.

### Glass Button

- Border radius: `999px`.
- Background: `rgba(186, 214, 247, 0.06)`.
- Border: `1px inset rgba(186, 215, 247, 0.12)`.
- Texto: `#ffffff`.
- Hover: background `rgba(186, 214, 247, 0.12)`.

### Violet CTA Button

- Solo para la accion principal (Buscar correos).
- Background: `#663af3`.
- Texto: `#ffffff`.
- Border radius: `6px`.

### Text Input

- Background: `rgba(199, 211, 234, 0.06)`.
- Border: `1px inset rgba(186, 215, 247, 0.12)`.
- Border radius: `6px`.
- Texto: `#ffffff`.
- Placeholder: `#c7d3ea` al 60%.

### Feature Icon Tile

- Border radius: `9999px`.
- Background: `rgba(186, 214, 247, 0.06)`.
- Border: `1px solid rgba(186, 215, 247, 0.12)`.
- Icono: `#d1e4fa`.

## Layout

- Max-width: `1200px` centrado.
- Section gap: `120px`.
- Padding lateral: `24px` mobile, `48px` desktop.
- Fondo: grid de blueprint + spotlight cónico.
- Hero: titulo display centrado con gradiente.
- Secciones: eyebrow label flanqueado por lineas.

## Do / Don't

### Do
- Usar `#663af3` exclusivamente para el CTA principal.
- Usar `999px` para botones, `16px` para cards, `6px` para inputs.
- Construir elevacion con inset frost + halo oscuro, no sombras convencionales.
- Usar el gradiente ice solo en titulos display.
- Usar bordes inset de azul hielo para todo.

### Don't
- No introducir otros colores cromaticos.
- No usar sombras negras duras.
- No usar gradientes calidos.
- No usar pesos bold en display headings.
