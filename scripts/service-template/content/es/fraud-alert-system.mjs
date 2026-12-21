// Spanish twin of ../fraud-alert-system.mjs. DRAFT 21-dic (Jessica + attorney). Terms follow the FTC's Spanish
// materials: «alerta de fraude», «congelamiento de crédito», «robo de identidad».
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'fraud-alert-system',
  editorialStatus: 'draft',

  seo: {
    title: 'Protección con alerta de fraude en Miami | InterCredit Solution',
    description: '¿Consultas o cuentas desconocidas en su reporte? Entienda la alerta de fraude, el congelamiento de crédito y qué hacer ante un robo de identidad.',
    ogImageAlt: 'Protección con alerta de fraude: ilustración de una revisión de actividad de crédito desconocida, por InterCredit Solution',
  },

  hero: {
    name: 'Protección con alerta de fraude',
    lead: 'Adelántese a la actividad sospechosa.',
  },

  situation: {
    eyebrow: 'Entender su situación',
    title: 'Tome en serio <em>la actividad desconocida.</em>',
    body: 'Una consulta que usted no hizo, una cuenta que no abrió o un aviso de filtración de datos pueden inquietarle. Entender lo que está viendo, y los pasos de protección disponibles, le ayuda a actuar con calma.',
    items: [
      'Una consulta o una cuenta en su reporte que usted no reconoce.',
      'Un aviso de que sus datos personales formaron parte de una filtración.',
      'Dudas sobre la diferencia entre una alerta de fraude y un congelamiento de crédito.',
      'Información que puede ser resultado de un robo de identidad.',
    ],
  },

  scope: {
    title: 'Entienda los pasos de protección disponibles.',
    intro: 'Le ayudamos a revisar lo que le preocupa, le explicamos las opciones que pueden aplicar y le indicamos los recursos oficiales para cada paso.',
    items: [
      { icon: 'search', title: 'Revisión de la información', body: 'Revisamos la actividad de crédito que le preocupa y anotamos lo que usted no reconoce.' },
      { icon: 'shield', title: 'Opciones de protección', body: 'Entienda las alertas de fraude, el congelamiento de crédito y cuándo puede aplicar cada uno.' },
      { icon: 'report', title: 'Recursos oficiales', body: 'Sepa dónde denunciar un posible robo de identidad y cómo comunicarse con los burós de crédito.' },
      { icon: 'bell', title: 'Seguimiento', body: 'Conversamos sobre el alcance del servicio disponible y cómo se daría seguimiento a la actividad inusual.' },
    ],
    limits: {
      title: 'Lo que debe saber antes de empezar',
      items: [
        'Ninguna medida de protección puede garantizar que no ocurra un fraude.',
        'Usted mismo puede colocar una alerta de fraude o un congelamiento de crédito con los burós, sin costo.',
        'No comparta contraseñas, PIN, su número de Seguro Social ni números de cuenta en este sitio web.',
        'Los costos, los plazos y el alcance del servicio se explican antes de que usted se comprometa.',
      ],
      source: { label: 'RobodeIdentidad.gov (FTC): denuncie un robo de identidad y obtenga un plan de recuperación', href: 'https://www.robodeidentidad.gov/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Pasos con calma ante <em>la actividad desconocida.</em>',
    lead: 'Una sospecha de fraude necesita un orden claro de pasos, no pánico. Cada caso sigue los mismos tres momentos.',
    steps: [
      { key: 'review', title: 'Revisión', body: 'Miramos la actividad que le preocupa y separamos lo que usted reconoce de lo que no.' },
      { key: 'strategy', title: 'Estrategia', body: 'Le explicamos las opciones de protección y los recursos oficiales que pueden aplicar.' },
      { key: 'guidance', title: 'Acompañamiento', body: 'Usted sabe qué pasos dar, en qué orden y cómo funciona el seguimiento.' },
    ],
  },

  consultation: {
    eyebrow: 'Su consulta',
    title: 'Aclare sus dudas sobre la actividad desconocida.',
    body: 'Cuéntenos qué notó, sin compartir números confidenciales en esta página. En una primera consulta, el equipo responde sus preguntas y le explica las opciones disponibles. Usted decide si continuar cuando entienda los términos.',
    expectations: consultationExpectations,
  },

  journey: {
    title: 'Dónde encaja este servicio.',
    body: 'La protección con alerta de fraude pertenece a la etapa de Proteger: reducir la incertidumbre sobre su información de crédito. No todos siguen el mismo orden: su camino puede empezar en cualquier etapa.',
    link: journeyLink,
  },

  faqs: [
    ['¿Una alerta de fraude puede evitar todo fraude?', 'No. Una alerta de fraude pide a los prestamistas que tomen pasos adicionales para verificar su identidad, pero ninguna medida de protección puede evitar todos los casos de fraude.'],
    ['¿Puedo colocar yo mismo una alerta de fraude?', 'Sí. Puede comunicarse con cualquiera de los burós de crédito nacionales para colocar una alerta de fraude, sin costo; ese buró avisa a los otros dos.'],
    ['¿Cuál es la diferencia entre una alerta de fraude y un congelamiento de crédito?', 'Una alerta de fraude pide a los prestamistas que verifiquen su identidad antes de abrir un crédito. Un congelamiento de crédito restringe el acceso a su reporte de crédito hasta que usted lo levante. Ambos son gratis.'],
    ['¿Dónde puedo denunciar un posible robo de identidad?', 'RobodeIdentidad.gov, de la Comisión Federal de Comercio (FTC), es el sitio oficial para denunciar un robo de identidad y obtener un plan de recuperación.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle },

  finalCta: {
    eyebrow: 'Su próximo paso',
    title: 'Entienda el próximo paso para lo que le preocupa.',
    body: 'Agende una consulta para conversar sobre la actividad que notó y las opciones de protección que pueden aplicar.',
    photoAlt: 'Miembros del equipo de InterCredit trabajan en la recepción de la oficina de Miami',
  },
};
