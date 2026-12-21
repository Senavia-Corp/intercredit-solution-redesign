// Spanish twin of ../add-existing-credit-cards-to-credit-history.mjs. DRAFT 21-dic. Lot 3: blocked by the attorney in
// both languages. The Spanish name avoids «agregar», which could read as a promise to add accounts to a report.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'add-existing-credit-cards-to-credit-history',
  editorialStatus: 'draft',

  seo: {
    title: 'Sus tarjetas de crédito en su reporte de crédito | InterCredit',
    description: '¿Una tarjeta que ya tiene no aparece en su reporte de crédito? Entienda cómo reportan los emisores y cómo dar seguimiento. Agende en Miami.',
    ogImageAlt: 'Sus tarjetas de crédito en su historial: ilustración de cómo se reporta una tarjeta, por InterCredit Solution',
  },

  hero: {
    name: 'Sus tarjetas de crédito en su historial',
    lead: '¿Tiene tarjetas de crédito que no aparecen en su historial de crédito?',
  },

  situation: {
    eyebrow: 'Entender su situación',
    title: 'Sepa lo que cada reporte <em>muestra de sus tarjetas.</em>',
    body: 'No todas las cuentas aparecen en todos los reportes de crédito. Cómo se reporta una tarjeta depende del emisor, del buró y de su relación con la cuenta.',
    items: [
      'Una tarjeta que ya tiene no aparece en su reporte de crédito.',
      'Una tarjeta aparece en el reporte de un buró pero no en el de otro.',
      'Dudas sobre ser titular de una cuenta o usuario autorizado.',
      'Un historial de crédito corto y dudas sobre lo que se está reportando.',
    ],
  },

  scope: {
    title: 'Conozca cómo se reportan sus cuentas.',
    intro: 'Le ayudamos a revisar las tarjetas que ya tiene, a entender cómo se reportan y las formas veraces de aclarar la información con el emisor o el buró.',
    items: [
      { icon: 'card', title: 'Revisión de sus cuentas', body: 'Revisamos las tarjetas que ya tiene y cómo aparece cada una en sus reportes.' },
      { icon: 'report', title: 'Cómo se reporta', body: 'Entienda cómo el reporte depende del emisor, del buró y de la cuenta.' },
      { icon: 'user', title: 'Su relación con la cuenta', body: 'Aclaramos la diferencia entre el titular de una cuenta y un usuario autorizado.' },
      { icon: 'plan', title: 'Próximos pasos', body: 'Conversamos sobre formas veraces de dar seguimiento con el emisor o con los burós.' },
    ],
    limits: {
      title: 'Lo que debe saber antes de empezar',
      items: [
        'Solo se revisan cuentas que usted ya tiene. InterCredit no vende ni agrega líneas de crédito ajenas (tradelines).',
        'Cada emisor decide si reporta una cuenta y cómo; no todas las tarjetas se pueden agregar.',
        'No se garantiza ningún cambio en su puntaje de crédito.',
        'Los costos, los plazos y el alcance del servicio se explican antes de que usted se comprometa.',
      ],
      source: { label: 'CFPB: informes y puntajes de crédito, paso a paso', href: 'https://www.consumerfinance.gov/es/herramientas-del-consumidor/informes-y-puntajes-de-credito/respuestas/paso-a-paso/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Vea cómo se reportan <em>sus tarjetas.</em>',
    lead: 'Entender lo que reporta cada emisor va antes de cualquier seguimiento. Cada caso sigue los mismos tres momentos.',
    steps: [
      { key: 'review', title: 'Revisión', body: 'Miramos las tarjetas que ya tiene y cómo aparece cada una en sus reportes.' },
      { key: 'strategy', title: 'Estrategia', body: 'Le explicamos cómo se reporta cada cuenta y las opciones veraces de seguimiento.' },
      { key: 'guidance', title: 'Acompañamiento', body: 'Usted sabe a qué tarjetas dar seguimiento, con quién y qué pasa después.' },
    ],
  },

  consultation: {
    eyebrow: 'Su consulta',
    title: 'Aclare sus dudas sobre las tarjetas que ya tiene.',
    body: 'Díganos qué tarjetas quiere entender, sin compartir números de tarjeta en esta página. En una primera consulta, el equipo responde sus preguntas y le explica el alcance que puede aplicar. Usted decide si continuar cuando entienda los términos.',
    expectations: consultationExpectations,
  },

  journey: {
    title: 'Dónde encaja este servicio.',
    body: 'Las tarjetas que ya tiene pertenecen a la etapa de Crecer: formar un historial de crédito que refleje un uso responsable. No todos siguen el mismo orden: su camino puede empezar en cualquier etapa.',
    link: journeyLink,
  },

  faqs: [
    ['¿Se puede agregar cualquier tarjeta que ya tengo a mi reporte de crédito?', 'No. Cada emisor decide si reporta una cuenta a los burós de crédito y cómo lo hace.'],
    ['¿Que se reporte una cuenta garantiza que suba mi puntaje?', 'No. No se garantiza ningún cambio en su puntaje de crédito.'],
    ['¿Venden tradelines o agregan tarjetas que no son mías?', 'No. Solo se revisan las tarjetas que usted ya tiene, y su relación con cada cuenta se describe con veracidad.'],
    ['¿Tengo que dar datos de mis tarjetas en línea?', 'No. No envíe números de tarjeta ni claves de acceso por este sitio web ni por ningún formulario público.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle },

  finalCta: {
    eyebrow: 'Su próximo paso',
    title: 'Entienda cómo se reportan las cuentas que ya tiene.',
    body: 'Agende una consulta para revisar las tarjetas que ya tiene y el seguimiento que puede aplicar.',
    photoAlt: 'Una asesora de InterCredit revisa papeles con una visitante en la oficina',
  },
};
