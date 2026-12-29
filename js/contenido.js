/* Contenido del brief de MAJASHABA. Precios enteros en pesos colombianos.
   Conserva el id de cada ficha al modificar el catálogo. Las imágenes se
   resuelven desde index.html para que la tienda también funcione sin servidor. */
const tienda = {
  marca: 'Majashaba',
  lema: 'Tienda cristiana',
  cita: 'Jeremías 29:11',
  propuesta: 'Lleva tu fe',
  caligrafia: 'contigo',
  oferta: 'Ilustraciones y letras hechas a mano para compartir mensajes de Jesús en tu día a día.',
  taller: { src: 'imagenes/taller.jpg', alt: 'Una diseñadora dibuja en una mesa de trabajo junto a la ventana' },
  moneda: 'COP',
  idioma: 'es-CO',
  whatsapp: '573171000003',
  telefono: '317 100 0003',
  instagram: 'majashaba_store',
  entrega: 'En Bogotá y otras ciudades de Colombia. El costo depende del destino.',
  medios: 'El pago es anticipado. No manejamos pago contra entrega.',
  cambios: 'Antes de pedir, confirma tu talla, el color y los detalles del diseño.',
  costo: 'El envío se cotiza aparte según tu dirección.',
  plazo: 'Para una fecha especial, pide con 1 a 2 semanas hábiles de anticipación.',
  envioCambios: 'Tú asumes el costo del envío. Revisamos cada pieza antes de despacharla. Confirma los detalles del diseño y la talla antes de hacer tu pedido. En productos personalizados no aceptamos devoluciones por cambio de opinión. Si algo llegó mal, escríbenos para revisarlo.',
  politicaEnvios: 'En Bogotá coordinamos la entrega con inDrive, DiDi o Yango. Para otras ciudades de Colombia enviamos por Servientrega. El envío corre por tu cuenta y se cotiza según el destino.\n\nSi necesitas tu pedido para una fecha especial, hazlo con 1 a 2 semanas hábiles de anticipación. Revisa también el tiempo de cada producto. Escríbenos por WhatsApp para confirmar la fecha o consultar tu envío.',
  politicaCambios: 'Revisamos cada pieza antes de enviarla. Confirma tu talla, el color y el diseño al pedir. En los artículos hechos a tu medida o personalizados no aceptamos devoluciones por cambio de opinión o por una talla que elegiste de forma incorrecta.\n\nSi recibiste un producto defectuoso o diferente al que acordamos, escríbenos por WhatsApp con tu referencia. Esta política no limita la garantía ni los demás derechos que te correspondan.',
  terminos: 'Los precios están en pesos colombianos. Confirma por WhatsApp la disponibilidad, el diseño, la fecha y el valor del envío antes de pagar. Los hoodies con capota tienen un costo adicional.\n\nEl pago se realiza por anticipado. No ofrecemos pago contra entrega. Esta versión de la tienda permite probar la compra sin hacer pedidos ni cobros reales.',
  privacidad: 'Para probar la compra, usa datos ficticios. El carrito, las preferencias, la entrega y los pedidos de prueba se guardan en la sesión de esta pestaña. Los formularios no envían información a la tienda. Abrir WhatsApp o Instagram te lleva a esas plataformas sin transferirles el contenido del formulario.',
  contacto: 'Cuéntanos qué diseño tienes en mente o consulta la disponibilidad y el envío de tu pedido.',
  proceso: 'En Majashaba dibujamos a mano ilustraciones y letras inspiradas en el evangelio. Puedes elegir un diseño o contarnos qué mensaje de Jesús quieres compartir. Personalizamos las totebags desde cero y adaptamos algunas tipografías de las prendas. Confirma los detalles por WhatsApp antes de comprar.',
  envios: [
    { nombre: 'Mensajería en Bogotá', detalle: 'Coordinamos la entrega por inDrive, DiDi o Yango. El valor depende de tu dirección.' },
    { nombre: 'Servientrega', detalle: 'Para otras ciudades de Colombia, el valor del envío depende de la ciudad y la dirección de entrega.' }
  ],
  productos: [
    {
      id: 1, categoria: 'Accesorios', nombre: 'Totebag', precio: 35000,
      breve: 'Pintada a mano en lienzo claro', material: 'Lienzo · 39 × 39 cm',
      beneficio: 'Elige una frase, un versículo o un dibujo. Diseñamos tu bolsa desde cero y la pintamos a mano con pintura textil.',
      descripcion: 'Una bolsa de lienzo claro de 39 × 39 cm para llevar libros y objetos de uso diario. Soporta hasta 5 kg e incluye una etiqueta de Majashaba.',
      uso: 'Usamos pintura textil para conservar el color del diseño. Evita la lavadora y plancha la tela por el revés.',
      anticipacion: 'La preparación toma de 3 a 5 días. Pídela al menos con una semana de anticipación.',
      ejemplo: 'Una cruz con flores y mi versículo favorito',
      imagen: 'imagenes/totebag.jpg', miniatura: 'imagenes/previas/totebag.webp',
      alt: 'Totebag de lienzo con una cruz, flores y el mensaje Grow in Grace',
      vistas: ['Pintura y flores', 'Letras sobre el lienzo']
    },
    {
      id: 2, categoria: 'Decoración', nombre: 'Cuadro', precio: 25000,
      breve: 'Marco en blanco, negro o dorado', material: 'Ilustración · 25 × 20 cm',
      beneficio: 'Decora tu hogar o regala un cuadro con una imagen o un mensaje que tenga un significado especial para ti.',
      descripcion: 'Creamos el diseño que imaginas para tu espacio. Puedes elegir un marco blanco, negro o dorado.',
      uso: 'Mide 25 cm de largo por 20 cm de ancho. La impresión en papel propalcote permite apreciar los detalles y el color de la ilustración.',
      anticipacion: 'Pídelo al menos con 5 días hábiles de anticipación.',
      opciones: [{ nombre: 'marco', etiqueta: 'Color del marco', valores: ['Blanco', 'Negro', 'Dorado'] }],
      ejemplo: 'Un paisaje de montaña al atardecer',
      imagen: 'imagenes/cuadro.jpg', miniatura: 'imagenes/previas/cuadro.webp',
      alt: 'Cuadro de dos caminantes en un paisaje de montañas al atardecer',
      vistas: ['Ilustración', 'Detalle del marco']
    },
    {
      id: 3, categoria: 'Ropa', nombre: 'Hoodie', precio: 55000, precioDesde: true,
      breve: 'Algodón perchado, con o sin capota', material: 'Algodón perchado',
      beneficio: 'Lleva un mensaje de Jesús en un hoodie de algodón perchado. Elige el color y consulta las tipografías que puedes personalizar.',
      descripcion: 'Elige uno de nuestros estampados o personaliza las letras de los diseños disponibles. La versión con capota tiene un costo adicional que debes confirmar antes de pagar.',
      uso: 'Disponible en diferentes tallas y colores. Escríbenos para confirmar las opciones y tus medidas antes de hacer el pedido.',
      anticipacion: 'Pídelo al menos con 6 días hábiles de anticipación.',
      prenda: true,
      opciones: [{ nombre: 'capota', etiqueta: 'Acabado', valores: ['Sin capota', 'Con capota'] }],
      ejemplo: 'Un mensaje en letras blancas',
      imagen: 'imagenes/hoodie.jpg', miniatura: 'imagenes/previas/hoodie.webp',
      alt: 'Hoodie rosado con letras blancas y el mensaje God’s Plan',
      vistas: ['Estampado', 'Puño y tejido']
    },
    {
      id: 4, categoria: 'Ropa', nombre: 'Camisa', precio: 40000,
      breve: 'Manga corta en algodón y poliéster', material: 'Manga corta · Algodón y poliéster',
      beneficio: 'Elige una camisa de manga corta con un mensaje de fe para compartir en tu día a día.',
      descripcion: 'Puedes escoger uno de nuestros estampados o personalizar la tipografía en algunos diseños. Hay variedad de tallas y colores.',
      uso: 'Confeccionada en una mezcla de algodón y poliéster. Solo disponible en manga corta. Confirma la talla y el color con la tienda antes de pedir.',
      anticipacion: 'Pídela al menos con 6 días hábiles de anticipación.',
      prenda: true,
      ejemplo: 'Mi frase favorita en letra cursiva',
      imagen: 'imagenes/camisa.jpg', miniatura: 'imagenes/previas/camisa.webp',
      alt: 'Camisa clara de manga corta con la frase Faith Over Fear en caligrafía negra',
      vistas: ['Caligrafía', 'Detalle del cuello']
    }
  ]
};
