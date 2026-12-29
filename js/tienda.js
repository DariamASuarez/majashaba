'use strict';

(() => {
  const $ = (selector, padre = document) => padre.querySelector(selector);
  const principal = $('#principal');
  const opciones = new URLSearchParams(location.search);
  const ejemplo = opciones.has('ejemplo');
  const esPolitica = document.body.dataset.pagina === 'politica';
  const esCatalogo = document.body.dataset.pagina === 'productos';
  // La página de la tienda tiene su propia URL y una base común con Inicio.
  const local = location.protocol === 'file:';
  const comunes = new URLSearchParams(opciones);
  for (const clave of ['categoria', 'min', 'max', 'orden']) comunes.delete(clave);
  const rutaInicio = (local ? 'index.html' : './') + (comunes.size ? '?' + comunes : '');
  const rutaPolitica = nombre => nombre + '/' + (local ? 'index.html' : '') + (comunes.size ? '?' + comunes : '');
  const rutaTienda = (local ? 'productos/index.html' : 'productos/') + location.search;
  const lamina = opciones.has('marco') && !opciones.has('tienda');
  document.body.classList.toggle('lamina', lamina);

  const { productos } = tienda;
  const claveSesion = new URL('index.html', document.baseURI).pathname;
  const compra = crearCompra(ejemplo, claveSesion);
  const { almacen, porId, estados, conTexto } = compra;
  const navegacion = document.querySelectorAll('header nav a, .carrito');
  const cuenta = $('#cuenta');
  const moneda = new Intl.NumberFormat(tienda.idioma, {
    style: 'currency', currency: tienda.moneda, maximumFractionDigits: 0
  });
  const importe = monto => moneda.format(monto);
  const redes = {
    whatsapp: 'https://wa.me/' + tienda.whatsapp,
    instagram: 'https://www.instagram.com/' + tienda.instagram + '/'
  };

  function actualizarCuenta() {
    const total = almacen.carrito.reduce((n, item) => n + item.cantidad, 0);
    const texto = '(' + total + ')';
    if (cuenta.textContent !== texto) cuenta.textContent = texto;
  }
  function componente(id) {
    return document.getElementById(id).content.firstElementChild.cloneNode(true);
  }
  function nodo(tipo, texto, clase) {
    const el = document.createElement(tipo);
    if (texto != null) el.textContent = texto;
    if (clase) el.className = clase;
    return el;
  }
  function enlace(destino, texto, clase) {
    const a = nodo('a', texto, clase);
    a.href = '#/' + destino;
    return a;
  }
  function boton(texto, clase, alPulsar) {
    const b = nodo('button', texto, clase);
    b.type = 'button';
    b.addEventListener('click', alPulsar);
    return b;
  }
  // La ficha usa la imagen original. Las tarjetas prueban antes la vista ligera.
  function foto(caja, recurso, previa = false) {
    const img = nodo('img');
    img.alt = recurso.alt;
    if (recurso.id) img.dataset.producto = recurso.id;
    if (caja.id === 'principal-foto') img.fetchPriority = 'high';
    if (caja.id === 'taller' || caja.closest('.tarjeta')) {
      img.loading = 'lazy';
      img.decoding = 'async';
    }
    const original = recurso.imagen || recurso.src;
    const versionLigera = previa && recurso.miniatura;
    img.addEventListener('error', () => {
      if (img.getAttribute('src') !== original) img.src = original;
      else caja.textContent = recurso.alt;
    });
    img.src = versionLigera || original;
    caja.replaceChildren(img);
  }
  function prepararRedes(raiz) {
    raiz.querySelectorAll('[data-red]').forEach(el => {
      el.href = redes[el.dataset.red];
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    });
  }
  function prepararRutas(raiz) {
    raiz.querySelectorAll('a[data-catalogo]').forEach(a => { a.href = rutaTienda; });
    raiz.querySelectorAll('a[data-politica]').forEach(a => { a.href = rutaPolitica(a.dataset.politica); });
    if (esCatalogo || esPolitica) {
      raiz.querySelectorAll('a[href^="#/"], a[data-inicio]').forEach(a => { a.href = rutaInicio + a.hash; });
    }
  }
  prepararRutas(document);
  prepararRedes($('footer'));
  function plantilla(id, titulo, ruta, descripcion) {
    cerrarPortada?.();
    cerrarPortada = null;
    document.title = titulo + ' · ' + tienda.marca;
    $('#titulo-lamina').textContent = titulo;
    $('#ruta-lamina').textContent = ruta;
    $('meta[name="description"]').content = descripcion || titulo + ' en Majashaba. Tienda cristiana de diseños personalizados en Colombia.';
    const vista = document.getElementById(id).content.cloneNode(true);
    vista.querySelectorAll('[data-campo]').forEach(el => { el.textContent = tienda[el.dataset.campo]; });
    prepararRedes(vista);
    prepararRutas(vista);
    principal.classList.toggle('en-inicio', id === 'inicio');
    principal.replaceChildren(vista);
    marcarNavegacion(id);
    actualizarCuenta();
  }
  function marcarNavegacion(id) {
    const actual = id === 'inicio' ? '' : id;
    navegacion.forEach(a => {
      const activo = a.hasAttribute('data-catalogo') ? id === 'producto' || esCatalogo : a.hash === '#/' + actual;
      if (activo) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }
  function pasos(indice, permitirEdicion = true) {
    const nav = nodo('nav', null, 'pasos');
    nav.setAttribute('aria-label', 'Pasos de la compra');
    const elementos = ['Tus datos', 'Envío', 'Pago', 'Pedido'].map((nombre, i) => {
      let paso;
      if (i < 2 && indice < 3) {
        paso = boton('', '', () => {
          const seccion = i === 0 ? $('#cliente') : $('#entrega');
          $('input:not([readonly]), select', seccion).focus({ preventScroll: true });
          seccion.scrollIntoView({ block: 'start' });
        });
      } else if (i < 2 && indice === 3 && permitirEdicion) {
        paso = enlace(i === 0 ? 'datos' : 'datos/envio', '');
      } else paso = nodo('span');
      paso.append(nodo('span', 'Paso ', 'sr'), nodo('span', i + 1, 'indice-paso'), nombre);
      nav.append(paso);
      return paso;
    });
    principal.prepend(nav);
    function marcar(actual) {
      elementos.forEach((paso, i) => {
        paso.classList.toggle('completo', i + 1 < actual);
        if (i + 1 === actual) paso.setAttribute('aria-current', 'step');
        else paso.removeAttribute('aria-current');
      });
    }
    marcar(indice);
    return marcar;
  }

  let cerrarPortada;
  function inicio() {
    if ($('#portada', principal)) return;
    plantilla('inicio', 'Inicio', '/', tienda.oferta);
    prepararPortada();
    $('#lista').replaceChildren(...tarjetasDe(productos.slice(0, 4)));
  }

  function prepararPortada() {
    const video = $('#portada');
    const control = $('#movimiento');
    const reducir = matchMedia('(prefers-reduced-motion: reduce)');
    const fuente = [...video.querySelectorAll('source')].find(s => !s.media || matchMedia(s.media).matches);
    video.poster = fuente.dataset.inicio;
    let continuar = !reducir.matches;
    let visible = true;
    video.muted = true;
    function estado() {
      control.classList.toggle('activo', !video.paused);
      control.setAttribute('aria-label', video.paused ? 'Reproducir video' : 'Pausar video');
    }
    function reproducir() {
      if (!continuar || !visible || document.hidden) video.pause();
      else if (video.paused) video.play().catch(estado);
    }
    control.onclick = () => {
      continuar = video.paused;
      reproducir();
    };
    video.onplay = video.onpause = estado;
    // Algunas versiones de WebKit pausan el video al volver al primer fotograma.
    video.onseeked = () => {
      if (video.paused && video.currentTime < .15) reproducir();
    };
    video.onerror = () => { control.hidden = true; };
    const observador = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      reproducir();
    });
    observador.observe(video);
    function preferencia() {
      continuar = !reducir.matches;
      reproducir();
    }
    reducir.addEventListener('change', preferencia);
    document.addEventListener('visibilitychange', reproducir);
    cerrarPortada = () => {
      continuar = false;
      observador.disconnect();
      reducir.removeEventListener('change', preferencia);
      document.removeEventListener('visibilitychange', reproducir);
      video.pause();
    };
  }

  function catalogo() {
    if ($('#filtros')) return;
    plantilla('catalogo', 'Productos', '/productos/', 'Explora las prendas, cuadros y bolsos personalizados de Majashaba.');
    iniciarFiltros(productos, tarjetasDe(productos));
  }

  function tarjetasDe(seleccion) {
    const compraRapida = $('#compra-rapida');
    $('.cerrar', compraRapida).onclick = () => compraRapida.close();
    return seleccion.map(p => {
      const tarjeta = componente('tarjeta-producto');
      $('.nombre', tarjeta).textContent = p.nombre;
      $('.extracto', tarjeta).textContent = esCatalogo ? p.beneficio : p.breve;
      $('.precio', tarjeta).textContent = (p.precioDesde ? 'Desde ' : '') + importe(p.precio) + ' COP';
      const detalles = $('.detalles', tarjeta);
      detalles.href = (esCatalogo ? rutaInicio : '') + '#/producto-' + p.id;
      detalles.setAttribute('aria-label', 'Ver producto · ' + p.nombre);
      const imagen = $('.vista-grande', tarjeta);
      imagen.href = detalles.getAttribute('href');
      const comprar = $('.comprar', tarjeta);
      comprar.setAttribute('aria-label', 'Comprar ' + p.nombre);
      comprar.onclick = () => {
        $('#titulo-compra').textContent = p.nombre;
        $('#formulario-rapido').replaceChildren($('#opciones-compra').content.cloneNode(true));
        configurarCompra(p);
        compraRapida.showModal();
      };
      galeria(p, $('.galeria', tarjeta), true);
      return tarjeta;
    });
  }
  function contador(p, cantidad, alCambiar) {
    const caja = componente('selector-cantidad');
    caja.setAttribute('aria-label', 'Cantidad de ' + p.nombre);
    const valor = $('output', caja);
    valor.value = cantidad;
    const [menos, mas] = caja.querySelectorAll('button');
    menos.addEventListener('click', () => cambiar(-1));
    mas.addEventListener('click', () => cambiar(1));
    menos.setAttribute('aria-label', 'Restar una unidad de ' + p.nombre);
    mas.setAttribute('aria-label', 'Sumar una unidad de ' + p.nombre);
    function cambiar(delta) {
      if (cantidad + delta < 1) return;
      cantidad += delta;
      valor.value = cantidad;
      menos.setAttribute('aria-disabled', String(cantidad === 1));
      alCambiar(cantidad);
    }
    menos.setAttribute('aria-disabled', String(cantidad === 1));
    return caja;
  }
  function galeria(p, raiz, previa = false) {
    const imagen = $('.vista-grande, #principal-foto', raiz);
    const miniaturas = $('.miniaturas', raiz);
    const vistas = ['Vista completa', ...p.vistas];
    let actual = 0;
    raiz.setAttribute('aria-label', 'Galería de ' + p.nombre);
    foto(imagen, p, previa);
    function vista(caja, indice) {
      const nombre = vistas[indice];
      const img = $('img', caja);
      if (!img) return;
      img.dataset.vista = indice;
      img.alt = indice === 0 ? p.alt : nombre + ' · ' + p.nombre;
    }
    function elegir(indice) {
      actual = (indice + vistas.length) % vistas.length;
      // Reserva el original para cuando el visitante amplíe un detalle.
      const img = $('img', imagen);
      if (previa && actual && img && img.getAttribute('src') === p.miniatura) img.src = p.imagen;
      vista(imagen, actual);
      [...miniaturas.children].forEach((el, i) => el.setAttribute('aria-pressed', String(i === actual)));
    }
    vistas.forEach((nombre, i) => {
      const mini = boton('', previa ? 'punto' : 'foto', () => {
        elegir(i);
        // WebKit no siempre enfoca el botón pulsado antes de usar las flechas.
        mini.focus({ preventScroll: true });
      });
      mini.setAttribute('aria-label', 'Mostrar ' + nombre.toLowerCase());
      miniaturas.append(mini);
      if (!previa) {
        foto(mini, p);
        vista(mini, i);
      }
    });
    elegir(0);
    for (const [selector, paso] of [['.anterior', -1], ['.siguiente', 1]]) {
      const flecha = $(selector, raiz);
      flecha?.addEventListener('click', () => {
        elegir(actual + paso);
        flecha.focus({ preventScroll: true });
      });
    }
    raiz.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      elegir(actual + (e.key === 'ArrowLeft' ? -1 : 1));
      if (miniaturas.contains(e.target)) miniaturas.children[actual].focus({ preventScroll: true });
    });
    let inicioGesto;
    imagen.addEventListener('touchstart', e => {
      inicioGesto = e.touches.length === 1 ? e.touches[0] : null;
    }, { passive: true });
    imagen.addEventListener('touchend', e => {
      if (!inicioGesto) return;
      const dx = e.changedTouches[0].clientX - inicioGesto.clientX;
      const dy = e.changedTouches[0].clientY - inicioGesto.clientY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) elegir(actual + (dx < 0 ? 1 : -1));
      inicioGesto = null;
    }, { passive: true });
  }

  function producto(p, edicion) {
    plantilla('producto', p.nombre, '/producto-' + p.id, p.beneficio);
    $('#actual').textContent = $('h1').textContent = p.nombre;
    const selector = $('#selector');
    productos.forEach(item => selector.add(new Option(item.nombre, item.id, false, p === item)));
    selector.onchange = () => { location.hash = '/producto-' + selector.value; };
    for (const campo of ['beneficio', 'anticipacion', 'descripcion', 'uso']) {
      $('#' + campo).textContent = p[campo];
    }
    galeria(p, $('.galeria'));
    $('.envio-ficha').before($('#opciones-compra').content.cloneNode(true));
    configurarCompra(p, edicion);
  }
  function configurarCompra(p, edicion) {
    const form = $('#preferencias');
    const precio = $('#precio, #precio-rapido', form.closest('.ficha'));
    const campos = [...(p.opciones || [])];
    if (p.prenda) campos.push({nombre:'talla', etiqueta:'Talla', pista:'Tu talla'}, {nombre:'color', etiqueta:'Color', pista:'Color deseado'});
    $('#opciones').hidden = campos.length === 0;
    for (const campo of campos) {
      const label = nodo('label', campo.etiqueta);
      const control = nodo(campo.valores ? 'select' : 'input');
      control.name = campo.nombre;
      if (campo.valores) campo.valores.forEach(v => control.add(new Option(v, v)));
      else {
        control.type = 'text';
        control.maxLength = campo.nombre === 'talla' ? 14 : 32;
        control.placeholder = campo.pista;
        control.required = true;
        control.pattern = '.*\\S.*';
        control.setAttribute('aria-describedby', 'nota-opciones');
        const mensaje = campo.nombre === 'talla' ? 'Escribe tu talla.' : 'Escribe el color que deseas.';
        control.oninvalid = () => control.setCustomValidity(mensaje);
        control.oninput = () => control.setCustomValidity(conTexto(control.value) ? '' : mensaje);
      }
      label.append(control);
      $('#opciones').append(label);
    }
    form.elements.idea.placeholder = p.ejemplo;
    if (edicion) {
      for (const [campo, valor] of Object.entries(edicion.preferencias)) {
        if (form.elements[campo]) form.elements[campo].value = valor;
      }
      $('#agregar').textContent = 'Guardar cambios';
    }
    function actualizarPrecio() {
      const capota = form.elements.capota?.value === 'Con capota';
      precio.textContent = (capota ? 'Desde ' : '') + importe(p.precio) + ' COP';
      $('#nota-opciones').textContent = capota ? 'La capota tiene un costo adicional por cotizar. Confirma la talla y el color por WhatsApp.' :
        p.prenda ? 'Confirma la talla, el color y la tipografía por WhatsApp antes de comprar.' :
        'Si prefieres el diseño de la foto, deja el campo en blanco.';
    }
    if (form.elements.capota) form.elements.capota.onchange = actualizarPrecio;
    actualizarPrecio();
    let cantidad = edicion?.cantidad || 1;
    $('#cantidad').append(contador(p, cantidad, n => { cantidad = n; }));
    form.onsubmit = e => {
      e.preventDefault();
      $('#agregar').disabled = true;
      const preferencias = {};
      for (const [campo, valor] of new FormData(form)) {
        if (valor.trim()) preferencias[campo] = valor.trim();
      }
      compra.guardarLinea({ id: p.id, preferencias, cantidad }, edicion);
      form.closest('dialog')?.close();
      if (esCatalogo) location.href = new URL(rutaInicio + '#/carrito', document.baseURI).href;
      else location.hash = '/carrito';
    };
  }
  function fila(nombre, valor) {
    const linea = nodo('div', null, 'fila');
    linea.append(nodo('span', nombre), nodo('span', valor));
    return linea;
  }
  function especificaciones({preferencias: pref}) {
    return [pref.marco && 'Marco ' + pref.marco.toLowerCase(), pref.capota,
      pref.talla && 'Talla ' + pref.talla, pref.color, pref.idea && '«' + pref.idea + '»'].filter(Boolean).join(' · ');
  }
  function desglose(caja, carrito) {
    for (const linea of carrito) {
      const p = linea.precio == null ? porId(linea.id) : linea;
      const detalle = fila(p.nombre + ' × ' + linea.cantidad, importe(p.precio * linea.cantidad));
      detalle.dataset.articulo = '';
      detalle.firstElementChild.className = 'nombre-linea';
      const producto = porId(linea.id);
      if (producto) {
        const miniatura = nodo('span', null, 'foto miniatura');
        foto(miniatura, producto, true);
        $('img', miniatura).alt = '';
        detalle.prepend(miniatura);
      } else detalle.classList.add('sin-foto');
      const texto = especificaciones(linea);
      if (texto) $('.nombre-linea', detalle).append(nodo('small', texto, 'opcion suave'));
      caja.append(detalle);
    }
  }
  // El brief no fija las tarifas de transporte ni el recargo por capota.
  function sumaProductos(lineas) {
    return lineas.reduce((suma, item) => suma + (item.precio ?? porId(item.id).precio) * item.cantidad, 0);
  }
  function totales(caja, carrito, envio) {
    const base = sumaProductos(carrito);
    const capota = carrito.some(l => l.preferencias.capota === 'Con capota');
    const subtotal = fila('Subtotal', importe(base));
    const total = fila('Total de productos', importe(base) + ' COP');
    subtotal.lastElementChild.dataset.subtotal = '';
    total.lastElementChild.dataset.total = '';
    total.setAttribute('aria-live', 'polite');
    total.setAttribute('aria-atomic', 'true');
    caja.append(nodo('hr'), subtotal);
    if (capota) caja.append(fila('Capota', 'Por cotizar'));
    const entrega = fila('Envío', textoEnvio(envio));
    entrega.lastElementChild.dataset.envio = '';
    caja.append(entrega,
      nodo('hr'), total,
      nodo('p', capota ? 'No incluye el envío ni el adicional por capota.' : 'El envío se cotiza y se paga aparte.', 'pequeno suave'));
    return base;
  }
  function textoEnvio(envio) {
    return envio ? envio.nombre + ' · Por cotizar' : 'Según destino';
  }
  function resumen(envio, lineas = almacen.carrito) {
    const caja = $('.resumen');
    caja.replaceChildren(nodo('h2', 'Resumen de compra'));
    desglose(caja, lineas);
    return totales(caja, lineas, envio);
  }
  // Una pulsación de cantidad modifica solo los textos que dependen de esa línea.
  function actualizarImportes(item) {
    const caja = $('.resumen');
    const p = porId(item.id);
    const indice = almacen.carrito.indexOf(item);
    const filaProducto = caja.querySelectorAll('[data-articulo]')[indice];
    $('.nombre-linea', filaProducto).firstChild.nodeValue = p.nombre + ' × ' + item.cantidad;
    filaProducto.lastElementChild.textContent = importe(p.precio * item.cantidad);
    const base = importe(sumaProductos(almacen.carrito));
    $('[data-subtotal]', caja).textContent = base;
    $('[data-total]', caja).textContent = base + ' COP';
  }

  function carrito() {
    plantilla('carrito', 'Carrito de compras', '/carrito');
    const lista = $('#lineas');
    if (!almacen.carrito.length) {
      lista.append(nodo('p', 'Tu carrito está vacío.', 'vacio'));
      $('aside').remove();
      return;
    }
    for (const item of almacen.carrito) {
      const p = porId(item.id);
      const linea = componente('linea-carrito');
      const imagen = $('.foto', linea);
      const editar = $('.enlace', linea);
      const quitar = $('.quitar', linea);
      const detalle = $('p', linea);
      foto(imagen, p, true);
      imagen.href = editar.href = '#/producto-' + item.id + '/editar/' + item.uid;
      imagen.setAttribute('aria-label', 'Editar ' + p.nombre);
      editar.textContent = p.nombre;
      $('.fila span', linea).textContent = importe(p.precio);
      detalle.textContent = especificaciones(item);
      detalle.hidden = !detalle.textContent;
      quitar.setAttribute('aria-label', 'Eliminar ' + p.nombre);
      quitar.addEventListener('click', () => {
        const foco = linea.nextElementSibling || linea.previousElementSibling;
        compra.eliminar(item);
        linea.remove();
        if (almacen.carrito.length) {
          actualizarCuenta();
          resumen();
          $('.quitar', foco).focus();
        } else {
          carrito();
          $('#lineas + a').focus();
        }
        $('#anuncio').textContent = p.nombre + ' eliminado del carrito.';
      });
      quitar.before(contador(p, item.cantidad, n => {
        item.cantidad = n;
        compra.guardarCarrito();
        actualizarCuenta();
        actualizarImportes(item);
      }));
      lista.append(linea);
    }
    resumen();
  }

  function datos() {
    plantilla('datos', 'Datos y envío', '/datos');
    const marcar = pasos(1);
    resumen();
    const form = $('#formulario');
    const importeEnvio = $('[data-envio]', form);
    const metodo = $('#metodo');
    const plazo = $('#plazo-envio');
    prepararEntrega(form, compra, (envio, aviso) => {
      const titulo = envio?.nombre || aviso || 'Escribe tu ciudad para ver el método de entrega.';
      if (metodo.textContent === titulo) return;
      metodo.textContent = titulo;
      plazo.textContent = envio?.detalle || tienda.costo;
      importeEnvio.textContent = textoEnvio(envio);
    }, marcar);
  }

  function pago(reintento = null) {
    plantilla('pago', 'Pasarela de pago', reintento ? '/pago/' + reintento.referencia : '/pago');
    pasos(3, !reintento);
    const d = reintento ? reintento.datos : almacen.datos;
    const lineas = reintento ? reintento.carrito : almacen.carrito;
    const envio = envios.metodo(d.ciudad);
    $('#destinatario').textContent = textoEntrega(d);
    $('#forma-envio').textContent = envio.nombre + '. ' + envio.detalle;
    if (reintento) {
      const volver = $('#editar-entrega');
      volver.textContent = 'Volver al pedido';
      volver.href = '#/pedido/' + reintento.referencia;
      $('h1').textContent = 'Revisar pago';
      $('#simulacion').textContent = 'Reintento del pedido ' + reintento.referencia +
        ' con sus productos y datos originales. Esta simulación no realiza cobros.';
    }
    $('#pagar').textContent = 'Simular pago de ' + importe(resumen(envio, lineas));
    const form = $('#form-pago');
    if (reintento?.medio) form.elements.medio.value = reintento.medio;
    form.onsubmit = e => {
      e.preventDefault();
      $('#pagar').disabled = true;
      const orden = compra.pagar(reintento, $('#resultado').value, form.elements.medio.value);
      location.hash = '/pedido/' + orden.referencia;
    };
  }

  function pedido(ref, reintentar = false) {
    const orden = compra.buscarPedido(ref);
    if (!orden) return ayuda('pedido', 'No encontramos este pedido en la sesión. Revisa la referencia y el correo.');
    const { resultado, referencia } = orden;
    if (reintentar && resultado === 'fallido') return pago(orden);
    const [signo, titulo] = estados[resultado];
    plantilla('pedido', 'Pedido · pago ' + resultado, '/pedido/' + referencia);
    pasos(4);
    const envio = envios.metodo(orden.datos.ciudad);
    $('.estado').textContent = signo;
    $('h1').textContent = titulo;
    $('#confirmacion').textContent = 'Pedido de prueba ' + referencia;
    if (resultado === 'aprobado') {
      $('#aviso').textContent = 'Simulación aprobada. Consulta el pedido con la referencia y el correo de prueba en esta pestaña. No se realizó ningún cobro ni se envió un correo.';
    } else if (resultado === 'pendiente') {
      $('#aviso').textContent = 'Este ejemplo queda pendiente de confirmación. Puedes consultar su estado sin repetir el pago.';
    } else {
      $('#aviso').textContent = 'Al reintentar el pago se mantienen el importe y los datos de este pedido.';
      $('#accion-pedido').textContent = 'Revisar pago';
      $('#accion-pedido').href = '#/pago/reintentar/' + referencia;
    }
    const caja = $('#detalle');
    caja.append(nodo('h2', 'Detalle del pedido'));
    desglose(caja, orden.carrito);
    caja.append(fila('Destino', orden.datos.ciudad));
    if (Object.hasOwn(tienda.mediosDemo, orden.medio)) {
      caja.append(fila('Pago simulado', tienda.mediosDemo[orden.medio]));
    }
    totales(caja, orden.carrito, envio);
    if (resultado !== 'fallido') $('#accion-pedido').href = '#/ayuda/pedido/' + referencia;
  }

  function ayuda(seccion, mensaje = '', referencia = '') {
    plantilla('ayuda', 'Ayuda y políticas', '/ayuda');
    const detalle = Array.from(document.querySelectorAll('details')).find(item => item.id === seccion);
    (detalle || $('#envios')).open = true;
    const form = $('#consulta');
    const accion = $('button', form);
    const respuesta = $('#respuesta');
    const personalizar = $('#personalizar');
    function mostrarTaller() {
      if (!personalizar.open) return;
      foto($('#taller', personalizar), tienda.taller);
      personalizar.removeEventListener('toggle', mostrarTaller);
    }
    personalizar.addEventListener('toggle', mostrarTaller);
    mostrarTaller();
    const coincide = almacen.pedidos.find(item => item.referencia === referencia);
    if (coincide) {
      form.elements.referencia.value = coincide.referencia;
      form.elements.correo.value = coincide.datos.correo;
    }
    form.oninput = () => { respuesta.hidden = true; };
    form.onsubmit = e => {
      e.preventDefault();
      const ref = form.elements.referencia.value.trim().toUpperCase();
      const correo = form.elements.correo.value.trim().toLowerCase();
      const orden = almacen.pedidos.find(p => p.referencia === ref && p.datos.correo.toLowerCase() === correo);
      respuesta.hidden = false;
      if (orden) {
        respuesta.replaceChildren('Pedido ' + ref + ' · Pago ' + orden.resultado + '. ',
          enlace('pedido/' + ref, 'Ver detalle del pedido', 'enlace'));
      } else {
        respuesta.textContent = 'No encontramos esa combinación en esta pestaña. Revisa el número y el correo de prueba.';
      }
    };
    if (mensaje) {
      respuesta.hidden = false;
      respuesta.textContent = mensaje;
    }
    if (seccion === 'pedido') return coincide ? accion : form.elements.referencia;
    if (seccion === 'contacto') return $('#contacto');
    if (detalle) return $('summary', detalle);
  }

  function navegar(inicial = false) {
    if (esPolitica) {
      actualizarCuenta();
      return;
    }
    if (esCatalogo) {
      catalogo();
      return;
    }
    const [ruta, seccion, ref] = location.hash.slice(2).split('/');
    const politica = ruta === 'ayuda' && ['privacidad', 'terminos', 'cambios', 'envios'].includes(seccion);
    if (ruta === 'productos' || politica) {
      // Los enlaces antiguos siguen funcionando al abrir la web y la copia local.
      const origen = location.hash;
      const destino = politica ? rutaPolitica(seccion) : rutaTienda;
      const redirigir = () => {
        if (location.hash === origen) location.replace(new URL(destino, document.baseURI));
      };
      if (inicial) document.fonts.ready.then(redirigir);
      else redirigir();
      return;
    }
    const ficha = /^producto-([1-9]\d*)$/.exec(ruta);
    const requiereCarrito = ruta === 'datos' || ruta === 'pago';
    let foco;
    if (ficha && porId(Number(ficha[1]))) {
      const p = porId(Number(ficha[1]));
      const editar = seccion === 'editar';
      const linea = editar && almacen.carrito.find(item => item.id === p.id && item.uid === ref);
      if (editar && !linea) {
        history.replaceState(null, '', '#/carrito');
        carrito();
        const aviso = nodo('p', 'Este enlace de edición ya no está disponible. Revisa los artículos del carrito.', 'aviso');
        aviso.setAttribute('role', 'status');
        $('h1', principal).after(aviso);
      } else producto(p, linea);
    }
    else if (ruta === 'pago' && seccion === 'reintentar') foco = pedido(ref, true);
    else if (ruta === 'carrito' || (requiereCarrito && !almacen.carrito.length)) carrito();
    else if (ruta === 'datos' || (ruta === 'pago' && !almacen.datos?.telefono)) {
      datos();
      if (seccion === 'envio') foco = $('#entrega select');
    }
    else if (ruta === 'pago') pago();
    else if (ruta === 'pedido') foco = pedido(seccion);
    else if (ruta === 'ayuda') foco = ayuda(seccion, '', ref);
    else {
      inicio();
      if (ruta === 'nosotros') foco = $('#nosotros');
    }
    if (foco) {
      foco.focus({ preventScroll: true });
      foco.scrollIntoView({ block: 'center' });
    } else {
      if (!inicial) principal.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || !a.getAttribute('href')?.startsWith('#') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.hash === '#principal') {
      e.preventDefault();
      principal.focus();
      principal.scrollIntoView();
    } else if (a.hash === location.hash) {
      e.preventDefault();
      navegar();
    }
  });
  // Si se restaura un documento desde la caché del historial, refresca la sesión.
  window.addEventListener('pageshow', e => {
    if (!e.persisted || ejemplo) return;
    const actual = crearCompra(false, claveSesion).almacen;
    if (actual.revision !== almacen.revision || actual.pedidos.length !== almacen.pedidos.length) {
      Object.assign(almacen, actual);
      actualizarCuenta();
      if (!esCatalogo && !$('#portada')) navegar(true);
    }
  });
  window.addEventListener('hashchange', () => navegar());
  navegar(true);
})();
