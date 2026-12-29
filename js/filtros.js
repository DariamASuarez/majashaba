'use strict';

// Solo se carga en Productos. Cada tarjeta conserva su propia galería al filtrar.
function iniciarFiltros(productos, tarjetas) {
  const formulario = document.getElementById('filtros');
  const lista = document.getElementById('lista');
  const categorias = document.getElementById('categorias');
  const total = document.getElementById('total');
  const orden = document.getElementById('orden');
  const sinResultados = document.getElementById('sin-resultados');
  const error = document.getElementById('error-rango');
  const lateral = document.getElementById('lateral');
  const panel = document.getElementById('panel-movil');
  const abrir = document.getElementById('abrir-filtros');
  const ver = document.getElementById('ver-resultados');
  const { min, max } = formulario.elements;
  const parametros = new URLSearchParams(location.search);
  const coleccion = productos.map((producto, i) => ({ producto, tarjeta: tarjetas[i] }));
  const formato = new Intl.NumberFormat(tienda.idioma);
  const digitos = valor => (valor || '').replace(/\D/g, '').slice(0, 10);
  const escribir = valor => valor ? formato.format(Number(valor)) : '';
  const elegidas = parametros.getAll('categoria');
  const cantidades = new Map();
  for (const { categoria } of productos) {
    cantidades.set(categoria, (cantidades.get(categoria) || 0) + 1);
  }
  for (const [categoria, cantidad] of cantidades) {
    const label = document.createElement('label');
    const control = document.createElement('input');
    const numero = document.createElement('span');
    control.type = 'checkbox';
    control.name = 'categoria';
    control.value = categoria;
    control.checked = elegidas.includes(categoria);
    numero.textContent = cantidad;
    numero.setAttribute('aria-hidden', 'true');
    label.append(control, categoria, numero);
    categorias.append(label);
  }
  min.value = escribir(digitos(parametros.get('min')));
  max.value = escribir(digitos(parametros.get('max')));
  max.placeholder = formato.format(Math.max(0, ...productos.map(p => p.precio)));
  if (['asc', 'desc'].includes(parametros.get('orden'))) orden.value = parametros.get('orden');

  // Al volver desde una ficha se recuperan los filtros de la propia URL.
  function guardar(seleccion, desde, hasta) {
    if (location.protocol === 'file:') return;
    const url = new URL(location.href);
    for (const clave of ['categoria', 'min', 'max', 'orden']) url.searchParams.delete(clave);
    seleccion.forEach(categoria => url.searchParams.append('categoria', categoria));
    if (desde) url.searchParams.set('min', desde);
    if (hasta) url.searchParams.set('max', hasta);
    if (orden.value) url.searchParams.set('orden', orden.value);
    if (url.href !== location.href) history.replaceState(history.state, '', url);
  }

  function actualizar(inicial = false) {
    const seleccion = new FormData(formulario).getAll('categoria');
    const desde = digitos(min.value);
    const hasta = digitos(max.value);
    const invalido = !!hasta && Number(desde) > Number(hasta);
    error.hidden = !invalido;
    for (const campo of [min, max]) campo.setAttribute('aria-invalid', String(invalido));
    const activos = seleccion.length + Number(!!desde || !!hasta);
    document.getElementById('activos').textContent = activos ? ' (' + activos + ')' : '';
    const resultados = coleccion.filter(({ producto: p }) =>
      (!seleccion.length || seleccion.includes(p.categoria)) &&
      p.precio >= Number(desde) && (!hasta || p.precio <= Number(hasta)));
    if (orden.value) {
      const sentido = orden.value === 'asc' ? 1 : -1;
      resultados.sort((a, b) => sentido * (a.producto.precio - b.producto.precio));
    }
    lista.replaceChildren(...resultados.map(r => r.tarjeta));
    const cantidad = resultados.length;
    total.textContent = cantidad === 1 ? '1 producto' : cantidad + ' productos';
    sinResultados.hidden = cantidad !== 0;
    ver.textContent = cantidad ? 'Ver ' + total.textContent : 'Ver resultados';
    ver.disabled = invalido;
    if (!inicial) {
      guardar(seleccion, desde, hasta);
      if (!panel.open) mostrarInicio();
    }
  }

  function mostrarInicio() {
    const barra = document.querySelector('.barra-catalogo');
    const inicio = document.querySelector('.cuerpo-catalogo').getBoundingClientRect().top;
    if (inicio < barra.offsetHeight) window.scrollBy(0, inicio - barra.offsetHeight);
  }

  for (const campo of [min, max]) {
    campo.addEventListener('blur', () => { campo.value = escribir(digitos(campo.value)); });
    campo.addEventListener('input', () => {
      const valor = digitos(campo.value);
      if (campo.value === valor) return;
      const cursor = digitos(campo.value.slice(0, campo.selectionStart)).length;
      campo.value = valor;
      campo.setSelectionRange(cursor, cursor);
    });
  }
  formulario.addEventListener('input', () => actualizar());
  orden.addEventListener('change', () => actualizar());
  document.querySelectorAll('.limpiar').forEach(boton => {
    boton.onclick = () => {
      for (const c of categorias.querySelectorAll('input')) c.checked = false;
      min.value = max.value = '';
      actualizar();
      if (sinResultados.contains(boton)) {
        (lateral.offsetWidth ? categorias.querySelector('input') : abrir).focus({ preventScroll: true });
      }
    };
  });

  // Se comparte un solo formulario entre el lateral y el diálogo móvil.
  abrir.onclick = () => {
    panel.append(formulario);
    panel.showModal();
  };
  formulario.querySelector('.cerrar').onclick = () => panel.close();
  formulario.onsubmit = evento => {
    evento.preventDefault();
    if (!error.hidden) return;
    if (panel.open) panel.close();
    else mostrarInicio();
  };
  panel.onclose = () => {
    lateral.append(formulario);
    mostrarInicio();
  };
  matchMedia('(max-width: 53em)').addEventListener('change', e => {
    if (!e.matches && panel.open) panel.close();
  });
  actualizar(true);
}
