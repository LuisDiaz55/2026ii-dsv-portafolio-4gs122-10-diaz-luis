/* tabla.js — Tabla de servicios, filtros y panel «Mi plan».
   Práctica 4 · Paso 4.1. Casi todo se COPIA de tu presupuesto.js de la
   Práctica 3; la guía dice qué copiar en cada TODO y qué cambiar. */
import { formatearPrecio } from "./formato.js";
import * as plan from "./plan.js";

// TODO 4.1a Copia aquí las ocho referencias de la tabla, los filtros y el plan:
//   tablaServicios, sinResultados, filtroCategoria, filtroEspecie, buscar,
//   listaPlan, planVacio y totalPlan.


let servicios = []; // privado del módulo; lo llena usarServicios()

// TODO 4.1b Copia el cuerpo de estas funciones desde tu Práctica 3.
//   Cambios: en crearFila, plan.includes(...) pasa a ser plan.contiene(...);
//   en pintarPlan, plan.map(...) pasa a ser plan.listar().map(...).
function crearCelda(texto, clase) {

}

function crearFila(servicio) {

}

export function pintarTabla() {

}

function llenarCategorias() {

}

function precioSegunEspecie(servicio) {

}

export function pintarPlan() {

}

// TODO 4.1c Funciones nuevas, para que solicitud.js lea el total y la especie.
export function totalTexto() {

}

export function especie() {

}

// TODO 4.1d usarServicios(lista): guarda la lista y pinta todo.
export function usarServicios(lista) {

}

// TODO 4.1e iniciarTabla(): los listeners de los filtros, los dos manejadores
//   delegados y la suscripción al plan.
export function iniciarTabla() {

}
