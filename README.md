# Majashaba 5

[Inicio](https://dariamasuarez.github.io/majashaba/) · [Productos](https://dariamasuarez.github.io/majashaba/productos/)

Descomprime el ZIP completo y abre `index.html` con un navegador moderno. La tienda funciona sin conexión y sin instalar dependencias. Conserva las carpetas al copiar o compartir el proyecto.

## Cambios de esta versión

- Inicio presenta la colección en cuatro recuadros. En cada uno puedes cambiar de vista con las miniaturas, las flechas, el teclado o un gesto horizontal. Cada producto muestra su foto y dos detalles ampliados de esa misma toma.
- «Comprar» abre el formulario de personalización en Inicio. «Ver detalles» abre la ficha completa. Se utilizan las mismas opciones, validaciones y precios en ambos caminos.
- La cuadrícula tiene su propia página en `productos/`. Los enlaces antiguos a `#/productos` se redirigen al catálogo. Ambas páginas comparten el carrito en la misma pestaña.
- La portada utiliza una composición para escritorio y otra para móvil. El video de la colección dura 17 segundos, no tiene sonido y solo se carga cuando pulsas «Ver video».

## Dónde editar

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura, navegación, formularios y plantillas de pantalla. |
| `productos/index.html` | Página independiente con la cuadrícula. La base relativa apunta a la carpeta de la tienda. |
| `css/inicio.css` | Portada, colección, galerías y ventanas de video y compra. |
| `css/estilos.css` | Colores, tipografía, distribución, adaptación móvil y ampliaciones de las fotos. |
| `js/contenido.js` | Catálogo, textos, contactos, rutas de fotos y precios enteros en COP. |
| `js/municipios.js` | Datos de destinos de Colombia. La fuente y el corte están en el encabezado. |
| `js/envios.js` | Búsqueda, nombres alternativos, validación y elección del método de envío. |
| `js/compra.js` | Carrito, sesión, pedidos de prueba y reintentos. |
| `js/tienda.js` | Pantallas, interacción, galería y actualización de los importes. |
| `imagenes/` y `fuentes/` | Fotos originales, vistas previas, iconos, tipografías y licencias. |

Los cambios se ven al guardar y recargar la página. Los scripts se cargan en el orden declarado en el HTML mediante `defer`. Si cambias una foto de producto, actualiza su ruta `imagen` y su archivo `miniatura` en `js/contenido.js`. Puedes omitir `miniatura` para utilizar siempre la foto original. Los encuadres se ajustan en el CSS mediante el identificador del producto. Mantén los identificadores al modificar las fichas.

## Cómo probar

Abre el inicio y añade un producto. Las prendas requieren talla y color. Las preferencias se modifican pulsando el nombre del artículo en el carrito. En «Datos y envío» pulsa «Usar datos de ejemplo». Escribe al menos dos letras para ver sugerencias. Si el nombre del municipio se repite, añade el departamento.

Para consultar una vista directamente, agrega el sufijo correspondiente después de `index.html` en la barra del navegador.

| Sufijo | Pantalla |
| --- | --- |
| `?marco` | Presentación con marco |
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

Las dos portadas de la Biblia con rosas se generaron para esta versión con la herramienta de imágenes de OpenAI. Las fotografías de los artículos y el logotipo proceden de los archivos originales de la tienda.

El montaje de la colección incorpora un fragmento del video [Bible Pages Turning in Bright Daylight](https://www.pexels.com/video/bible-pages-turning-in-bright-daylight-29276173/) de Rodolfo Angulo A. en [Pexels](https://www.pexels.com/license/), seguido de las fotografías de los productos. Las licencias tipográficas se incluyen en `fuentes/`.
