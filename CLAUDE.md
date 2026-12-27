@AGENTS.md

# Web de Coach Blanca

Responde en español. La meta de la página es que personas principiantes le escriban a Blanca por WhatsApp.

## Comprobar el trabajo

- `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`
- `npm run build && npm run test:e2e` cuando cambie algo visible
- Un solo archivo de pruebas: `npx vitest run tests/unit/merge.test.ts`

## Lo que el código no deja ver

- Los textos publicados en Sanity ganan sobre `src/content/defaults.ts`. Cambiar solo el archivo no cambia la web: propón también el valor para Sanity y espera el visto bueno de Liz.
- La lista de municipios presenciales es provisional hasta que Blanca la confirme.

## Diseño

- Colores sólidos, títulos grandes, tono cercano pero profesional. Celular primero.
- Sin degradados, etiquetas tipo badge, líneas decorativas ni tarjetas genéricas.
- No repitas llamadas a la acción.
- Respeta `prefers-reduced-motion`. Las animaciones se agregan una por una, solo si Liz las aprueba.
- Cambia solo la sección que se pidió.

## Veracidad

- No inventes testimonios, certificaciones, resultados ni métodos de Blanca. Marca todo dato de ejemplo.
- Blanca no da tratamiento médico: cuida el lenguaje de salud.

## Permisos

- Pide el visto bueno de Liz antes de fusionar, publicar, editar Sanity o agregar costos.
