import { defineField } from "sanity";

/** Image with required alt text (accessibility + SEO). */
export const imageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Descripción de la foto",
        description: "Qué se ve en la foto. Ayuda a Google y a personas con lector de pantalla.",
        type: "string",
        validation: (r) => r.required(),
      }),
    ],
  });

/** Heading of a page section: title, part in yellow and optional intro. */
export const sectionField = (
  name: string,
  title: string,
  group: string,
  options: {
    eyebrow?: boolean;
    highlight?: boolean;
    intro?: boolean;
    extra?: ReturnType<typeof defineField>[];
  } = {},
) =>
  defineField({
    name,
    title,
    type: "object",
    group,
    options: { collapsible: true, collapsed: false },
    fields: [
      ...(options.eyebrow
        ? [
            defineField({
              name: "eyebrow",
              title: "Etiqueta pequeña sobre el título",
              description: "Se muestra en mayúsculas. Ejemplo: Cómo trabajo",
              type: "string",
            }),
          ]
        : []),
      defineField({ name: "title", title: "Título", type: "string" }),
      ...(options.highlight
        ? [defineField({ name: "highlight", title: "Parte del título en amarillo", type: "string" })]
        : []),
      ...(options.intro === false
        ? []
        : [defineField({ name: "intro", title: "Texto de introducción", type: "text", rows: 3 })]),
      ...(options.extra ?? []),
    ],
  });

export const orderField = defineField({
  name: "order",
  title: "Orden",
  description: "Número más bajo aparece primero.",
  type: "number",
  initialValue: 10,
});
