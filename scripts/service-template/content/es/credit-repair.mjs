// Spanish twin of ../credit-repair.mjs (same keys and structure). DRAFT 21-dic for Jessica and the attorney.
// CROA/FTC: says no more than the English. No score changes, deletions, approvals, timelines or prices.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'credit-repair',
  editorialStatus: 'draft',

  seo: {
    title: 'Reparación y asesoría de crédito en Miami | InterCredit',
    description: 'Entienda su reporte de crédito, revise información que puede ser inexacta y converse sobre los próximos pasos con InterCredit Solution en Miami. Agende una consulta.',
    ogImageAlt: 'Reparación y asesoría de crédito: ilustración de una revisión de perfil de crédito de muestra, por InterCredit Solution',
  },

  hero: {
    name: 'Reparación y asesoría de crédito',
    lead: 'Asesoría personalizada para su situación, empezando por una revisión cuidadosa de lo que afecta su perfil de crédito.',
  },

  situation: {
    eyebrow: 'Entender su situación',
    title: 'Entienda su <em>reporte de crédito.</em>',
    body: 'Un reporte de crédito puede tener información difícil de interpretar. Si una cuenta no le resulta conocida, aparece más de una vez o muestra datos que usted cree incorrectos, entender esa información es un primer paso útil.',
    items: [
      'Información de cuentas que puede ser inexacta o estar incompleta.',
      'Entradas duplicadas o cuentas que usted no reconoce.',
      'Datos personales que puede ser necesario revisar.',
      'Dudas sobre cómo se reportan el historial de pagos o el uso del crédito.',
    ],
  },

  scope: {
    title: 'Una revisión centrada en su situación.',
    intro: 'En lugar de suponer que un mismo enfoque sirve para todos, empezamos por entender sus preguntas y sus metas. Juntos aclaramos qué significa la información, identificamos lo que puede merecer una revisión más a fondo y le explicamos los próximos pasos disponibles.',
    items: [
      { icon: 'report', title: 'Revisión de la información de crédito', body: 'Revisamos los datos de las cuentas y la información reportada relacionada con sus preguntas.' },
      { icon: 'search', title: 'Posibles inexactitudes', body: 'Identificamos información que puede necesitar verificación, como posibles duplicados o inconsistencias.' },
      { icon: 'factors', title: 'Cómo funcionan los factores del crédito', body: 'Entienda cómo se relaciona la información reportada con los factores comunes del crédito. Es una explicación, no una predicción de su puntaje.' },
      { icon: 'route', title: 'Próximos pasos personalizados', body: 'Conversamos sobre qué servicios o acciones pueden ajustarse a su situación, qué implican y qué esperar.' },
    ],
    limits: {
      title: 'Lo que debe saber antes de empezar',
      items: [
        'No se garantiza un puntaje de crédito, una eliminación, una aprobación ni un plazo determinado.',
        'La información negativa correcta y vigente no se puede eliminar solo porque sea desfavorable.',
        'Usted mismo puede disputar sin costo la información inexacta con los burós de crédito.',
        'Los costos, los plazos y el alcance del servicio dependen de su situación y se explican antes de que usted se comprometa.',
      ],
      source: { label: 'Oficina para la Protección Financiera del Consumidor (CFPB): cuánto tiempo permanece la información negativa', href: 'https://www.consumerfinance.gov/es/obtener-respuestas/cuanto-tiempo-permanece-la-informacion-negativa-en-mis-informes-de-credito-es-323/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Una estrategia construida en torno a <em>su situación.</em>',
    lead: 'Las preguntas de crédito rara vez vienen de un solo asunto aislado. Cada caso sigue los mismos tres momentos, adaptados a lo que usted necesita.',
    steps: [
      { key: 'review', title: 'Revisión', body: 'Empezamos por sus metas y la información de crédito relacionada con sus preguntas.' },
      { key: 'strategy', title: 'Estrategia', body: 'Le explicamos los posibles próximos pasos y los servicios que pueden aplicar a lo que conversamos.' },
      { key: 'guidance', title: 'Acompañamiento', body: 'Usted avanza conociendo el proceso, el alcance acordado y lo que viene después.' },
    ],
  },

  consultation: {
    eyebrow: 'Su consulta',
    title: 'Empiece con una conversación.',
    body: 'Cuéntenos qué le gustaría entender. En una primera consulta, el equipo responde sus preguntas, le explica el alcance del servicio y le ayuda a identificar el próximo paso. Usted decide si continuar cuando entienda los términos.',
    expectations: consultationExpectations,
  },

  journey: {
    title: 'Dónde encaja este servicio.',
    body: 'La reparación y asesoría de crédito se enfoca en entender lo que le preocupa de su reporte y la información que puede necesitar una revisión más a fondo. No todos siguen el mismo orden: su camino puede empezar en cualquier etapa.',
    link: journeyLink,
  },

  faqs: [
    ['¿Qué puedo esperar de una primera consulta?', 'Puede hablar de sus metas, hacer preguntas sobre su información de crédito y saber qué opciones pueden ser relevantes. El alcance y los términos que aplican se explican antes de que usted decida si seguir adelante.'],
    ['¿Puedo disputar yo mismo la información inexacta?', 'Sí. Usted puede disputar sin costo la información que considere inexacta directamente con los burós de crédito y con la empresa que la reportó. Una consulta puede ayudarle a saber qué preguntar.'],
    ['¿Se puede eliminar información negativa que es correcta?', 'No. La información negativa correcta y vigente no se puede eliminar de forma legítima solo porque sea desfavorable. Lo que se puede hacer depende de los hechos y de las normas que apliquen.'],
    ['¿Mi puntaje de crédito subirá cierta cantidad o para cierta fecha?', 'No se garantiza un cambio de puntaje ni un plazo determinado. Los puntajes cambian por muchas razones, y los tiempos dependen del servicio, de la situación y de los terceros involucrados.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle },

  finalCta: {
    eyebrow: 'Su próximo paso',
    title: 'Entienda dónde está. Conozca lo que sigue.',
    body: 'Empiece con una consulta para conversar sobre sus preguntas y saber qué opciones pueden ser relevantes para su situación.',
    photoAlt: 'Una asesora de InterCredit revisa un documento impreso con una visitante en su escritorio',
  },
};
