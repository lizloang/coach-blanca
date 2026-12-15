import { defineQuery } from "next-sanity";

const image = `{ ..., alt, asset->{ _id, metadata { dimensions { width, height } } } }`;

export const siteContentQuery = defineQuery(`{
  "settings": *[_type == "siteSettings"][0]{
    ...,
    "heroImage": heroImage${image},
    "aboutImage": aboutImage${image}
  },
  "plans": *[_type == "plan"] | order(order asc){ "id": _id, name, modality, price, unit, altPrice, description, icon, features, featured, inPerson },
  "faqs": *[_type == "faq"] | order(order asc){ question, answer },
  "testimonials": *[_type == "testimonial" && consent == true] | order(order asc){
    name, municipality, quote, "photo": photo${image}
  },
  "municipalities": *[_type == "municipality"] | order(order asc){
    "slug": slug.current, name, shortName, inPerson, intro, seoDescription
  },
  "gallery": *[_type == "galleryImage"] | order(order asc){ "image": image${image}, alt }
}`);
