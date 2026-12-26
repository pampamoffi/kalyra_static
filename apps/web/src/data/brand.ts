export const brand = 'Kalyra Statycs';
export const images = {
  logo: '/kalyra-logo.png',
  hero: 'https://images.hostinger.com/6eaf9048-7f4f-48ac-a44f-ea75191799df/1d6e90d7-174d-449a-ab98-69d4de4c6c3d.png',
  clothing: 'https://images.hostinger.com/6eaf9048-7f4f-48ac-a44f-ea75191799df/cdd70874-83eb-4f5e-88c9-8583eb05ff92.png',
  jewelry: 'https://images.hostinger.com/6eaf9048-7f4f-48ac-a44f-ea75191799df/51647c63-f7b6-4ee8-96ff-2832c08aaa91.png',
};
export const navigation = [
  { to: '/', label: 'Inicio' },
  { to: '/ropa', label: 'Ropa' },
  { to: '/joyeria', label: 'Joyería' },
  { to: '/activacion', label: 'El ritual' },
  { to: '/esencia', label: 'Nuestra esencia' },
];
export const collections = {
  clothing: {
    number: '01', eyebrow: 'ROPA CON ESTAMPADOS PERSONALIZADOS', title: 'Tu piel.\nTus reglas.',
    intro: 'El negro es el lienzo. Tú eres la historia. Una propuesta de ropa gótica y rockera donde tus símbolos, palabras e ideas encuentran su lugar.',
    image: images.clothing, alt: 'Estilismo gótico con camiseta negra de ilustración ornamental y cadenas',
    items: [
      { title: 'Tu símbolo', text: 'Rosas, cuervos, ornamentación y referencias oscuras. Cuéntanos qué representa tu mundo y lo convertimos en una idea de estampado.' },
      { title: 'Tu mensaje', text: 'Una palabra, una frase o un nombre. Define el texto, su ubicación y el estilo que te identifica.' },
      { title: 'Tu universo', text: 'Comparte tu propia idea visual. La técnica, la prenda, las tallas y la viabilidad se confirman en la atención externa.' },
    ],
    note: 'Las imágenes son referencias de estilo, no un catálogo de piezas con disponibilidad confirmada.',
  },
  jewelry: {
    number: '02', eyebrow: 'JOYERÍA DE ESPÍRITU OSCURO', title: 'Pequeños objetos.\nGran significado.',
    intro: 'Detalles que hablan sin decir una palabra. Descubre un universo de cadenas, anillos y colgantes de inspiración gótica, con intención propia.',
    image: images.jewelry, alt: 'Colgante ornamental con piedra roja, anillos y cadenas sobre terciopelo vino',
    items: [
      { title: 'Colgantes con carácter', text: 'Siluetas ornamentales, símbolos y detalles que puedes llevar cerca. Define la estética que buscas para consultar las opciones.' },
      { title: 'Anillos que cuentan historias', text: 'Una presencia sutil o una pieza protagonista. La medida, los materiales y los acabados se confirman antes de cualquier pedido externo.' },
      { title: 'Cadenas y combinaciones', text: 'Un detalle aislado o capas con actitud rockera. Prepara tus preferencias para encontrar una combinación que se sienta tuya.' },
    ],
    note: 'Fotografía de inspiración. Los materiales, las medidas y las piezas disponibles se confirman por los canales de atención externos.',
  },
};
export const ritualFaqs = [
  { question: '¿Se puede activar tanto la ropa como la joyería?', answer: 'Sí. Puedes indicar tu interés en activación o rezo para cualquiera de las dos. La forma concreta del servicio se acuerda por los canales de atención externos.' },
  { question: '¿El ritual es obligatorio?', answer: 'No. Es un servicio extra y completamente opcional. Puedes elegir una pieza solo por su diseño, sin activación ni rezo.' },
  { question: '¿Qué diferencia hay entre activada y rezada?', answer: 'Son dos preferencias para la preparación espiritual de tu pieza: una centrada en una intención y otra en una oración. La práctica específica se debe aclarar y acordar antes de solicitar el servicio.' },
  { question: '¿Garantiza protección o algún resultado?', answer: 'No. Es una práctica simbólica y espiritual ligada a tus creencias personales. No garantiza resultados ni sustituye atención médica, psicológica o profesional.' },
  { question: '¿Puedo comprar o pagar aquí?', answer: 'No. Esta web sirve para conocer el universo de Kalyra Statycs y preparar tu idea. Los pedidos, la disponibilidad, los precios y los pagos se gestionan fuera de la web. Los canales de atención todavía están por confirmar.' },
];
