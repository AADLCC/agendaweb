import { Contactos } from "./../../sections/contactos/contacto.js";
import { FormContacto } from "../../sections/formularioContacto/FormContacto.js";
import { tareas } from "./../../sections/tareas/Tareas.js";
import { formularioTareas } from "../../sections/formularioTarea/FormTarea.js";

let areaPrincipal = document.getElementById("container");
let viewContacts = function () {
    areaPrincipal.innerHTML = "";
    areaPrincipal.appendChild(Contactos());
};

let viewNewContacts = function () {
    areaPrincipal.innerHTML = "";
    areaPrincipal.appendChild(FormContacto());
};

let viewTareas = function () {
    areaPrincipal.innerHTML = "";
    areaPrincipal.appendChild(tareas());
};

let viewNewTarea = function () {
    areaPrincipal.innerHTML = "";
    areaPrincipal.appendChild(formularioTareas());
};
export {
    viewContacts,
    viewNewContacts,
    viewTareas,
    viewNewTarea
};