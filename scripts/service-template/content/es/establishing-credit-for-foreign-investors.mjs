// Spanish twin of ../establishing-credit-for-foreign-investors.mjs. DRAFT 21-dic (Jessica + attorney).
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'establishing-credit-for-foreign-investors',
  editorialStatus: 'draft',

  seo: {
    title: 'Crédito en EE. UU. para inversionistas extranjeros | InterCredit',
    description: '¿Nuevo en el crédito de EE. UU.? Entienda cómo se reporta, qué pueden pedirle las instituciones y por dónde empezar su historial. Agende en Miami.',
    ogImageAlt: 'Crédito para inversionistas extranjeros: ilustración de un plan de inicio de crédito en EE. UU. de muestra, por InterCredit Solution',
  },

  hero: {
    name: 'Crédito para inversionistas extranjeros',
    lead: 'En InterCredit ayudamos a inversionistas internacionales a orientarse en el sistema de crédito de Estados Unidos con soluciones a su medida.',
  },

  situation: {
    eyebrow: 'Entender su situación',
    title: 'Un punto de partida más claro en <em>un sistema de crédito nuevo.</em>',
    body: 'El crédito en Estados Unidos funciona distinto que en muchos otros países. Entender cómo se crea y se reporta un historial le ayuda a planificar sus primeros pasos con confianza.',
    items: [
      'Poco o ningún historial de crédito en EE. UU. todavía.',
      'Dudas sobre cómo funciona el reporte de crédito en EE. UU.',
      'Qué documentos puede pedir un banco o un prestamista.',
      'Compra de propiedades o negocios entre varios países.',
    ],
  },

  scope: {
    title: 'Conozca las bases del crédito en EE. UU.',
    intro: 'Le ayudamos a entender el sistema de crédito de Estados Unidos, las preguntas que pueden hacerle las instituciones y los pasos que pueden aplicar a su situación.',
    items: [
      { icon: 'globe', title: 'El sistema de crédito', body: 'Sepa cómo se reporta el crédito en EE. UU. y los factores comunes que forman un historial de crédito.' },
      { icon: 'folder', title: 'Requisitos', body: 'Revisamos sus dudas sobre documentos y elegibilidad; cada institución fija sus propias reglas.' },
      { icon: 'card', title: 'Primeros pasos de crédito', body: 'Entienda las formas comunes de empezar un historial de crédito y lo que implica cada una.' },
      { icon: 'plan', title: 'Próximos pasos', body: 'Conversamos sobre los servicios o recursos que pueden aplicar a sus metas.' },
    ],
    limits: {
      title: 'Lo que debe saber antes de empezar',
      items: [
        'Los prestamistas y las demás instituciones deciden la elegibilidad y la aprobación por su cuenta.',
        'La orientación de crédito no es asesoría legal, fiscal ni migratoria. Para esos temas, consulte a un profesional calificado.',
        'Los documentos solo se piden por un canal seguro autorizado, nunca en este sitio web.',
        'Los costos, los plazos y el alcance del servicio se explican antes de que usted se comprometa.',
      ],
      source: { label: 'CFPB: informes y puntajes de crédito, paso a paso', href: 'https://www.consumerfinance.gov/es/herramientas-del-consumidor/informes-y-puntajes-de-credito/respuestas/paso-a-paso/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Sus primeros pasos en <em>el crédito de EE. UU.</em>',
    lead: 'Empezar en un sistema de crédito nuevo es más fácil con un mapa claro. Cada caso sigue los mismos tres momentos.',
    steps: [
      { key: 'review', title: 'Revisión', body: 'Miramos sus antecedentes, sus metas en EE. UU. y el historial de crédito que tiene hoy.' },
      { key: 'strategy', title: 'Estrategia', body: 'Le explicamos los requisitos y los primeros pasos de crédito que pueden aplicar.' },
      { key: 'guidance', title: 'Acompañamiento', body: 'Usted sabe qué recursos le convienen y cuál es el próximo paso.' },
    ],
  },

  consultation: {
    eyebrow: 'Su consulta',
    title: 'Conozca su punto de partida.',
    body: 'Cuéntenos sus planes en EE. UU., sin compartir números de pasaporte, de identificación fiscal ni de cuentas en esta página. En una primera consulta, el equipo responde sus preguntas y le explica el alcance que puede aplicar. Usted decide si continuar cuando entienda los términos.',
    expectations: consultationExpectations,
  },

  journey: {
    title: 'Dónde encaja este servicio.',
    body: 'Crear crédito en EE. UU. pertenece a la etapa de Crecer: formar un historial de crédito que pueda apoyar sus metas futuras. No todos siguen el mismo orden: su camino puede empezar en cualquier etapa.',
    link: journeyLink,
  },

  faqs: [
    ['¿Crear crédito garantiza una aprobación?', 'No. Los prestamistas y las demás instituciones deciden la elegibilidad y la aprobación por su cuenta.'],
    ['¿Este servicio es asesoría legal o migratoria?', 'No. La orientación de crédito no es asesoría legal, fiscal ni migratoria. Para esos temas, consulte a un profesional calificado.'],
    ['¿Qué documentos se necesitan?', 'Los requisitos dependen de cada institución y del servicio que aplique. Se confirman por un canal seguro autorizado, nunca en este sitio web.'],
    ['¿Puedo empezar sin historial de crédito en EE. UU.?', 'Muchas personas empiezan con poco o ningún historial en EE. UU. La consulta explica los primeros pasos más comunes y lo que implica cada uno.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle },

  finalCta: {
    eyebrow: 'Su próximo paso',
    title: 'Entienda el sistema de crédito de EE. UU. antes de su próximo paso.',
    body: 'Agende una consulta para conversar sobre sus planes y los primeros pasos de crédito que pueden aplicar.',
    photoAlt: 'Una asesora de InterCredit revisa un documento con una visitante en la oficina',
  },
};
