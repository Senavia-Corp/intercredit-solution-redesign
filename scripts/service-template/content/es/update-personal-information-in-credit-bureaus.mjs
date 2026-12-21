// Spanish twin of ../update-personal-information-in-credit-bureaus.mjs. DRAFT 21-dic (Jessica + attorney).
import { consultationExpectations, costFaq, journeyLink, processMeta, relatedTitle } from './shared.mjs';

export default {
  slug: 'update-personal-information-in-credit-bureaus',
  editorialStatus: 'draft',

  seo: {
    title: 'Corregir datos personales en su reporte de crédito | InterCredit',
    description: 'Revise el nombre, las direcciones y los contactos de sus reportes de crédito y sepa cómo pedir que se corrija lo inexacto. Agende una consulta en Miami.',
    ogImageAlt: 'Actualizar datos personales en los burós: ilustración de una revisión de datos personales de muestra, por InterCredit Solution',
  },

  hero: {
    name: 'Actualizar datos personales en los burós',
    lead: 'Los datos personales desactualizados en su reporte de crédito pueden causarle complicaciones innecesarias.',
  },

  situation: {
    eyebrow: 'Entender su situación',
    title: 'Cuando sus <em>datos personales</em> necesitan revisión.',
    body: 'Sus reportes de crédito incluyen datos personales como su nombre, sus direcciones y sus empleadores. Cuando esos datos están mal escritos, desactualizados o cambian de un reporte a otro, conviene saber cómo revisarlos.',
    items: [
      'Un nombre mal escrito o que aparece en distintas versiones.',
      'Direcciones antiguas o desconocidas en su reporte.',
      'Datos de empleo o de contacto desactualizados.',
      'Datos personales que no coinciden entre los burós de crédito.',
    ],
  },

  scope: {
    title: 'Una revisión enfocada en los datos reportados.',
    intro: 'Revisamos con usted los datos personales de sus reportes y le explicamos la forma adecuada de pedir que se corrijan los que son inexactos.',
    items: [
      { icon: 'user', title: 'Comparación de datos', body: 'Comparamos los datos personales que aparecen en sus reportes y anotamos lo que no coincide.' },
      { icon: 'report', title: 'Los canales adecuados', body: 'Entienda cómo se piden las correcciones a cada buró de crédito y a las empresas que reportan la información.' },
      { icon: 'check', title: 'Verificación', body: 'Sepa qué pruebas puede pedir un buró y cómo entregarlas por su propio proceso seguro.' },
      { icon: 'route', title: 'Próximos pasos', body: 'Conversamos sobre el alcance del servicio que aplica y qué esperar de cada solicitud.' },
    ],
    limits: {
      title: 'Lo que debe saber antes de empezar',
      items: [
        'Las correcciones deben reflejar información correcta. Los datos personales no se pueden cambiar para crear una nueva identidad de crédito.',
        'Usted mismo puede pedir las correcciones a los burós de crédito, sin costo.',
        'Cada buró decide sobre cada solicitud y puede pedirle que verifique su identidad; no se garantiza un resultado ni un plazo.',
        'Los costos, los plazos y el alcance del servicio se explican antes de que usted se comprometa.',
      ],
      source: { label: 'Oficina para la Protección Financiera del Consumidor (CFPB): qué hacer si encuentra un error en su informe de crédito', href: 'https://www.consumerfinance.gov/es/obtener-respuestas/que-debo-hacer-cuando-encuentro-un-error-en-mi-informe-de-credito-es-314/' },
    },
  },

  process: {
    ...processMeta,
    title: 'Datos correctos, <em>paso a paso.</em>',
    lead: 'Los datos personales son fáciles de describir y fáciles de equivocar en tres burós distintos. Cada caso sigue los mismos tres momentos.',
    steps: [
      { key: 'review', title: 'Revisión', body: 'Comparamos los datos personales de sus reportes e identificamos lo que está desactualizado o no coincide.' },
      { key: 'strategy', title: 'Estrategia', body: 'Le explicamos el canal adecuado para cada corrección y las pruebas que pueden pedirle.' },
      { key: 'guidance', title: 'Acompañamiento', body: 'Usted sabe qué solicitudes están en curso, quién decide sobre ellas y qué viene después.' },
    ],
  },

  consultation: {
    eyebrow: 'Su consulta',
    title: 'Pregunte por la información reportada.',
    body: 'Díganos qué datos le parecen incorrectos. En una primera consulta, el equipo revisa sus preguntas y le explica cómo se piden las correcciones. Usted decide si continuar cuando entienda los términos.',
    expectations: consultationExpectations,
  },

  journey: {
    title: 'Dónde encaja este servicio.',
    body: 'Actualizar los datos personales pertenece a la etapa de Corregir: asegurarse de que lo que se reporta sobre usted sea correcto. No todos siguen el mismo orden: su camino puede empezar en cualquier etapa.',
    link: journeyLink,
  },

  faqs: [
    ['¿Puedo corregir yo mismo los datos personales inexactos?', 'Sí. Usted puede pedir las correcciones directamente a los burós de crédito y a las empresas que reportan la información, sin costo.'],
    ['¿Puedo crear una nueva identidad de crédito cambiando mis datos?', 'No. Las correcciones deben reflejar información correcta. Crear una nueva identidad de crédito es ilegal.'],
    ['¿Por qué aparecen direcciones antiguas en mi reporte?', 'Los reportes de crédito pueden conservar direcciones anteriores que los prestamistas reportaron en el pasado. Una dirección antigua donde usted vivió no es necesariamente un error.'],
    ['¿Cuánto tarda una actualización?', 'Depende de cada buró y de la información de que se trate. No se garantiza un plazo; los pasos previstos se explican antes de empezar.'],
    costFaq,
    ['¿Debo enviar documentos de identidad por este sitio web?', 'No. Para agendar solo se pide su nombre, correo y celular. Si más adelante se necesitan documentos, le indicaremos cómo entregarlos por un proceso seguro.'],
  ],

  related: { title: relatedTitle },

  finalCta: {
    eyebrow: 'Su próximo paso',
    title: 'Empiece con una visión más clara de su información reportada.',
    body: 'Agende una consulta para revisar los datos personales de sus reportes y la forma adecuada de pedir correcciones.',
    photoAlt: 'Miembros del equipo de InterCredit llenan papeles juntos en la recepción',
  },
};
