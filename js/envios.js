'use strict';

// Los datos están en municipios.js. El índice se crea una vez, al consultar el primer destino.
const envios = (() => {
  const normalizar = valor => valor.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f\s.,()'’/-]/g, '');
  const equivalencias = new Map([
    ['Santiago de Cali', 'Cali'], ['San José de Cúcuta', 'Cúcuta'],
    ['Cartagena de Indias', 'Cartagena'], ['San Andrés de Tumaco', 'Tumaco'],
    ['Guadalajara de Buga', 'Buga'], ['Villa de San Diego de Ubaté', 'Ubaté'],
    ['Santiago de Tolú', 'Tolú'], ['San Sebastián de Mariquita', 'Mariquita'],
    ['Santa Cruz de Mompox', 'Mompox'], ['Pasto', 'San Juan de Pasto']
  ]);
  const ciudades = new Map();
  const opciones = [];

  function preparar() {
    if (ciudades.size) return;
    for (const [departamento, nombres] of Object.entries(municipios)) {
      for (const nombre of nombres) {
        const completo = nombre + ', ' + departamento;
        const simple = normalizar(nombre);
        const clave = normalizar(completo);
        // null indica un nombre compartido. undefined indica un destino desconocido.
        ciudades.set(simple, ciudades.has(simple) ? null : nombre);
        ciudades.set(clave, completo);
        const corto = equivalencias.get(nombre);
        if (corto) {
          ciudades.set(normalizar(corto), nombre);
          ciudades.set(normalizar(corto + departamento), completo);
          opciones.push({ clave: normalizar(corto + departamento), texto: corto + ', ' + departamento });
        }
        opciones.push({ clave, texto: nombre === 'Bogotá' ? nombre : completo });
      }
    }
    // La búsqueda binaria y la ordenación usan la misma clave sin tildes.
    opciones.sort((a, b) => a.clave < b.clave ? -1 : a.clave > b.clave ? 1 : 0);
  }

  function ciudadPara(valor) {
    const clave = normalizar(valor);
    if (!clave) return;
    if (/^(santafede)?bogota(dc|distritocapital)?(cundinamarca|bogotadc)?(colombia)?$/.test(clave)) return 'Bogotá';
    preparar();
    // Colombia (Huila) y Puerto Colombia también son nombres de municipios.
    return ciudades.get(ciudades.has(clave) ? clave : clave.replace(/colombia$/, ''));
  }

  function sugerir(valor) {
    const clave = normalizar(valor);
    if (clave.length < 2) return [];
    preparar();
    let inicio = 0;
    let fin = opciones.length;
    while (inicio < fin) {
      const mitad = Math.floor((inicio + fin) / 2);
      if (opciones[mitad].clave < clave) inicio = mitad + 1;
      else fin = mitad;
    }
    const resultado = [];
    for (let i = inicio; i < opciones.length && resultado.length < 16; i++) {
      if (!opciones[i].clave.startsWith(clave)) break;
      resultado.push(opciones[i].texto);
    }
    return resultado;
  }

  function metodo(destino) {
    return destino ? tienda.envios[destino === 'Bogotá' ? 0 : 1] : null;
  }

  return { ciudadPara, sugerir, metodo };
})();
