# Majashaba 7

[Inicio](https://dariamasuarez.github.io/majashaba/) · [Productos](https://dariamasuarez.github.io/majashaba/productos/)

Descomprime el ZIP completo y abre `index.html` con un navegador moderno. La tienda funciona sin conexión y sin instalar dependencias. Conserva las carpetas al copiar o compartir el proyecto.

## Cambios de esta versión

- [Sobre nosotros](https://dariamasuarez.github.io/majashaba/#/nosotros) presenta el propósito cristiano de la marca y la foto del taller, a partir de la introducción y el objetivo del documento de diseño de Majashaba.
- [Términos](https://dariamasuarez.github.io/majashaba/terminos/), [privacidad](https://dariamasuarez.github.io/majashaba/privacidad/), [envíos](https://dariamasuarez.github.io/majashaba/envios/) y [cambios](https://dariamasuarez.github.io/majashaba/cambios/) tienen páginas independientes. Ayuda conserva las preguntas frecuentes y la consulta de pedidos de prueba.
- La compra se organiza en cuatro pasos. Contacto y dirección comparten un formulario. La tienda reutiliza esos datos para la compra y el envío. A continuación puedes seleccionar el método de pago de prueba y consultar el resultado. Cada resumen incluye fotos, cantidades, opciones y precios.
- El flujo de la [demostración](https://dariamasuarez.github.io/majashaba/?ejemplo#/datos) toma como referencia la [estructura de compra de WooCommerce](https://woocommerce.com/document/woocommerce-store-editing/customizing-cart-and-checkout/checkout-block/). El proyecto sigue siendo una tienda estática con simulación en JavaScript. La transferencia y la tarjeta son ejemplos. La tienda debe confirmar sus medios de pago antes de activar ventas reales.

## Inicio y productos

- En Inicio, el video de la Biblia se repite cada tres segundos. La portada selecciona el encuadre móvil o el horizontal al cargar. El botón de la esquina pausa o reanuda la reproducción. Si el dispositivo solicita reducir el movimiento o impide la reproducción automática, se muestra el primer fotograma hasta pulsar el botón.
- «Nuestros productos» muestra los primeros cuatro artículos en una fila en escritorio. En cada tarjeta puedes cambiar entre la foto original y dos ampliaciones de la misma toma con los puntos, las flechas, el teclado o un gesto horizontal.
- En Productos, el catálogo completo ocupa tres columnas junto al panel de filtros en escritorio. En pantallas pequeñas, la barra superior permite abrir los filtros. Puedes combinar varias categorías y un rango de precios en pesos colombianos. El rango incluye ambos límites y utiliza el precio inicial de los artículos que admiten extras. Las opciones de orden cambian la posición de las tarjetas según el precio.
- En la web, la dirección de Productos conserva la selección al recargar, compartir el enlace o regresar con el botón Atrás. Al abrir la tienda sin servidor, los filtros funcionan durante la visita a esa pantalla.
- «Ver producto» abre la ficha. El botón de la bolsa abre la compra rápida. El carrito normal se comparte entre ambas páginas en la misma pestaña. Los enlaces antiguos a `#/productos` se redirigen al catálogo.

## Dónde editar

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura, navegación, formularios y plantillas de pantalla. |
| `productos/index.html` | Página independiente con los filtros y la cuadrícula. La base relativa apunta a la carpeta de la tienda. |
| `css/inicio.css` | Portada, video y sección de Inicio. |
| `css/estilos.css` | Colores, tipografía, distribución, adaptación móvil y ampliaciones de las fotos, tarjetas y compra rápida. |
| `css/catalogo.css` | Distribución del catálogo y los filtros en escritorio y móvil. |
| `css/compra.css` | Pasos, columnas del formulario, métodos de pago y miniaturas. |
| `terminos/`, `privacidad/`, `envios/` y `cambios/` | Cada carpeta contiene un documento HTML con la política correspondiente. |
| `css/politicas.css` | Presentación de los artículos y navegación entre las políticas. |
| `js/entrega.js` | Formulario de cliente, dirección, validación y vista de los datos. |
| `js/filtros.js` | Categorías, precios, orden de resultados y filtros en la dirección web. |
| `js/contenido.js` | Catálogo, categorías, textos, contactos, rutas de fotos y precios enteros en COP. |
| `js/municipios.js` | Datos de destinos de Colombia. La fuente y el corte están en el encabezado. |
| `js/envios.js` | Búsqueda, nombres alternativos, validación y elección del método de envío. |
| `js/compra.js` | Carrito, sesión, pedidos de prueba y reintentos. |
| `js/tienda.js` | Pantallas, interacción, galería y actualización de los importes. |
| `imagenes/` y `fuentes/` | Fotos originales, vistas previas, iconos, tipografías y licencias. |

Los cambios se ven al guardar y recargar la página. Los scripts se cargan en el orden declarado en el HTML mediante `defer`. Si cambias una foto de producto, actualiza su ruta `imagen` y su archivo `miniatura` en `js/contenido.js`. Puedes omitir `miniatura` para utilizar siempre la foto original. Los encuadres se ajustan en el CSS mediante el identificador del producto. Mantén los identificadores al modificar las fichas. El filtro genera las categorías a partir del campo `categoria` de cada producto.

## Cómo probar

Abre el inicio y añade un producto. Las prendas requieren talla y color. Las preferencias se modifican pulsando el nombre del artículo en el carrito. En «Datos y envío» pulsa «Usar datos de ejemplo». Escribe al menos dos letras para ver sugerencias. Si el nombre del municipio se repite, añade el departamento.

Para consultar una vista directamente, agrega el sufijo correspondiente después de `index.html` en la barra del navegador.

| Sufijo | Pantalla |
| --- | --- |
| `?marco` | Presentación con marco |
| `#/nosotros` | Sección sobre la marca en Inicio |
| `#/productos` | Catálogo independiente |
| `#/producto-3` | Hoodie |
| `?ejemplo#/carrito` | Carrito de demostración |
| `?ejemplo#/datos` | Datos de entrega |
| `?ejemplo#/pago` | Pago de prueba |
| `?ejemplo#/pedido/fallido` | Reintento con el pedido original |
| `#/ayuda` | Políticas y consulta de pedidos |

El modo de ejemplo se reinicia al recargar y mantiene separado el carrito normal. La sesión habitual se guarda en la pestaña. Si el navegador bloquea el almacenamiento, los cambios duran hasta la recarga.

## Alcance

Usa datos ficticios. El simulador no registra ventas, envía correos ni realiza cobros. El total de productos excluye el transporte y el adicional por capota. Los enlaces a WhatsApp e Instagram abren servicios externos cuando los pulsas.

## Imágenes y video

Las fotografías de los artículos y el logotipo proceden de los archivos originales de la tienda.

Los archivos `biblia-bucle.mp4` y `biblia-bucle-movil.mp4` se han editado a partir del inicio de la secuencia de la Biblia para enlazar el paso de las hojas sin sonido ni texto incrustado. El primer fotograma se utiliza durante la carga. La grabación original es [Bible Pages Turning in Bright Daylight](https://www.pexels.com/video/bible-pages-turning-in-bright-daylight-29276173/) de Rodolfo Angulo A. en [Pexels](https://www.pexels.com/license/). Las licencias tipográficas se incluyen en `fuentes/`.
