// Spanish twin of ../debts-negotiation.mjs. DRAFT 21-dic (Jessica + attorney).
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'debts-negotiation',
  editorialStatus: 'draft',

  seo: {
    title: 'Asesoría en negociación de deudas en Miami | InterCredit Solution',
    description: '¿Dudas sobre saldos vencidos o cuentas en cobro? Entienda las opciones, los términos y sus consecuencias antes de cualquier acuerdo. Agende una consulta en Miami.',
    ogImageAlt: 'Negociación de deudas: ilustración de una revisión de cuentas pendientes de muestra, por InterCredit Solution',
  },

  hero: {
    name: 'Negociación de deudas',
    lead: 'Deje en nuestras manos las conversaciones difíciles.',
  },

  situation: {
    eyebrow: 'Entender su situación',
    title: 'Conozca sus opciones <em>antes de decidir.</em>',
    body: 'Las cuentas pendientes plantean preguntas distintas según el acreedor, el estado de la cuenta y sus circunstancias. Entenderlas primero le ayuda a evaluar con calma cualquier acuerdo.',
    items: [
      'Una tarjeta de crédito, una cuenta médica o un saldo personal vencido.',
      'Una cuenta en cobro y dudas sobre lo que significa.',
      'Un acuerdo propuesto y unos términos que quiere entender.',
      'Cómo puede afectar un acuerdo a sus otras obligaciones.',
    ],
  },

  scope: {
    title: 'Entienda los caminos disponibles.',
    intro: 'Le ayudamos a revisar las cuentas que le preocupan y le explicamos los enfoques que pueden aplicar y lo que implica cada uno antes de acordar nada.',
    items: [
      { icon: 'accounts', title: 'Revisión de cuentas', body: 'Revisamos el saldo, el estado y los datos del acreedor de cada cuenta que quiera tratar.' },
      { icon: 'route', title: 'Análisis de opciones', body: 'Revisamos los posibles enfoques, sus términos y sus consecuencias, cuando apliquen.' },
      { icon: 'chat', title: 'Conversaciones con acreedores', body: 'Entienda cómo funcionan las conversaciones con los acreedores y qué tiene que aceptar un acreedor.' },
      { icon: 'plan', title: 'Próximos pasos', body: 'Aclaramos el alcance de cualquier ayuda que usted autorice y qué pasa después de un acuerdo.' },
    ],
    limits: {
      title: 'Lo que debe saber antes de empezar',
      items: [
        'Los acreedores deciden si aceptan un acuerdo; no se garantiza un pago menor ni una reducción del saldo.',
        'Los acuerdos pueden tener consecuencias en su crédito y, en algunos casos, en sus impuestos. Se le explican antes de decidir.',
        'No deje de pagar a un acreedor sin entender las consecuencias.',
        'Los costos, los plazos y el alcance del servicio se explican antes de que usted se comprometa, y no se cobra nada antes de prestar el servicio.',
      ],
      source: { label: 'CFPB: qué es un programa de alivio de deudas y si debe usarlo (en inglés)', href: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-relief-program-and-how-do-i-know-if-i-should-use-one-en-1457/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Pasos claros para <em>conversaciones difíciles.</em>',
    lead: 'Las dudas sobre deudas necesitan contexto antes de cualquier llamada a un acreedor. Cada caso sigue los mismos tres momentos.',
    steps: [
      { key: 'review', title: 'Revisión', body: 'Miramos sus cuentas pendientes, su estado y lo que más le importa a usted.' },
      { key: 'strategy', title: 'Estrategia', body: 'Le explicamos los enfoques que pueden aplicar, sus términos y sus consecuencias.' },
      { key: 'guidance', title: 'Acompañamiento', body: 'Usted sabe qué se está conversando con cada acreedor y qué pasa después.' },
    ],
  },

  consultation: {
    eyebrow: 'Su consulta',
    title: 'Hable de sus dudas sobre deudas.',
    body: 'Cuéntenos qué cuentas le preocupan, sin compartir números de cuenta en esta página. En una primera consulta, el equipo responde sus preguntas y le explica si el servicio puede aplicar. Usted decide si continuar cuando entienda los términos.',
    expectations: consultationExpectations,
  },

  journey: {
    title: 'Dónde encaja este servicio.',
    body: 'La negociación de deudas pertenece a la etapa de Resolver: explorar opciones para las cuentas pendientes. No todos siguen el mismo orden: su camino puede empezar en cualquier etapa.',
    link: journeyLink,
  },

  faqs: [
    ['¿Se garantiza un pago menor?', 'No. Cualquier acuerdo depende de sus circunstancias y de lo que acepte el acreedor. No se garantiza ninguna reducción de pagos, saldos ni cargos.'],
    ['¿Debo dejar de pagar a mis acreedores?', 'Nadie debería dejar de pagar a un acreedor sin entender las consecuencias, que pueden incluir cargos por atraso, gestiones de cobro y efectos en su crédito. Hable primero de su situación.'],
    ['¿Qué puedo esperar de una consulta?', 'Una conversación sobre las cuentas que le preocupan, el alcance del servicio disponible y los posibles próximos pasos.'],
    ['¿Un acuerdo puede afectar mi crédito?', 'Puede. Cómo se reporta una cuenta después de un acuerdo depende del acreedor y de los términos. Se le explica antes de decidir.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle },

  finalCta: {
    eyebrow: 'Su próximo paso',
    title: 'Empiece por entender sus opciones.',
    body: 'Agende una consulta para conversar sobre las cuentas que le preocupan y los enfoques que pueden aplicar.',
    photoAlt: 'Una asesora de InterCredit se reúne con dos visitantes en la mesa redonda de la oficina de Miami',
  },
};
