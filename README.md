# Majashaba 4

Descomprime el ZIP completo y abre `index.html` con un navegador moderno. La tienda funciona sin conexión y sin instalar dependencias. Conserva las carpetas al copiar o compartir el proyecto.

## Cambios de esta versión

- Cada artículo personalizado tiene un identificador estable. Un enlace de edición antiguo vuelve al carrito con un aviso si el artículo ya no existe.
- Inicio y Productos conservan las mismas tarjetas al cambiar de sección. El foco y el menú indican la sección seleccionada.

## Dónde editar

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura, navegación, formularios y plantillas de pantalla. |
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
| `#/producto-3` | Hoodie |
| `?ejemplo#/carrito` | Carrito de demostración |
| `?ejemplo#/datos` | Datos de entrega |
| `?ejemplo#/pago` | Pago de prueba |
| `?ejemplo#/pedido/fallido` | Reintento con el pedido original |
| `#/ayuda` | Políticas y consulta de pedidos |

El modo de ejemplo se reinicia al recargar y mantiene separado el carrito normal. La sesión habitual se guarda en la pestaña. Si el navegador bloquea el almacenamiento, los cambios duran hasta la recarga.

## Alcance

Usa datos ficticios. El simulador no registra ventas, envía correos ni realiza cobros. El total de productos excluye el transporte y el adicional por capota. Los enlaces a WhatsApp e Instagram abren servicios externos cuando los pulsas.
