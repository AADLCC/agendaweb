import { Button } from "./components/common/button/button.js";
import { viewContacts, viewNewContacts, viewTareas, viewNewTarea } from "./components/layout/nav/navController.js";
import { Contactos } from "./components/sections/contactos/contacto.js";

let contenedorRaiz = document.getElementById("app");
let barraNavegacion = document.getElementById("nav");

barraNavegacion.appendChild(Button("Ver Contactos", "nav-agenda", "user.svg", viewContacts));
barraNavegacion.appendChild(Button("Nuevo Contacto", "nav-nuevo-contacto", "listAltCheck.svg", viewNewContacts));
barraNavegacion.appendChild(Button("Pendientes", "nav-tareas", "agend.svg", viewTareas));
barraNavegacion.appendChild(Button("Nueva Tarea", "nav-nueva-tarea", "listAltCheck.svg", viewNewTarea));

let areaContenido = document.getElementById("container");

areaContenido.innerHTML = "";
areaContenido.appendChild(Contactos()); 

contenedorRaiz.appendChild(barraNavegacion);
contenedorRaiz.appendChild(areaContenido);