// Spanish twin of ../negotiation-of-collection-accounts-in-court.mjs. DRAFT 21-dic. Lot 3: blocked by the attorney in
// both languages; do not publish until the English is approved.
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'negotiation-of-collection-accounts-in-court',
  editorialStatus: 'draft',

  seo: {
    title: 'Cuentas en cobro judicial: consulta en Miami | InterCredit',
    description: '¿Una cuenta en cobro relacionada con un aviso judicial? Entienda su situación, el papel de cada profesional y el próximo paso. Agende una consulta en Miami.',
    ogImageAlt: 'Cuentas en cobro judicial: ilustración de la revisión de un caso de cobro de muestra, por InterCredit Solution',
  },

  hero: {
    name: 'Cuentas en cobro judicial',
    lead: '¿Tiene una disputa por una deuda? Entienda su próximo paso.',
  },

  situation: {
    eyebrow: 'Entender su situación',
    title: 'Sepa lo que su situación <em>puede requerir.</em>',
    body: 'Una cuenta en cobro relacionada con un aviso judicial puede sentirse urgente y confusa. Entender lo que recibió, y quién puede ayudarle con cada parte, es el primer paso.',
    items: [
      'Una cuenta en cobro relacionada con un aviso judicial o una demanda.',
      'Exigencias de una agencia de cobro o de un comprador de deudas.',
      'Dudas sobre cómo hablar con el cobrador o con su abogado.',
      'Dudas sobre la diferencia entre la orientación de crédito y la representación legal.',
    ],
  },

  scope: {
    title: 'Aclare el papel de cada profesional.',
    intro: 'Le ayudamos a entender su situación de cobro, le explicamos qué cubre nuestro servicio e identificamos cuándo necesita un abogado calificado.',
    items: [
      { icon: 'search', title: 'Revisión del contexto', body: 'Conversamos, a grandes rasgos, sobre la cuenta en cobro y el aviso que recibió.' },
      { icon: 'chat', title: 'Conversaciones con el cobrador', body: 'Entienda cómo funcionan las conversaciones con un cobrador y qué requeriría cualquier acuerdo.' },
      { icon: 'user', title: 'Referencia a un abogado', body: 'Identificamos cuándo se necesita un abogado calificado para recibir asesoría o representación legal.' },
      { icon: 'plan', title: 'Próximos pasos', body: 'Aclaramos el alcance del servicio disponible y los plazos que debe tener en cuenta.' },
    ],
    limits: {
      title: 'Lo que debe saber antes de empezar',
      items: [
        'InterCredit no ofrece asesoría ni representación legal.',
        'No ignore un aviso judicial: los avisos legales pueden tener plazos estrictos. Comuníquese pronto con un abogado calificado.',
        'No se garantiza ningún acuerdo, arreglo ni resultado judicial.',
        'Los costos, los plazos y el alcance del servicio se explican antes de que usted se comprometa.',
      ],
      source: { label: 'CFPB: qué hacer si un cobrador o un acreedor le demanda (en inglés)', href: 'https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-im-sued-by-a-debt-collector-or-creditor-en-334/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Un orden claro para <em>una situación urgente.</em>',
    lead: 'Un aviso judicial necesita pasos ordenados y con calma. Cada caso sigue los mismos tres momentos.',
    steps: [
      { key: 'review', title: 'Revisión', body: 'Miramos la cuenta en cobro y el aviso que recibió, y anotamos los plazos.' },
      { key: 'strategy', title: 'Estrategia', body: 'Aclaramos qué cubre nuestro servicio y cuándo se necesita un abogado.' },
      { key: 'guidance', title: 'Acompañamiento', body: 'Usted sabe cuál es el próximo paso, a quién contactar y cómo funciona el seguimiento.' },
    ],
  },

  consultation: {
    eyebrow: 'Su consulta',
    title: 'Aclare su próximo paso.',
    body: 'Cuéntenos sobre la cuenta en cobro, sin compartir números de caso ni de cuenta en esta página. Si su aviso tiene un plazo, comuníquese también de inmediato con un abogado calificado. Usted decide si continuar cuando entienda los términos.',
    expectations: consultationExpectations,
  },

  journey: {
    title: 'Dónde encaja este servicio.',
    body: 'Las cuentas en cobro judicial pertenecen a la etapa de Resolver: explorar opciones para las cuentas pendientes. No todos siguen el mismo orden: su camino puede empezar en cualquier etapa.',
    link: journeyLink,
  },

  faqs: [
    ['¿InterCredit ofrece representación legal?', 'No. InterCredit no ofrece asesoría ni representación legal. Para eso, consulte a un abogado calificado.'],
    ['¿Puedo ignorar un aviso judicial mientras espero la consulta?', 'No. Los avisos judiciales pueden tener plazos estrictos. Comuníquese pronto con un abogado calificado, incluso antes de su consulta.'],
    ['¿Se puede garantizar un acuerdo o un resultado judicial?', 'No. Cualquier acuerdo depende de la otra parte, y los resultados judiciales los decide el tribunal.'],
    ['¿Qué puedo esperar de una consulta?', 'Una conversación sobre la cuenta en cobro, lo que cubre nuestro servicio y cuándo se necesita un abogado.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle },

  finalCta: {
    eyebrow: 'Su próximo paso',
    title: 'Tenga claro el papel del servicio disponible.',
    body: 'Agende una consulta para entender su cuenta en cobro y el próximo paso que le corresponde.',
    photoAlt: 'Una asesora de InterCredit se reúne con un visitante en la oficina de Miami',
  },
};
