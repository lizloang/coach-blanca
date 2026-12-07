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

export const orderField = defineField({
  name: "order",
  title: "Orden",
  description: "Número más bajo aparece primero.",
  type: "number",
  initialValue: 10,
});
