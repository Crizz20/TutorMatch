---
version: alpha
name: TutorMatch
description: Matching académico entre estudiantes y tutores para coordinadores de una institución; la interfaz debe sentirse como una agenda de coordinación clara, anotada a mano con resaltador, no como un panel de software oscuro.
colors:
  ground: "#F2F4EF"
  surface: "#FBFCF9"
  ink: "#17201C"
  muted: "#52605A"
  line: "#CDD5CF"
  action: "#1C4E66"
  action-hover: "#163F54"
  marker: "#E7B53F"
  pine: "#1F5A43"
  ochre: "#825407"
  seal: "#9B332C"
typography:
  display:
    fontFamily: Bitter
    fontSize: 36px
    fontWeight: 700
    letterSpacing: -0.01em
  body:
    fontFamily: Atkinson Hyperlegible
    fontSize: 16px
    lineHeight: 1.5em
  data:
    fontFamily: Source Code Pro
    fontSize: 14px
    fontWeight: 600
  tracking: normal
rounded:
  sm: 4px
  md: 6px
  lg: 10px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: 10px 16px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 10px 16px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 24px
---

## Overview

TutorMatch cruza la disponibilidad semanal de un estudiante con la de los tutores, puntúa la afinidad y deja que un coordinador confirme la asignación. Lo usan un estudiante que pide tutoría y un coordinador que revisa solicitudes, horarios y scores durante una jornada de coordinación académica.

El look sale de los materiales de ese mundo: el papel frío de un cuaderno de horarios, la tinta de bolígrafo azul para las acciones, el resaltador ámbar para marcar disponibilidad y selección, y la aguja de un reloj o un contador para horas y puntajes. La parrilla semanal es el artefacto principal; la libreta de pendientes es el modelo de las listas del panel.

## Colors

- **Ground (#F2F4EF):** papel de cuaderno frío, no crema ni arena. Es el fondo de toda la aplicación.
- **Surface (#FBFCF9):** superficie de formularios y paneles reales; el resto de la interfaz se apoya directamente sobre el papel.
- **Ink (#17201C):** texto principal, contraste 15:1 sobre ground. Casi negro con subtono pizarra verde; no navy.
- **Muted (#52605A):** texto secundario, contraste 5.9:1 sobre ground. Nunca usar tonos más claros para texto informativo.
- **Action (#1C4E66):** tinta de bolígrafo azul; único color de acciones primarias, enlaces activos y foco. Texto blanco sobre action: 9:1. Hover #163F54.
- **Marker (#E7B53F):** resaltador. Se usa como fondo detrás de texto ink (contraste 8.8:1): bloques de horario, número de pendientes, score recomendado, selección de alternativas. Nunca como color de texto.
- **Pine (#1F5A43):** estado confirmado/asignado, contraste 7.3:1 sobre ground.
- **Ochre (#825407):** estado pendiente/ajustado y score medio, contraste 5.3:1 sobre ground.
- **Seal (#9B332C):** estado de error o sin tutor compatible, contraste 6.5:1 sobre ground.
- **Line (#CDD5CF):** reglas de 1px que ordenan listas, tablas y secciones; reemplazan las tarjetas como estructura principal.

## Typography

- **Display (Bitter, slab serif):** títulos h1/h2 y marca. Da el aire de libro de texto/agenda; solo los títulos la usan.
- **Body (Atkinson Hyperlegible):** toda la interfaz y el texto corrido; sans humanista de alta legibilidad, elegida por su origen en accesibilidad académica.
- **Data (Source Code Pro):** horas, días de la semana, contadores y puntajes. Siempre con `tabular-nums` (clase `tnum`), nunca decorativa.
- Escala: h1 `text-3xl sm:text-4xl`, h2 de sección `text-2xl`, h2 dentro de panel `text-xl`, cuerpo `text-base`/`text-sm`, etiquetas `text-sm font-semibold`, metadatos `text-xs` o `text-sm` en muted.
- El ancho de medida se mantiene ≤ 65ch en párrafos de la landing.

## Layout

- Contenedor único `max-w-6xl` con `px-4 sm:px-6`; formularios angostos `max-w-2xl`/`max-w-xl` centrados en ancho pero con texto alineado a la izquierda.
- **Idea estructural:** la parrilla semanal (días × horas) es la pieza visual de la landing y el modelo mental de todo el producto. Las listas del panel son renglones de libreta separados por reglas, no rejillas de tarjetas.
- Landing en dos columnas asimétricas (`lg:grid-cols-[1.1fr_0.9fr]`): mensaje a la izquierda, agenda semanal estática con tutor sugerido a la derecha. Debajo, roles como dos bandas con regla superior y "Cómo funciona" como lista ordenada de pasos, no cuatro tarjetas.
- Panel: encabezado de página con acciones a la derecha; secciones apiladas con `space-y-8`/`space-y-10`, títulos de sección subrayados por una regla.

## Elevation & Depth

Sin sombras ni blur. La profundidad se expresa con reglas, cambios de superficie (ground/surface) y el resaltador ámbar. El header es sólido con borde inferior; no usa backdrop-blur ni transparencias.

## Shapes

- Botones e inputs: `rounded-md` (6px).
- Paneles/formularios (`.card`): `rounded-lg` (10px) con borde de 1px `line`.
- Bloques de horario, pastillas de estado y barras: `rounded-sm` (4px) o `rounded-full` solo para estados puntuales.
- Sin `rounded-2xl` ni tarjetas anidadas.

## Components

- **Navbar:** fondo ground sólido, borde inferior `line`, marca `TutorMatch` en Bitter con "Match" resaltado en ámbar; enlace activo en ink con subrayado ámbar de 3px; inactivos en muted que pasan a ink. Botón de sesión `.btn-secondary` compacto.
- **Botones:** `.btn` (fondo action, texto blanco) y `.btn-secondary` (superficie, borde tinta al 25%, texto ink). Foco visible global en action con offset.
- **Campos:** `.input` sobre blanco con borde `line`, foco con borde action + anillo; `.label` en ink semibold. Mensajes de error en caja `seal/10` con borde `seal/30`; éxito en `pine/10` con borde `pine/30`.
- **Estados:** se muestran como texto o etiqueta pequeña solo cuando son estado cambiante (pendiente, ajustado, sin tutor, asignada, carga). Nivel, modalidad y materias van como texto plano.
- **Scores:** número en Source Code Pro `tabular-nums`; color de texto según tramo (pine ≥80, ochre ≥60, seal <60). En la recomendación, el número va resaltado con `marker`.
- **Listas/ledger:** filas con borde superior/inferior `line`, sin caja por fila; el panel `.card` se reserva para formularios, la recomendación y mensajes.
- **Footer:** borde superior `line`, texto muted centrado, sin puntos medios decorativos.

## Do's and Don'ts

- Do reuse the nav, footer, fonts, and color roles above on every page, unchanged.
- Do add a token here before a page uses it. Never invent a one-off inside a page.
- Do keep the amber marker only for selection/highlight backgrounds with ink text.
- Don't use indigo/violet gradients, gradient text, purple buttons, dark slate backgrounds, glass blur, or pill-chip soup.
- Don't use emoji as icons, uppercase tracked eyebrows, colored side-stripe cards, or four identical step cards.
- Don't use cream + terracotta, near-black + acid green, one-note palettes, or all-caps mono labels; those are the second-order defaults this direction refuses.
- Don't introduce shadows, `rounded-2xl`, or new fonts.
