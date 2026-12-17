/* plan.js — El estado compartido del plan (patrón módulo / Singleton).
   Nadie toca el arreglo directo: todos pasan por esta interfaz.
   Práctica 4 — Paso 2. */

const codigos = [];  // privado: los códigos del plan
const oyentes = [];  // privado: funciones a avisar cuando el plan cambie

function avisar() {
  oyentes.forEach((funcion) => funcion());
}

export function agregar(codigo) {
  if (codigos.includes(codigo)) return false; // sin repetir
  codigos.push(codigo);
  avisar();
  return true;
}

export function quitar(codigo) {
  const i = codigos.indexOf(codigo);
  if (i === -1) return; // no estaba
  codigos.splice(i, 1);
  avisar();
}

export function contiene(codigo) {
  return codigos.includes(codigo);
}

export function listar() {
  return [...codigos];
}

export function alCambiar(funcion) {
  oyentes.push(funcion);
}
