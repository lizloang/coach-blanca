import type { SiteContent } from "@/lib/types";

/**
 * Default content. Sanity overrides any of it once connected.
 * Items marked PENDIENTE still need real data from Blanca.
 */
export const defaultContent: SiteContent = {
  settings: {
    name: "Coach Blanca Mejía",
    whatsappNumber: "528117515056",
    whatsappDisplay: "81 1751 5056",
    instagramHandle: "coachblancamejia",
    city: "General Escobedo",
    region: "Nuevo León",
    hero: {
      title: "Empieza en el gym sin miedo.",
      highlight: "Con un plan hecho para ti.",
      image: {
        url: "/images/blanca-portada.jpg",
        alt: "Coach Blanca Mejía mostrando sus bíceps en el gimnasio",
        width: 1200,
        height: 1295,
      },
      lead: "Soy Blanca, entrenadora personal en Escobedo, Nuevo León. Te armo un plan a tu medida, presencial en el área metropolitana de Monterrey o en línea desde donde estés.",
      chips: ["Ideal si vas empezando", "Presencial en Escobedo y zona metro", "En línea en todo México"],
    },
    stepsLead:
      "Si te da pena ir al gimnasio, no pasa nada: no tienes que saber usar cada aparato ni cargar pesado desde el primer día.",
    steps: [
      {
        title: "¿Qué pasa cuando te escribo?",
        body: "Platicamos por mensaje sobre tus metas, tu experiencia y el tiempo que tienes. Si lo vemos necesario, agendamos una llamada.",
      },
      {
        title: "¿Cómo es mi plan?",
        body: "Primero te hago un cuestionario médico para conocer tu salud. Con eso armo tu plan personalizado y te lo envío en PDF por WhatsApp.",
      },
      {
        title: "¿Cómo sé que voy bien?",
        body: "Llevamos control de tu progreso y ajustamos el plan cuando haga falta. Si entrenamos en persona, también corrijo tu técnica en cada sesión.",
      },
    ],
    about: {
      title: "Hola, soy Blanca",
      quote: "Sobreviví a 7 cirugías.",
      quoteHighlight: "Ahora toca reconstruir.",
      paragraphs: [
        "Voy a ser bien sincera: tuve que frenar por enfermedad y sé lo que es volver a empezar con miedo. Por eso entreno desde la empatía real, a tu ritmo y sin presiones.",
        "Acompaño a personas que van empezando o que regresan después de una pausa, cirugía o lesión. También he trabajado con personas que viven con hipertensión o diabetes, siempre con el visto bueno de su médico.",
      ],
    },
    disclaimer:
      "Los programas de entrenamiento no sustituyen la atención médica. Si vives con hipertensión, diabetes, vienes de una cirugía o tienes otra condición, consulta a tu médico antes de iniciar actividad física.",
    sections: {
      steps: { eyebrow: "Cómo trabajo", title: "Tu entrenamiento comienza contigo." },
      plans: {
        title: "Planes de entrenamiento personalizado",
        intro:
          "Puedes entrenar conmigo en persona, en Escobedo y el área metropolitana de Monterrey, o en línea desde cualquier parte de México.",
      },
      faq: { title: "Preguntas frecuentes" },
      contact: {
        title: "Platiquemos",
        intro:
          "Si tienes dudas sobre qué plan te conviene o cómo sería entrenar conmigo, escríbeme. Con gusto te oriento antes de que tomes cualquier decisión.",
        whatsappText:
          "La forma más rápida de resolver tus dudas y ver qué plan se ajusta a tu tiempo y tus objetivos.",
        instagramText: "Conoce mi trabajo en Instagram. También puedes enviarme un mensaje directo.",
      },
      zones: {
        title: "Zonas que",
        highlight: "atiendo",
        intro:
          "Entrenamiento presencial en Escobedo y área metropolitana de Monterrey. En línea en todo México.",
      },
    },
    seo: {
      title: "Entrenadora personal en Escobedo, N.L. | Coach Blanca Mejía",
      description:
        "Entrenadora personal en Escobedo, Nuevo León, para principiantes. Planes personalizados presenciales y en línea en San Nicolás, Apodaca y Monterrey. Escríbeme EMPEZAR por WhatsApp.",
    },
    placeholderContact: false,
  },
  plans: [
    {
      id: "pdf",
      name: "Plan de entrenamiento",
      modality: "En línea · PDF",
      price: 600,
      unit: "al mes",
      description:
        "Tu rutina lista para seguirla a tu ritmo, en el gym o en casa, sin adivinar qué hacer cada día.",
      icon: "pdf",
      features: [
        "Plan de entrenamiento totalmente personalizado de acuerdo a tus gustos, necesidades y objetivos, en PDF.",
      ],
      featured: false,
      inPerson: false,
    },
    {
      id: "online",
      name: "Asesoría online",
      modality: "En línea",
      price: 900,
      unit: "al mes",
      description:
        "Te acompaño de cerca desde donde estés: revisamos tu progreso y ajustamos el plan cuando haga falta.",
      icon: "online",
      features: [
        "Plan de entrenamiento totalmente personalizado de acuerdo a tus gustos, necesidades y objetivos.",
        "Control de progreso físico.",
        "Cambios en el plan de entrenamiento en caso de requerirlo.",
        "Atención en línea para explicar detalladamente los ejercicios y sugerir alternativas si fuese necesario.",
      ],
      featured: true,
      inPerson: false,
    },
    {
      id: "presencial",
      name: "Entrenamiento personalizado",
      modality: "Presencial · 1 a 1",
      price: 350,
      unit: "por sesión",
      altPrice: "o $6,500 al mes, 5 días por semana",
      description:
        "Entrenamos juntas, 1 a 1, en Escobedo y la zona metro. Corrijo tu técnica en cada ejercicio.",
      icon: "presencial",
      features: [
        "Acompañamiento personal durante toda la sesión para corrección de posturas y mejoras de técnica para evitar lesiones.",
        "Plan de entrenamiento totalmente personalizado de acuerdo a tus gustos, necesidades y objetivos.",
        "Control de progreso físico.",
        "Medidas antropométricas generales.",
        "Supervisión del progreso para adaptar los programas en caso de ser necesario.",
      ],
      featured: false,
      inPerson: true,
    },
  ],
  faqs: [
    {
      question: "Me da pena ir al gym, ¿es para mí?",
      answer: "Es justo para ti. Empezamos con lo básico, te enseño cada máquina y avanzamos a tu ritmo.",
    },
    {
      question: "¿En qué municipios das entrenamiento presencial?",
      answer:
        "En Escobedo y municipios cercanos del área metropolitana de Monterrey. Si vives en otra ciudad, la asesoría en línea funciona igual de bien.",
    },
    {
      question: "Vengo de una cirugía o vivo con hipertensión o diabetes, ¿puedo entrenar contigo?",
      answer:
        "Sí, siempre que tu médico te haya autorizado a hacer ejercicio. Antes de empezar llenas un cuestionario de salud y ajustamos la intensidad a lo que te indique. El entrenamiento complementa tu tratamiento, no lo sustituye.",
    },
    {
      question: "¿Cómo funciona la asesoría en línea?",
      answer:
        "Recibes tu plan personalizado, entrenas a tu hora y te explico los ejercicios en línea, con alternativas si las necesitas.",
    },
    {
      question: "¿Cómo pago?",
      answer: "Por transferencia o con link de pago (tarjeta, OXXO o SPEI).",
    },
  ],
  // PENDIENTE: testimonios reales con permiso por escrito. Vacío = la sección no se muestra.
  testimonials: [],
  // PENDIENTE: confirmar con Blanca en qué municipios entrena en persona.
  municipalities: [
    {
      slug: "escobedo",
      name: "General Escobedo",
      shortName: "Escobedo",
      inPerson: true,
      intro:
        "Escobedo es mi casa y aquí empecé. Si vives en Escobedo, entrenamos en persona cerca de ti: te enseño a usar cada aparato, cuido tu técnica y avanzamos a tu ritmo.",
    },
    {
      slug: "san-nicolas-de-los-garza",
      name: "San Nicolás de los Garza",
      shortName: "San Nicolás",
      inPerson: true,
      intro:
        "San Nicolás queda a unos minutos de Escobedo, así que puedes tener entrenamiento personalizado presencial sin cruzar toda la ciudad. Ideal si quieres empezar con alguien que te corrija la técnica desde el primer día.",
    },
    {
      slug: "apodaca",
      name: "Apodaca",
      shortName: "Apodaca",
      inPerson: true,
      intro:
        "Si vives en Apodaca y quieres empezar en el gym sin sentirte perdida, armamos un plan a tu medida. Podemos entrenar en persona o en línea, según tu horario y lo que te quede más cómodo.",
    },
    {
      slug: "monterrey",
      name: "Monterrey",
      shortName: "Monterrey",
      inPerson: true,
      intro:
        "En Monterrey te acompaño con entrenamiento presencial 1 a 1 o con asesoría en línea. Tú eliges: yo me encargo de que el plan se adapte a tu tiempo, tu nivel y tus metas.",
    },
    {
      slug: "guadalupe",
      name: "Guadalupe",
      shortName: "Guadalupe",
      inPerson: false,
      intro:
        "Para Guadalupe tengo asesoría en línea: recibes tu plan personalizado, entrenas en el gym que te quede cerca y me escribes cuando tengas dudas. Pregúntame también por disponibilidad presencial.",
    },
    {
      slug: "san-pedro-garza-garcia",
      name: "San Pedro Garza García",
      shortName: "San Pedro",
      inPerson: false,
      intro:
        "Si estás en San Pedro, la asesoría en línea te da un plan hecho para ti y seguimiento de tu progreso, sin depender de horarios fijos. Escríbeme y vemos qué opción te conviene.",
    },
    {
      slug: "santa-catarina",
      name: "Santa Catarina",
      shortName: "Santa Catarina",
      inPerson: false,
      intro:
        "Desde Santa Catarina puedes empezar hoy con un plan en línea a tu medida. Te explico cada ejercicio y te doy alternativas si algo no te acomoda.",
    },
    {
      slug: "garcia",
      name: "García",
      shortName: "García",
      inPerson: false,
      intro:
        "En García te acompaño en línea: tu plan personalizado, control de tu progreso y cambios cuando haga falta. Ideal si vas empezando y quieres hacerlo bien desde el inicio.",
    },
  ],
  // PENDIENTE: fotos reales (de la destacada "Asesorados", con permiso).
  gallery: [],
};
