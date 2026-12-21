// Spanish twin of ../credit-monitoring-report.mjs. DRAFT 21-dic (Jessica + attorney).
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'credit-monitoring-report',
  editorialStatus: 'draft',

  seo: {
    title: 'Monitoreo y reporte de crédito en Miami | InterCredit Solution',
    description: 'Siga los cambios en su reporte de crédito, entienda qué significa la información reportada y sepa cuándo hacer preguntas. Agende una consulta en Miami.',
    ogImageAlt: 'Monitoreo y reporte de crédito: ilustración de una vista de actividad de crédito de muestra, por InterCredit Solution',
  },

  hero: {
    name: 'Monitoreo y reporte de crédito',
    lead: 'Permítanos estar pendientes de su crédito.',
  },

  situation: {
    eyebrow: 'Entender su situación',
    title: 'Manténgase al tanto de <em>los cambios reportados.</em>',
    body: 'Los reportes de crédito cambian a medida que los prestamistas actualizan su información. Saber qué cambió, y si le resulta conocido, facilita hacer las preguntas correctas a tiempo.',
    items: [
      'Actividad o una cuenta en su reporte que usted no reconoce.',
      'Cambios recientes en la información de sus cuentas que quiere entender.',
      'Se prepara para solicitar crédito y quiere saber qué pueden ver los prestamistas.',
      'Dudas sobre la diferencia entre un reporte de crédito y un puntaje de crédito.',
    ],
  },

  scope: {
    title: 'Una visión más clara de su información de crédito.',
    intro: 'Le ayudamos a leer su información de crédito, a notar los cambios que merecen una mirada más atenta y a entender qué puede hacer al respecto.',
    items: [
      { icon: 'report', title: 'Guía del reporte', body: 'Entienda las secciones de un reporte de crédito y el tipo de información que muestra cada una.' },
      { icon: 'history', title: 'Cambios y actividad', body: 'Revisamos los cambios recientes y cómo se revisan dentro del servicio que usted elija.' },
      { icon: 'search', title: 'Posibles inexactitudes', body: 'Aclaramos cómo hacer preguntas sobre información que puede ser incorrecta o desconocida.' },
      { icon: 'route', title: 'Próximos pasos', body: 'Conversamos sobre si el monitoreo se ajusta a su situación y qué incluye el servicio disponible.' },
    ],
    limits: {
      title: 'Lo que debe saber antes de empezar',
      items: [
        'El monitoreo no cambia su puntaje de crédito y no se garantiza ningún resultado.',
        'Qué se monitorea, con qué frecuencia y cómo se le mantiene informado se confirma antes de inscribirse.',
        'Usted puede obtener reportes de crédito gratis de cada buró nacional en AnnualCreditReport.com.',
        'Los costos, los plazos y el alcance del servicio se explican antes de que usted se comprometa.',
      ],
      source: { label: 'AnnualCreditReport.com: el sitio oficial de reportes de crédito gratis (en inglés)', href: 'https://www.annualcreditreport.com/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Claridad sobre <em>lo que cambia.</em>',
    lead: 'El monitoreo es útil cuando usted sabe lo que está mirando. Cada caso sigue los mismos tres momentos.',
    steps: [
      { key: 'review', title: 'Revisión', body: 'Miramos su información de crédito actual y las preguntas que hay detrás.' },
      { key: 'strategy', title: 'Estrategia', body: 'Le explicamos el alcance del monitoreo disponible y cómo se revisarían los cambios.' },
      { key: 'guidance', title: 'Acompañamiento', body: 'Usted sabe a qué estar atento, cómo se le mantendrá informado y qué hacer después.' },
    ],
  },

  consultation: {
    eyebrow: 'Su consulta',
    title: 'Conozca sus opciones de monitoreo.',
    body: 'Cuéntenos qué quiere vigilar. En una primera consulta, el equipo responde sus preguntas y le explica qué incluye el servicio disponible. Usted decide si continuar cuando entienda los términos.',
    expectations: consultationExpectations,
  },

  journey: {
    title: 'Dónde encaja este servicio.',
    body: 'El monitoreo pertenece a la etapa de Proteger: estar al tanto de su información de crédito con el tiempo. No todos siguen el mismo orden: su camino puede empezar en cualquier etapa.',
    link: journeyLink,
  },

  faqs: [
    ['¿El monitoreo garantiza un puntaje más alto?', 'No. El monitoreo le ayuda a estar al tanto de los cambios reportados; no cambia su puntaje ni garantiza ningún resultado.'],
    ['¿Cómo se me mantendrá informado?', 'Cómo y con qué frecuencia se le informa depende del servicio que elija. Se le explica antes de inscribirse.'],
    ['¿Qué hago si noto algo desconocido?', 'Pregúntenos. El equipo puede ayudarle a entender la información y los pasos para verificarla o para disputar la información que pueda ser inexacta.'],
    ['¿Cuál es la diferencia entre un reporte de crédito y un puntaje de crédito?', 'Un reporte de crédito enumera la información que los prestamistas reportan sobre sus cuentas. Un puntaje es un número que un modelo de puntuación calcula a partir de esa información.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle },

  finalCta: {
    eyebrow: 'Su próximo paso',
    title: 'Sepa lo que está mirando.',
    body: 'Empiece con una consulta para conversar sobre su información de crédito y saber si el monitoreo se ajusta a su situación.',
    photoAlt: 'Miembros del equipo de InterCredit trabajan en sus computadoras en la recepción',
  },
};
