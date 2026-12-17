/* estado.js — Estado visible de la carga (función fábrica + cierre).
   No usa document ni querySelector: recibe los elementos por parámetro.
   Práctica 4 — Paso 3. */

export function crearEstado({ contenedor, mensaje, reintentar, controles }) {
  function habilitar(activo) { // auxiliar privada
    controles.forEach((control) => { control.disabled = !activo; });
  }
  return {
    cargando(texto = "Cargando servicios…") {
      contenedor.classList.remove("con-error");
      mensaje.textContent = texto;
      reintentar.hidden = true;
      habilitar(false);
    },
    listo() {
      mensaje.textContent = ""; // sin mensaje, el recuadro se oculta
      habilitar(true);
    },
    error(texto) {
      contenedor.classList.add("con-error");
      mensaje.textContent = texto;
      reintentar.hidden = false;
      habilitar(true);
    },
  };
}

export function mensajeDeError(error) {
  if (error instanceof TypeError) {
    return "No se pudo conectar para leer los servicios. " +
      "Revisa que la página se abra con un servidor (http://), no con doble clic.";
  }
  if (error instanceof SyntaxError) {
    return "El archivo de servicios no tiene un formato JSON válido.";
  }
  return `No se pudieron leer los servicios: ${error.message}.`;
}
