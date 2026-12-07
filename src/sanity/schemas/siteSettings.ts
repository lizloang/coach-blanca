import { defineField, defineType } from "sanity";
import { imageField } from "./fields";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Datos generales",
  type: "document",
  groups: [
    { name: "contacto", title: "Contacto", default: true },
    { name: "portada", title: "Portada" },
    { name: "pasos", title: "Así funciona" },
    { name: "sobreMi", title: "Sobre mí" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Nombre",
      type: "string",
      group: "contacto",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp (formato internacional)",
      description: "Solo números, con 521 al inicio. Ejemplo: 5218112345678",
      type: "string",
      group: "contacto",
      validation: (r) => r.required().regex(/^\d{10,15}$/, { name: "solo números" }),
    }),
    defineField({
      name: "whatsappDisplay",
      title: "WhatsApp como se muestra",
      description: "Ejemplo: 81 1234 5678",
      type: "string",
      group: "contacto",
    }),
    defineField({
      name: "instagramHandle",
      title: "Usuario de Instagram (sin @)",
      type: "string",
      group: "contacto",
    }),
    defineField({
      name: "heroTitle",
      title: "Título",
      type: "string",
      group: "portada",
    }),
    defineField({
      name: "heroHighlight",
      title: "Parte del título en amarillo",
      type: "string",
      group: "portada",
    }),
    defineField({
      name: "heroLead",
      title: "Texto debajo del título",
      type: "text",
      rows: 3,
      group: "portada",
    }),
    defineField({
      name: "heroChips",
      title: "Etiquetas",
      type: "array",
      of: [{ type: "string" }],
      group: "portada",
    }),
    { ...imageField("heroImage", "Foto de portada"), group: "portada" },
    defineField({
      name: "stepsLead",
      title: "Texto de introducción",
      type: "text",
      rows: 2,
      group: "pasos",
    }),
    defineField({
      name: "steps",
      title: "Pasos",
      type: "array",
      group: "pasos",
      validation: (r) => r.max(3),
      of: [
        {
          type: "object",
          name: "step",
          fields: [
            defineField({ name: "title", title: "Título", type: "string" }),
            defineField({
              name: "body",
              title: "Texto",
              type: "text",
              rows: 2,
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "aboutTitle",
      title: "Título",
      type: "string",
      group: "sobreMi",
    }),
    defineField({
      name: "aboutQuote",
      title: "Frase",
      type: "string",
      group: "sobreMi",
    }),
    defineField({
      name: "aboutQuoteHighlight",
      title: "Frase en amarillo",
      type: "string",
      group: "sobreMi",
    }),
    defineField({
      name: "aboutParagraphs",
      title: "Párrafos",
      type: "array",
      of: [{ type: "text", rows: 4 }],
      group: "sobreMi",
    }),
    { ...imageField("aboutImage", "Foto de Sobre mí"), group: "sobreMi" },
    defineField({
      name: "disclaimer",
      title: "Aviso de salud",
      type: "text",
      rows: 3,
      group: "sobreMi",
    }),
  ],
  preview: { prepare: () => ({ title: "Datos generales" }) },
});
