// Spanish twin of ../corporate-credit-counseling.mjs. DRAFT 21-dic (Jessica + attorney).
import { bookingFaq, consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'corporate-credit-counseling',
  editorialStatus: 'draft',

  seo: {
    title: 'Asesoría de crédito empresarial en Miami | InterCredit Solution',
    description: '¿Dudas sobre el crédito de su negocio, las cuentas reportadas o los términos con proveedores? Revise el crédito de su empresa. Agende en Miami.',
    ogImageAlt: 'Asesoría de crédito empresarial: ilustración de una revisión de perfil de crédito de negocio de muestra, por InterCredit Solution',
  },

  hero: {
    name: 'Asesoría de crédito empresarial',
    lead: 'Manejar bien el crédito de su empresa es clave para mantener la estabilidad financiera y hacer crecer el negocio.',
  },

  situation: {
    eyebrow: 'Entender su situación',
    title: 'Entienda el <em>perfil de crédito de su negocio.</em>',
    body: 'La información de crédito de una empresa se reporta de forma distinta al crédito personal. Saber qué se reporta, y quién lo reporta, facilita planificar con prestamistas, proveedores y socios.',
    items: [
      'Dudas sobre cómo se reporta el crédito empresarial y quién lo reporta.',
      'Cuentas del negocio reportadas o términos con proveedores que quiere entender.',
      'Saldos del negocio que necesitan un plan más claro.',
      'Preparar a su empresa para una conversación con un prestamista o un proveedor.',
    ],
  },

  scope: {
    title: 'Orientación de crédito para preguntas de negocio.',
    intro: 'Le ayudamos a revisar la información reportada de su empresa, a entender las opciones que pueden aplicar y a organizar los próximos pasos.',
    items: [
      { icon: 'building', title: 'Contexto del crédito empresarial', body: 'Conversamos sobre la información relevante para el perfil de crédito de su empresa y en qué se diferencia del crédito personal.' },
      { icon: 'report', title: 'Revisión de lo reportado', body: 'Aclaramos dudas sobre las cuentas del negocio y el historial de pagos que se reportan.' },
      { icon: 'folder', title: 'Organización de deudas', body: 'Revisamos los saldos del negocio, los términos con proveedores y los enfoques que pueden aplicar.' },
      { icon: 'plan', title: 'Próximos pasos', body: 'Le explicamos el alcance de la asesoría que aplica a su empresa y cómo seguir.' },
    ],
    limits: {
      title: 'Lo que debe saber antes de empezar',
      items: [
        'InterCredit no presta dinero. Las decisiones de financiamiento son de cada prestamista o proveedor.',
        'El crédito empresarial y el personal son distintos; primero se confirma el alcance que aplica a su empresa.',
        'No se garantiza ninguna mejora del perfil de crédito del negocio.',
        'Los costos, los plazos y el alcance del servicio se explican antes de que usted se comprometa.',
      ],
      source: { label: 'SBA: cómo establecer crédito empresarial por primera vez (en inglés)', href: 'https://www.sba.gov/blog/how-establish-business-credit-first-time' },
    },
  },

  process: {
    ...processMeta,
    title: 'Una visión ordenada del <em>crédito de su empresa.</em>',
    lead: 'Las preguntas de crédito empresarial se aclaran con el contexto completo. Cada caso sigue los mismos tres momentos.',
    steps: [
      { key: 'review', title: 'Revisión', body: 'Miramos la información reportada de su empresa, sus saldos y sus metas.' },
      { key: 'strategy', title: 'Estrategia', body: 'Conversamos sobre las opciones que pueden aplicar y cómo encajan en su negocio.' },
      { key: 'guidance', title: 'Acompañamiento', body: 'Su empresa conoce los próximos pasos acordados y cómo funciona el seguimiento.' },
    ],
  },

  consultation: {
    eyebrow: 'Su consulta',
    title: 'Empiece a conversar sobre el crédito de su negocio.',
    body: 'Cuéntenos sobre su empresa y sus preguntas, sin compartir números de cuenta ni de identificación fiscal en esta página. En una primera consulta, el equipo le explica el alcance que puede aplicar. Usted decide si continuar cuando entienda los términos.',
    expectations: consultationExpectations,
  },

  journey: {
    title: 'Dónde encaja este servicio.',
    body: 'La asesoría de crédito empresarial pertenece a la etapa de Resolver: ordenar las preguntas de crédito y deudas del negocio. No todas las empresas siguen el mismo orden: su camino puede empezar en cualquier etapa.',
    link: journeyLink,
  },

  faqs: [
    ['¿Una consulta garantiza financiamiento para mi negocio?', 'No. InterCredit no presta dinero, y las decisiones de financiamiento son de cada prestamista o proveedor.'],
    ['¿Es lo mismo que la asesoría de crédito personal?', 'No. El crédito empresarial se reporta por separado y la información relevante puede ser distinta. Primero se confirma el alcance que aplica a su empresa.'],
    ['¿Puedo tratar varias preguntas sobre el crédito del negocio?', 'Sí. Al agendar, mencione los temas en la nota opcional, sin números de cuenta ni de identificación fiscal, para que el equipo confirme qué cubre la consulta.'],
    ['¿Con qué tipo de empresas trabajan?', 'Con entidades comerciales, como LLC y corporaciones, que tienen preguntas sobre el crédito reportado, sus saldos o los términos con proveedores.'],
    costFaq,
    bookingFaq,
  ],

  related: { title: relatedTitle },

  finalCta: {
    eyebrow: 'Su próximo paso',
    title: 'Entienda el próximo paso de su empresa.',
    body: 'Agende una consulta para conversar sobre las preguntas de crédito de su negocio y el alcance que puede aplicar.',
    photoAlt: 'Una asesora de InterCredit se reúne con dos visitantes en una sala de reuniones de la oficina de Miami',
  },
};
