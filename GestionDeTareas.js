// =====================================
// Sistema de Gestión de Tareas
// =====================================

/*
INSTRUCCIONES GENERALES:

1. Lee cuidadosamente cada sección.
2. Completa únicamente donde se indica con TODO.
3. No borres la estructura base.
4. Agrega comentarios explicando tu lógica.
5. Prueba cada función antes de continuar.
6. NO USAR INTELIGENCIA ARTIFICIAL.
*/


// =====================================
// 1. Arreglo inicial de tareas
// =====================================

/*
Cada tarea tiene:
- nombre: string
- prioridad: number (1 = alta, 2 = media, 3 = baja)
- completada: boolean
*/

const tareas = [
  { nombre: "Ir a la playa", prioridad: 1, completada: false },
  { nombre: "Estudiar JS", prioridad: 2, completada: true },
  { nombre: "Ver películas", prioridad: 3, completada: false }
];


// =====================================
// 2. Funciones
// =====================================

/*
TODO 1:
Crear una función que recorra el arreglo de tareas
y muestre en consola:
- nombre de la tarea
- estado: "Completada" o "Pendiente"
*/
function mostrarTareas(lista) {
  for (const tarea of lista) {   
    
    // El texto cambia según el operador terniario
    const estado = tarea.completada? "Completada" : "Pendiente";
    console.log(`${tarea.nombre}: ${estado}`);
  }
}

/*
TODO 2:
Crear una función flecha que retorne
solo las tareas completadas.
Usar filter.
*/
const obtenerCompletadas = (lista) => {
  // Filtra cada tarea de la lista, incluyendo solo donde completada: true
  return lista.filter((tarea) => tarea.completada);
};


/*
TODO 3:
Crear una función flecha que retorne
solo las tareas pendientes.
Usar filter.
*/
const obtenerPendientes = (lista) => {
  // Filtra cada tarea de la lista, incluyendo solo donde completada: false
  return lista.filter((tarea) => !tarea.completada);
};


/*
TODO 4:
Crear una función flecha que retorne
solo los nombres de las tareas.
Usar map.
*/
const obtenerNombres = (lista) => {
  // Mapea a una lista con solo los nombres de las tareas
  return lista.map((tarea) => tarea.nombre);
};


/*
TODO 5:
Crear una función que retorne
el total de tareas.
*/
function contarTareas(lista) {
  // Solo regresa el tamaño de la lista
  return lista.length;
}


// =====================================
// 3. Objeto sistema
// =====================================

/*
TODO 6:
Completar los métodos usando this.tareas

- mostrarTareas: debe llamar a la función mostrarTareas
- mostrarCompletadas: debe usar obtenerCompletadas
- mostrarPendientes: debe usar obtenerPendientes
*/

// Elimina la necesidad de pasarle la lista como parámetro a las funciones
const sistema = {
  tareas: tareas,
  
  mostrarTareas: function() {
    mostrarTareas(this.tareas);
  },

  mostrarCompletadas: function() {
    return obtenerCompletadas(this.tareas)
  },

  mostrarPendientes: function() {
    return obtenerPendientes(this.tareas)
  }
};


// =====================================
// 4. Condicionales
// =====================================

/*
TODO 7:

- Si el arreglo tareas está vacío:
  mostrar "No hay tareas"

- Si todas las tareas están completadas:
  mostrar "Todas las tareas completadas"
*/

function sinTareas(lista) {
  // Imprime si está vacía
  if (contarTareas(lista) == 0) {
    console.log("No hay tareas")
  }
}
sinTareas(tareas);

function todoCompletado(lista) {
  // Valida si la lista no está vacía (porque técnicamente ninguna estaría completada
  // al no haber tareas en primer lugar) y también que la cantidad de completadas
  // coincida con la cantidad total de las mismas
  if (contarTareas(lista)>0 && obtenerCompletadas(lista).length===contarTareas(lista)) {
    console.log("Todas las tareas completadas");
  }
}
todoCompletado(tareas);



// =====================================
// 5. Switch
// =====================================

/*
TODO 8:

Usar la variable opcion para ejecutar:

1 -> mostrar todas las tareas
2 -> mostrar tareas completadas
3 -> mostrar tareas pendientes
default -> mostrar "Opción inválida"
*/

const opcion = 1;

// Los casos del switch no necesitan parámetros porque el objeto sistema ya
// encapsula la necesidad de pasar los parámetros a la función pues guarda
// interanmente la lista de tareas
switch (opcion) {
  case 1:
    sistema.mostrarTareas();
    break;

  case 2:
    console.log(sistema.mostrarCompletadas());
    break;

  case 3:
    console.log(sistema.mostrarPendientes());
    break;

  default:
    console.log("Opción inválida");
}


// =====================================
// 6. Pruebas
// =====================================

/*
TODO 9:

Llamar funciones para comprobar que todo funciona correctamente.
Usar console.log donde sea necesario.
*/

// 1. Funciones aisladas
console.log("TODAS LAS TAREAS: ");
mostrarTareas(tareas);

console.log("TODAS LAS TAREAS COMPLETADAS");
console.log(obtenerCompletadas(tareas));

console.log("TODAS LAS TAREAS PENDIENTES");
console.log(obtenerPendientes(tareas));

console.log("NOMBRES DE TODAS LAS TAREAS");
console.log(obtenerNombres(tareas));

console.log("CANTIDAD TOTAL DE TAREAS");
console.log(contarTareas(tareas));

// 2. Funciones del objeto sistema
console.log("TODAS LAS TAREAS");
sistema.mostrarTareas();

console.log("TODAS LAS TAREAS COMPLETADAS");
console.log(sistema.mostrarCompletadas());

console.log("TODAS LAS TAREAS PENDIENTES");
console.log(sistema.mostrarPendientes());