'use strict';

// Gestión de la sesión y reglas de compra. No depende de la estructura del HTML.
function crearCompra(ejemplo, ruta) {
  const catalogo = new Map(tienda.productos.map(p => [p.id, p]));
  const porId = id => catalogo.get(id);
  // La clave de almacenamiento se conserva para abrir sesiones de la versión 3.
  const clave = 'majashaba-v3:' + ruta.replace(/index\.html$/, '');
  const nuevaClave = () => 'l-' + crypto.getRandomValues(new Uint32Array(3)).join('-');
  const datosPrueba = {
    nombre: 'Cliente', apellidos: 'de prueba', correo: 'compra@example.com', telefono: '300 000 0000',
    empresa: '', pais: 'Colombia', departamento: 'Bogotá D.C.', ciudad: 'Bogotá',
    direccion: 'Calle de ejemplo 123', complemento: 'Apto. 201', barrio: '', postal: '', notas: ''
  };
  const estados = {
    aprobado: ['✓', 'Tu pago fue aprobado'],
    pendiente: ['…', 'Tu pago está pendiente'],
    fallido: ['!', 'No pudimos confirmar el pago']
  };
  const carritoEjemplo = () => [
    { uid: 'ejemplo-1', id: 1, cantidad: 1, preferencias: {} },
    { uid: 'ejemplo-2', id: 3, cantidad: 1, preferencias: { talla: 'M', color: 'Rosado', capota: 'Sin capota' } }
  ].filter(linea => porId(linea.id));
  const conTexto = valor => typeof valor === 'string' && valor.trim().length > 0;

  function lineaValida(linea, historica = false) {
    if (!linea || !Number.isSafeInteger(linea.cantidad) || linea.cantidad < 1) return false;
    const pref = linea.preferencias;
    if (!pref || typeof pref !== 'object' || Array.isArray(pref) || !Object.values(pref).every(conTexto)) return false;
    // El historial conserva su propio precio, aunque cambie el catálogo.
    if (historica) return conTexto(linea.nombre) && Number.isSafeInteger(linea.precio) && linea.precio >= 0;
    const p = porId(linea.id);
    return p && (!p.prenda || (conTexto(pref.talla) && conTexto(pref.color))) &&
      (p.opciones || []).every(o => o.valores.includes(pref[o.nombre]));
  }

  function entregaValida(d) {
    return d && [d.nombre, d.direccion, d.correo, d.ciudad].every(conTexto) && envios.ciudadPara(d.ciudad);
  }

  function pedidoValido(p) {
    return p && conTexto(p.referencia) && Object.hasOwn(estados, p.resultado) &&
      entregaValida(p.datos) && Array.isArray(p.carrito) && p.carrito.length &&
      p.carrito.every(linea => lineaValida(linea, true));
  }

  let migrarClaves = false;
  function recuperar() {
    if (ejemplo) return { carrito: carritoEjemplo(), datos: { ...datosPrueba }, pedidos: [], revision: 0 };
    try {
      const copia = JSON.parse(sessionStorage.getItem(clave));
      if (Array.isArray(copia?.carrito) && Array.isArray(copia.pedidos) && Number.isSafeInteger(copia.revision)) {
        const carrito = copia.carrito.filter(linea => lineaValida(linea));
        if (carrito.length !== copia.carrito.length) copia.revision++;
        const usadas = new Set();
        return {
          carrito: carrito.map(({ uid, id, preferencias, cantidad }) => {
            if (typeof uid !== 'string' || !/^l-\d+-\d+-\d+$/.test(uid) || usadas.has(uid)) {
              uid = nuevaClave();
              migrarClaves = true;
            }
            usadas.add(uid);
            return { uid, id, preferencias, cantidad };
          }),
          pedidos: copia.pedidos.filter(pedidoValido),
          datos: entregaValida(copia.datos) ? copia.datos : null,
          revision: copia.revision
        };
      }
    } catch { /* La sesión también funciona en memoria. */ }
    return { carrito: [], datos: null, pedidos: [], revision: 0 };
  }
  const almacen = recuperar();
  // Guarda también las claves asignadas a artículos antiguos antes de abrir el editor.
  if (migrarClaves) guardar();
  function guardar() {
    if (ejemplo) return;
    try { sessionStorage.setItem(clave, JSON.stringify(almacen)); } catch { /* Sesión en memoria. */ }
  }
  function guardarCarrito() {
    almacen.revision++;
    guardar();
  }

  // El orden de los campos no cambia el diseño del artículo.
  function mismosCampos(a, b) {
    const campos = Object.keys(a);
    return campos.length === Object.keys(b).length && campos.every(k => a[k] === b[k]);
  }
  function guardarLinea(linea, edicion) {
    const lineas = almacen.carrito;
    const igual = lineas.find(l => l !== edicion && l.id === linea.id && mismosCampos(l.preferencias, linea.preferencias));
    if (igual) {
      igual.cantidad += linea.cantidad;
      if (edicion) lineas.splice(lineas.indexOf(edicion), 1);
    } else if (edicion) lineas[lineas.indexOf(edicion)] = { ...linea, uid: edicion.uid };
    else lineas.push({ ...linea, uid: nuevaClave() });
    guardarCarrito();
  }
  function eliminar(item) {
    const indice = almacen.carrito.indexOf(item);
    if (indice < 0) return;
    almacen.carrito.splice(indice, 1);
    guardarCarrito();
  }
  function guardarDatos(datos) {
    if (!almacen.datos || !mismosCampos(almacen.datos, datos)) almacen.revision++;
    almacen.datos = datos;
    guardar();
  }

  function crearPedido(referencia, lineas, datos, revision) {
    const carrito = lineas.map(({ id, cantidad, preferencias }) => {
      const { precio, nombre } = porId(id);
      return { id, cantidad, preferencias: { ...preferencias }, precio, nombre };
    });
    const orden = { referencia, carrito, datos: { ...datos }, revision };
    almacen.pedidos.unshift(orden);
    return orden;
  }
  function registrarResultado(orden, resultado) {
    orden.resultado = resultado;
    // Un reintento no debe vaciar el carrito que se editó tras el fallo.
    if (resultado === 'aprobado' && orden.revision === almacen.revision) {
      almacen.carrito = [];
      almacen.revision++;
    }
    guardar();
  }
  function pagar(reintento, resultado, medio) {
    if (!Object.hasOwn(tienda.mediosDemo, medio)) throw new Error('Selecciona un método de pago de prueba.');
    if (reintento && reintento.resultado !== 'fallido') return reintento;
    const orden = reintento || crearPedido('DEMO-' + Date.now().toString(36).toUpperCase(),
      almacen.carrito, almacen.datos, almacen.revision);
    orden.medio = medio;
    registrarResultado(orden, resultado);
    return orden;
  }
  function buscarPedido(ref) {
    if (ejemplo && Object.hasOwn(estados, ref)) ref = 'DEMO-' + ref.toUpperCase();
    let orden = almacen.pedidos.find(item => item.referencia === ref);
    if (ejemplo && !orden) {
      const estado = Object.keys(estados).find(valor => ref === 'DEMO-' + valor.toUpperCase());
      if (estado) {
        orden = crearPedido(ref, carritoEjemplo(), datosPrueba, 0);
        registrarResultado(orden, estado);
      }
    }
    return orden;
  }
  return {
    almacen, porId, datosPrueba, estados, conTexto, guardarLinea, eliminar,
    guardarCarrito, guardarDatos, pagar, buscarPedido
  };
}
