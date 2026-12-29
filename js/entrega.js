'use strict';

// Un solo conjunto de datos para la compra y la entrega.
function prepararEntrega(form, compra, mostrarMetodo, cambiarPaso) {
  const { almacen, datosPrueba } = compra;
  const { ciudad, departamento, telefono, postal } = form.elements;
  const lista = form.querySelector('#destinos');
  let regionElegida = '';
  for (const nombre of Object.keys(municipios).sort((a, b) => a.localeCompare(b, 'es'))) {
    departamento.add(new Option(nombre, nombre));
  }

  function localizar() {
    const destino = envios.ubicar(ciudad.value, regionElegida);
    if (!regionElegida) departamento.value = destino?.departamento || '';
    const ambiguo = destino === null;
    const distinto = !destino && regionElegida && envios.ciudadPara(ciudad.value);
    const aviso = ambiguo ? 'Hay varios municipios con ese nombre. Elige el departamento.' :
      distinto ? 'Revisa que el municipio corresponda al departamento elegido.' :
      'Elige una ciudad o municipio de Colombia.';
    ciudad.setCustomValidity(ciudad.value && !destino ? aviso : '');
    mostrarMetodo(envios.metodo(destino?.ciudad), ambiguo || distinto ? aviso : '');
    return destino;
  }

  function completar(valores) {
    regionElegida = '';
    lista.replaceChildren();
    for (const campo of form.elements) {
      if (!campo.name) continue;
      campo.value = valores[campo.name] ?? campo.defaultValue ?? '';
      campo.setCustomValidity('');
    }
    localizar();
  }
  form.querySelector('.rellenar').onclick = () => completar(datosPrueba);
  completar(almacen.datos || {});

  form.addEventListener('focusin', e => {
    if (e.target.closest('#cliente, #modo-prueba')) cambiarPaso(1);
    if (e.target.closest('#entrega')) cambiarPaso(2);
  });
  form.oninput = e => {
    const campo = e.target;
    campo.setCustomValidity('');
    if (campo === departamento) regionElegida = departamento.value;
    if (campo === ciudad || campo === departamento) {
      const opciones = envios.sugerir(ciudad.value, regionElegida);
      if (opciones.length !== lista.childElementCount ||
          opciones.some((nombre, i) => lista.children[i].value !== nombre)) {
        lista.replaceChildren(...opciones.map(nombre => new Option(nombre, nombre)));
      }
      localizar();
    }
  };

  form.onsubmit = e => {
    e.preventDefault();
    const valores = Object.fromEntries(new FormData(form));
    for (const [nombre, valor] of Object.entries(valores)) {
      valores[nombre] = valor.trim();
      const campo = form.elements[nombre];
      if (campo.required && !valores[nombre]) campo.setCustomValidity('Completa este campo.');
    }
    if (!/^\+?[0-9()\s-]+$/.test(valores.telefono) ||
        !/^\d{7,15}$/.test(valores.telefono.replace(/\D/g, ''))) {
      telefono.setCustomValidity('Escribe un teléfono de 7 a 15 dígitos.');
    }
    if (valores.postal && !/^\d{6}$/.test(valores.postal)) postal.setCustomValidity('Escribe los seis dígitos del código postal.');
    const destino = localizar();
    if (!form.reportValidity() || !destino) return;
    compra.guardarDatos({ ...valores, ...destino });
    location.hash = '/pago';
  };
}

function textoEntrega(datos) {
  const nombre = [datos.nombre, datos.apellidos].filter(Boolean).join(' ');
  const lugar = [datos.ciudad, datos.departamento && !datos.ciudad.includes(',') &&
    datos.ciudad !== 'Bogotá' ? datos.departamento : '', datos.postal, datos.pais].filter(Boolean);
  const direccion = [datos.direccion, datos.complemento, datos.barrio, ...lugar].filter(Boolean).join(', ');
  return [
    [nombre, datos.empresa].filter(Boolean).join(' · '),
    [datos.correo, datos.telefono].filter(Boolean).join(' · '),
    direccion,
    datos.notas && 'Notas de entrega · ' + datos.notas
  ].filter(Boolean).join('\n');
}
