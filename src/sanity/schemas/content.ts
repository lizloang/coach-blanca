import { defineField, defineType } from "sanity";
import { imageField, orderField } from "./fields";

export const plan = defineType({
  name: "plan",
  title: "Plan",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nombre",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "modality",
      title: "Modalidad",
      description: "Ejemplo: En línea · PDF",
      type: "string",
    }),
    defineField({
      name: "price",
      title: "Precio (MXN)",
      type: "number",
      validation: (r) => r.required().min(0),
    }),
    defineField({
      name: "unit",
      title: "Periodo",
      description: "Ejemplo: al mes, por sesión",
      type: "string",
    }),
    defineField({
      name: "altPrice",
      title: "Precio alternativo",
      description: "Ejemplo: o $6,500 al mes",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Descripción corta",
      description: "Una o dos frases debajo del precio.",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "icon",
      title: "Ícono",
      type: "string",
      options: {
        list: [
          { title: "Documento (PDF)", value: "pdf" },
          { title: "Celular (en línea)", value: "online" },
          { title: "Pesa (presencial)", value: "presencial" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "features",
      title: "Qué incluye",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "featured",
      title: "¿Es el plan destacado?",
      description: "Se muestra al centro, con fondo negro. Marca solo uno.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "inPerson",
      title: "¿Es presencial?",
      type: "boolean",
      initialValue: false,
    }),
    orderField,
  ],
  preview: { select: { title: "name", subtitle: "modality" } },
});

export const faq = defineType({
  name: "faq",
  title: "Pregunta frecuente",
  type: "document",
  fields: [
    defineField({
      name: "question",
      title: "Pregunta",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "answer",
      title: "Respuesta",
      type: "text",
      rows: 4,
      validation: (r) => r.required(),
    }),
    orderField,
  ],
  preview: { select: { title: "question" } },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonio",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nombre",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({ name: "municipality", title: "Municipio", type: "string" }),
    defineField({
      name: "quote",
      title: "Testimonio",
      type: "text",
      rows: 4,
      validation: (r) => r.required(),
    }),
    imageField("photo", "Foto"),
    defineField({
      name: "consent",
      title: "Tengo su permiso por escrito para publicarlo",
      description: "Si no está marcado, el testimonio no aparece en la página.",
      type: "boolean",
      initialValue: false,
    }),
    orderField,
  ],
  preview: {
    select: { title: "name", subtitle: "municipality", media: "photo" },
  },
});

export const municipality = defineType({
  name: "municipality",
  title: "Municipio",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nombre completo",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "shortName",
      title: "Nombre corto",
      description: "Ejemplo: San Nicolás",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Dirección de la página",
      type: "slug",
      options: { source: "name" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "inPerson",
      title: "¿Das entrenamiento presencial aquí?",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "intro",
      title: "Texto de la página",
      description: "Escríbelo distinto para cada municipio; Google premia el texto original.",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "seoDescription",
      title: "Descripción para Google",
      description:
        "El texto que aparece debajo del título en Google. Máximo 160 caracteres. Si lo dejas vacío, se genera solo.",
      type: "text",
      rows: 2,
      validation: (r) => r.max(160).warning("Google corta el texto después de unos 160 caracteres."),
    }),
    orderField,
  ],
  preview: { select: { title: "name", subtitle: "slug.current" } },
});

export const galleryImage = defineType({
  name: "galleryImage",
  title: "Foto de galería",
  type: "document",
  fields: [imageField("image", "Foto"), orderField],
  preview: { select: { title: "image.alt", media: "image" } },
});
