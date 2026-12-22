import type { Localized } from "@/lib/i18n";

/**
 * Legal copy carried over from the existing website. Two passages were updated
 * because they no longer described the site: fonts are now self-hosted (no
 * connection to Google Fonts), and the optional reservation inquiry runs in the
 * visitor's browser. The resort should review both languages before launch.
 */
export type LegalBlock = string | { list: string[] };
export type LegalDocument = {
  title: string;
  updatedLabel: string;
  intro: string;
  sections: { title: string; blocks: LegalBlock[] }[];
};

/** ISO date of the last change to this file's text. */
export const legalUpdated = "2026-12-22";

export const privacy: Localized<LegalDocument> = {
  es: {
    title: "Aviso de privacidad",
    updatedLabel: "Última actualización",
    intro:
      "En Atlakamani respetamos tu privacidad. Este aviso explica, en palabras sencillas, qué información se trata cuando visitas este sitio y cuando reservas con nosotros, de acuerdo con la Ley para la Protección de Datos Personales de El Salvador.",
    sections: [
      {
        title: "Quiénes somos",
        blocks: [
          "Atlakamani, hotel ubicado en Caserío Conchaguita, Playa Las Flores, Chirilagua, San Miguel, El Salvador. Contacto: WhatsApp +503 7148 8025.",
        ],
      },
      {
        title: "Este sitio web no recopila tus datos",
        blocks: [
          {
            list: [
              "No tiene registro ni inicio de sesión.",
              "No usa cookies propias ni herramientas de analítica, seguimiento o publicidad.",
              "La consulta de reserva es opcional y funciona solo en tu navegador: prepara un mensaje de WhatsApp con las fechas, huéspedes y habitación que elijas. No recibimos ni guardamos nada hasta que tú decides enviar ese mensaje.",
            ],
          },
        ],
      },
      {
        title: "Servicios de terceros",
        blocks: [
          {
            list: [
              "Alojamiento: el servicio que aloja la página puede registrar datos técnicos de la visita (como dirección IP y tipo de navegador) por motivos de seguridad y funcionamiento. Nosotros no usamos esos registros para identificarte.",
              "Enlaces externos: los botones de WhatsApp, Instagram, Google Maps y reseñas de Google te llevan a plataformas de terceros, que tienen sus propias políticas de privacidad. No controlamos lo que esas plataformas hacen con tu información.",
            ],
          },
        ],
      },
      {
        title: "Cuando reservas o te hospedas con nosotros",
        blocks: [
          "Si nos escribes por WhatsApp o te hospedas en el hotel, nos compartes datos como tu nombre, número de teléfono, fechas de estadía, número de huéspedes y los servicios que solicitas. Usamos esa información únicamente para:",
          {
            list: [
              "Responder tus consultas y gestionar tu reserva.",
              "Atenderte durante tu estadía y llevar la cuenta de tus consumos y pagos.",
              "Cumplir con las obligaciones legales y fiscales que nos correspondan.",
            ],
          },
          "No vendemos, alquilamos ni compartimos tus datos con terceros para publicidad. Solo los comunicaríamos si una ley o una autoridad competente lo exige.",
          "Guardamos tus datos solo durante el tiempo necesario para esos fines y aplicamos medidas razonables para protegerlos y limitar quién puede verlos.",
        ],
      },
      {
        title: "Tus derechos",
        blocks: [
          "Puedes pedirnos en cualquier momento saber qué datos tuyos tenemos, corregirlos, solicitar que los eliminemos u oponerte a su uso, salvo cuando la ley nos obligue a conservarlos. Escríbenos por WhatsApp al +503 7148 8025 y te responderemos.",
        ],
      },
      {
        title: "Cambios a este aviso",
        blocks: [
          "Podemos actualizar este aviso. Publicaremos siempre la versión vigente en esta página, con su fecha de actualización.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    updatedLabel: "Last updated",
    intro:
      "At Atlakamani we respect your privacy. This notice explains, in plain words, what information is handled when you visit this site and when you book with us, in accordance with El Salvador's Personal Data Protection Law. If the two versions differ, the Spanish version prevails.",
    sections: [
      {
        title: "Who we are",
        blocks: [
          "Atlakamani, a hotel located in Caserío Conchaguita, Playa Las Flores, Chirilagua, San Miguel, El Salvador. Contact: WhatsApp +503 7148 8025.",
        ],
      },
      {
        title: "This website does not collect your data",
        blocks: [
          {
            list: [
              "It has no registration or login.",
              "It does not use its own cookies or any analytics, tracking or advertising tools.",
              "The reservation inquiry is optional and runs only in your browser: it prepares a WhatsApp message with the dates, guests and room you choose. We receive and store nothing until you decide to send that message.",
            ],
          },
        ],
      },
      {
        title: "Third-party services",
        blocks: [
          {
            list: [
              "Hosting: the service that hosts this page may log technical data about your visit (such as IP address and browser type) for security and operation. We do not use those logs to identify you.",
              "External links: the WhatsApp, Instagram, Google Maps and Google reviews buttons take you to third-party platforms with their own privacy policies. We do not control what those platforms do with your information.",
            ],
          },
        ],
      },
      {
        title: "When you book or stay with us",
        blocks: [
          "If you message us on WhatsApp or stay at the hotel, you share details such as your name, phone number, dates, number of guests and the services you request. We use that information only to:",
          {
            list: [
              "Answer your questions and manage your reservation.",
              "Look after you during your stay and keep track of your charges and payments.",
              "Meet the legal and tax obligations that apply to us.",
            ],
          },
          "We do not sell, rent or share your data with third parties for advertising. We would only disclose it if a law or a competent authority requires it.",
          "We keep your data only for as long as needed for those purposes and apply reasonable measures to protect it and limit who can see it.",
        ],
      },
      {
        title: "Your rights",
        blocks: [
          "You can ask us at any time what data we hold about you, correct it, request its deletion or object to its use, except where the law requires us to keep it. Message us on WhatsApp at +503 7148 8025 and we will reply.",
        ],
      },
      {
        title: "Changes to this notice",
        blocks: [
          "We may update this notice. The current version will always be published on this page with its date.",
        ],
      },
    ],
  },
};

export const terms: Localized<LegalDocument> = {
  es: {
    title: "Términos de uso",
    updatedLabel: "Última actualización",
    intro: "Al usar este sitio aceptas estos términos. Si no estás de acuerdo, te pedimos no utilizarlo.",
    sections: [
      {
        title: "Sitio informativo",
        blocks: [
          "Este sitio presenta información general sobre Atlakamani y sus servicios. No es una plataforma de reserva ni de pago en línea. La consulta de reserva solo prepara un mensaje de WhatsApp.",
        ],
      },
      {
        title: "Precios, disponibilidad y reservas",
        blocks: [
          {
            list: [
              "Las tarifas, horarios y servicios publicados son referenciales y pueden cambiar sin previo aviso.",
              "Todo está sujeto a disponibilidad. Una reserva solo queda confirmada cuando Atlakamani te lo confirma directamente por mensaje, junto con sus condiciones (pagos, anticipos y cancelaciones).",
              "Las fotografías son ilustrativas; la distribución o el mobiliario de cada habitación puede variar.",
            ],
          },
        ],
      },
      {
        title: "Surf, motos y otras actividades",
        blocks: [
          "El mar, el surf y la conducción de vehículos implican riesgos propios. La participación en estas actividades es voluntaria y bajo la responsabilidad de cada persona, que debe conocer su nivel, seguir las indicaciones del personal y respetar las condiciones del mar y las normas de tránsito. El alquiler de tablas y motos está sujeto a las condiciones que se informen al momento de contratarlo.",
        ],
      },
      {
        title: "Enlaces a otros sitios",
        blocks: [
          "Este sitio incluye enlaces a WhatsApp, Instagram y Google. No somos responsables del contenido ni de las prácticas de esos sitios.",
        ],
      },
      {
        title: "Propiedad del contenido",
        blocks: [
          "El nombre, logo, textos y fotografías de este sitio pertenecen a Atlakamani o se usan con autorización. No pueden copiarse ni usarse con fines comerciales sin nuestro permiso por escrito.",
        ],
      },
      {
        title: "Limitación de responsabilidad",
        blocks: [
          "Procuramos que la información esté actualizada y sea correcta, pero puede contener errores u omisiones. En lo permitido por la ley, Atlakamani no responde por decisiones tomadas solo con base en la información de este sitio sin confirmarla con nosotros.",
        ],
      },
      {
        title: "Ley aplicable",
        blocks: ["Estos términos se rigen por las leyes de la República de El Salvador."],
      },
      { title: "Contacto", blocks: ["Para cualquier duda: WhatsApp +503 7148 8025."] },
    ],
  },
  en: {
    title: "Terms of use",
    updatedLabel: "Last updated",
    intro:
      "By using this site you accept these terms. If you do not agree, please do not use it. If the two versions differ, the Spanish version prevails.",
    sections: [
      {
        title: "Informational site",
        blocks: [
          "This site presents general information about Atlakamani and its services. It is not an online booking or payment platform. The reservation inquiry only prepares a WhatsApp message.",
        ],
      },
      {
        title: "Prices, availability and reservations",
        blocks: [
          {
            list: [
              "Published rates, hours and services are for reference and may change without notice.",
              "Everything is subject to availability. A reservation is confirmed only when Atlakamani confirms it to you directly by message, together with its conditions (payments, deposits and cancellations).",
              "Photographs are illustrative; the layout or furniture of each room may vary.",
            ],
          },
        ],
      },
      {
        title: "Surfing, scooters and other activities",
        blocks: [
          "The sea, surfing and driving vehicles carry their own risks. Taking part is voluntary and the responsibility of each person, who must know their own level, follow staff guidance and respect sea conditions and traffic rules. Board and scooter rentals are subject to the conditions given at the time of rental.",
        ],
      },
      {
        title: "Links to other sites",
        blocks: [
          "This site includes links to WhatsApp, Instagram and Google. We are not responsible for the content or practices of those sites.",
        ],
      },
      {
        title: "Content ownership",
        blocks: [
          "The name, logo, text and photographs on this site belong to Atlakamani or are used with permission. They may not be copied or used commercially without our written consent.",
        ],
      },
      {
        title: "Limitation of liability",
        blocks: [
          "We try to keep this information current and correct, but it may contain errors or omissions. To the extent permitted by law, Atlakamani is not liable for decisions based only on this site without confirming the information with us.",
        ],
      },
      {
        title: "Governing law",
        blocks: ["These terms are governed by the laws of the Republic of El Salvador."],
      },
      { title: "Contact", blocks: ["For any questions: WhatsApp +503 7148 8025."] },
    ],
  },
};
