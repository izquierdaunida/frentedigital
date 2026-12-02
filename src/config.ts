/**
 * Configuración del Frente Digital.
 *
 * Action Network maneja dos identificadores distintos:
 *  - 870040: ID interno del formulario en la interfaz de Action Network.
 *  - 615a193b-d0c6-4791-9caa-8be711bf2727: UUID del recurso que usa la API v2.
 *
 * El POST de altas se hace contra el helper de submissions del formulario:
 * https://actionnetwork.org/api/v2/forms/[uuid]/submissions
 * No requiere API key: es el mecanismo "blind POST" pensado para formularios
 * propios, y evita exponer credenciales en el navegador.
 */
const actionNetworkFormUuid = '615a193b-d0c6-4791-9caa-8be711bf2727';

export const ACTION_NETWORK = {
  formUuid: actionNetworkFormUuid,
  formId: '870040',
  submitUrl: `https://actionnetwork.org/api/v2/forms/${actionNetworkFormUuid}/submissions`,
  publicFormUrl: 'https://actionnetwork.org/forms/frente-digital-iu',
} as const;

export const SITE = {
  name: 'Frente Digital',
  organization: 'Izquierda Unida',
  url: 'https://frentedigital.iunida.org',
  description:
    'Frente Digital de Izquierda Unida: una red para participar en convocatorias, movilizaciones y actividades cerca de ti.',
  datePublished: '2026-11-26',
  dateModified: '2026-11-26',
  whatsapp: 'https://whatsapp.com/channel/0029VaX63TcGZNCoRium7a3X',
  whatsappShareText: [
    '🔻 *Ya me he apuntado en el Frente Digital de Izquierda Unida*',
    'En *momentos difíciles*, toca juntarnos frente a la amenaza reaccionaria. Nos va a encontrar más fuertes que nunca, *hombro con hombro*, defendiendo los derechos que hemos conquistado.',
    'Las redes sociales no son neutrales. Están en manos de oligarcas vinculados a la extrema derecha que silencian y manipulan nuestros contenidos. El Frente Digital es una *red autónoma y soberana* para conectarnos sin depender de sus algoritmos.',
    '*Ya somos 5.000. Apúntate tú también*: https://frentedigital.iunida.org',
  ].join('\n\n'),
  telegram: 'https://t.me/iunida',
  privacy: '/privacidad',
  officialPrivacy:
    'https://izquierdaunida.org/aviso-legal-y-politica-de-privacidad/',
  legalEntity: 'Izquierda Unida Federal',
  legalCif: 'G78269206',
  legalAddress: 'Calle Villablanca, 53, 28032 Madrid',
  legalEmail: 'legal@izquierdaunida.org',
  aepd: 'https://www.aepd.es/',
  actionNetworkPrivacy: 'https://actionnetwork.org/privacy/',
  contactEmail: 'info@izquierdaunida.org',
} as const;
